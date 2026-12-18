import { HEROES, HERO_BY_ID } from '../data/heroes.js';
import { getMapMeta, MAP_BY_ID } from '../data/maps.js';
import { getOfficialHeroStat, getOfficialLineups } from '../data/officialMetaStats.js';
import {
  NORMALIZED_TEAM_UPS,
  TEAM_UPS_BY_HERO,
  doesHeroPairInTeamUp,
  evaluateCandidate,
  getHeroSynergy,
  getTeamArchetypeCounts,
  getTeamRoleCounts,
  isTeamUpActiveForSet
} from './synergyEngine.js';

export const DRAFT_PREFS_STORAGE_KEY = 'rivalry_draft_prefs_v1';

const BAN_TIER_BONUS = {
  'S+': 14,
  S: 8,
  A: 3
};

const REC_TIER_BONUS = {
  'S+': 12,
  S: 7,
  A: 3,
  C: -5
};

const VALID_PLATFORMS = new Set(['pc', 'console']);

function toValidHeroIds(ids) {
  if (!Array.isArray(ids)) return [];
  const seen = new Set();
  const valid = [];
  for (const id of ids) {
    if (typeof id !== 'string' || !HERO_BY_ID[id] || seen.has(id)) continue;
    seen.add(id);
    valid.push(id);
  }
  return valid;
}

function normalizePlatform(platform) {
  const clean = typeof platform === 'string' ? platform.trim().toLowerCase() : 'pc';
  return VALID_PLATFORMS.has(clean) ? clean : 'pc';
}

function normalizeRank(rank) {
  return typeof rank === 'string' && rank.trim() ? rank.trim() : 'all';
}

function normalizeMapId(mapId) {
  const clean = typeof mapId === 'string' ? mapId.trim().toLowerCase() : 'all';
  return clean !== 'all' && MAP_BY_ID[clean] ? clean : 'all';
}

function sanitizeDraftPrefs(raw) {
  return {
    platform: normalizePlatform(raw?.platform),
    rank: normalizeRank(raw?.rank),
    mapId: normalizeMapId(raw?.mapId),
    favoriteHeroIds: toValidHeroIds(raw?.favoriteHeroIds)
  };
}

/**
 * Loads persisted ranked draft preferences (platform, rank tier, map, and comfort hero pool).
 */
export function loadDraftPrefs() {
  try {
    if (typeof localStorage === 'undefined') {
      return { platform: 'pc', rank: 'all', mapId: 'all', favoriteHeroIds: [] };
    }
    const raw = localStorage.getItem(DRAFT_PREFS_STORAGE_KEY);
    if (!raw) return { platform: 'pc', rank: 'all', mapId: 'all', favoriteHeroIds: [] };
    return sanitizeDraftPrefs(JSON.parse(raw));
  } catch {
    return { platform: 'pc', rank: 'all', mapId: 'all', favoriteHeroIds: [] };
  }
}

/**
 * Validates and persists ranked draft preferences to localStorage.
 */
export function saveDraftPrefs(prefs) {
  const clean = sanitizeDraftPrefs(prefs);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(DRAFT_PREFS_STORAGE_KEY, JSON.stringify(clean));
    }
  } catch {
    // Ignore storage quota or restricted context errors
  }
  return clean;
}

function doesHeroCounter(attackerId, targetId) {
  if (!attackerId || !targetId || attackerId === targetId) return false;
  const attackerSyn = getHeroSynergy(attackerId);
  const targetSyn = getHeroSynergy(targetId);
  return attackerSyn.counters.includes(targetId) || targetSyn.counteredBy.includes(attackerId);
}

function getSortedOfficialLineups({ platform, rank }) {
  const raw = getOfficialLineups({ platform, rank });
  if (!Array.isArray(raw)) return [];
  return [...raw]
    .filter((l) => l && typeof l === 'object')
    .sort((a, b) => (Number(b.winRate) || 0) - (Number(a.winRate) || 0) || (Number(b.pickRate) || 0) - (Number(a.pickRate) || 0));
}

function canLineupAccommodateRoles(lineup, roleCounts, totalCount) {
  const v = Number(lineup.vanguard) || 0;
  const d = Number(lineup.duelist) || 0;
  const s = Number(lineup.strategist) || 0;
  const fixedV = roleCounts.Vanguard || 0;
  const fixedD = Math.max(0, (roleCounts.Duelist || 0) - (roleCounts.Flex || 0));
  const fixedS = roleCounts.Strategist || 0;
  return fixedV <= v && fixedD <= d && fixedS <= s && totalCount <= v + d + s;
}

function computeOfficialLineupFit(candidate, allyIds, sortedLineups) {
  const top3 = sortedLineups.slice(0, 3);
  if (top3.length === 0 || allyIds.length >= 6) {
    return { bonus: 0, matchedLineup: null };
  }

  const currentCounts = getTeamRoleCounts(allyIds);
  const achievableTop3 = top3.filter((l) => canLineupAccommodateRoles(l, currentCounts, allyIds.length));
  const pool = achievableTop3.length > 0 ? achievableTop3 : top3;

  if (candidate.role === 'Multi-Role') {
    const matchedLineup = pool.find((l) => canLineupAccommodateRoles(l, currentCounts, allyIds.length + 1)) || null;
    return matchedLineup ? { bonus: 8, matchedLineup } : { bonus: 0, matchedLineup: null };
  }

  const nextCounts = {
    ...currentCounts,
    [candidate.role]: (currentCounts[candidate.role] || 0) + 1
  };

  let matchedLineup = null;
  if (achievableTop3.length > 0) {
    matchedLineup = achievableTop3.find((l) => canLineupAccommodateRoles(l, nextCounts, allyIds.length + 1)) || null;
  } else {
    const roleKey = candidate.role.toLowerCase();
    matchedLineup = top3.find((l) => (nextCounts[candidate.role] || 0) <= (Number(l[roleKey]) || 0)) || null;
  }

  return matchedLineup ? { bonus: 8, matchedLineup } : { bonus: 0, matchedLineup: null };
}

function summarizeArchetypeIdentity(heroIds) {
  const counts = getTeamArchetypeCounts(heroIds);
  const archetypes = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }));

  return {
    primary: archetypes[0]?.name || null,
    secondary: archetypes[1]?.name || null,
    label: archetypes.slice(0, 2).map((a) => a.name).join(' / ') || 'Flexible',
    archetypes
  };
}

function findMatchingOfficialLineup(allyIds, roleCounts, sortedLineups) {
  if (allyIds.length === 0 || sortedLineups.length === 0) return null;

  if (allyIds.length === 6) {
    const exact = sortedLineups.find((l) => canLineupAccommodateRoles(l, roleCounts, 6));
    return exact ? { ...exact, isExact: true } : null;
  }

  const compatible = sortedLineups.find((l) => canLineupAccommodateRoles(l, roleCounts, allyIds.length));
  return compatible ? { ...compatible, isExact: false } : null;
}

function evaluateHeroMapFit(heroId, archetypes, mapMeta) {
  if (!mapMeta) {
    return {
      recBonus: 0,
      banBonus: 0,
      recReasons: [],
      banReason: null,
      isSpecialist: false,
      favoredCount: 0,
      disfavoredOnly: false
    };
  }

  const archs = Array.isArray(archetypes) ? archetypes : [];
  const favoredSet = new Set(mapMeta.favoredArchetypes || []);
  const disfavoredSet = new Set(mapMeta.disfavoredArchetypes || []);
  const isSpecialist = Array.isArray(mapMeta.strongHeroes) && mapMeta.strongHeroes.includes(heroId);
  const isPriorityBan = Array.isArray(mapMeta.priorityBanIds) && mapMeta.priorityBanIds.includes(heroId);
  const favoredMatches = archs.filter((a) => favoredSet.has(a));
  const disfavoredMatches = archs.filter((a) => disfavoredSet.has(a));
  const disfavoredOnly = disfavoredMatches.length > 0 && favoredMatches.length === 0 && !isSpecialist;

  let recBonus = 0;
  const recReasons = [];
  if (isSpecialist) {
    recBonus += 16;
    recReasons.push({ kind: 'map', text: `📍 Strong on ${mapMeta.name}` });
  } else if (favoredMatches.length >= 2 || favoredMatches[0] === mapMeta.favoredArchetypes?.[0]) {
    recBonus += 9;
    recReasons.push({ kind: 'map', text: `🗺 Fits ${favoredMatches[0]} Map` });
  } else if (favoredMatches.length === 1) {
    recBonus += 5;
    recReasons.push({ kind: 'map', text: `🗺 Fits ${favoredMatches[0]}` });
  }
  if (disfavoredOnly) {
    recBonus -= 9;
    recReasons.push({ kind: 'warn', text: `⚠ Disfavored on ${mapMeta.name}` });
  }

  let banBonus = 0;
  let banReason = null;
  if (isPriorityBan) {
    banBonus += 14;
    banReason = `🗺 Priority Ban on ${mapMeta.name}`;
  } else if (isSpecialist) {
    banBonus += 9;
    banReason = `📍 Strong on ${mapMeta.name}`;
  } else if (favoredMatches.length >= 2) {
    banBonus += 5;
  } else if (disfavoredOnly) {
    banBonus -= 6;
  }

  return {
    recBonus,
    banBonus,
    recReasons,
    banReason,
    isSpecialist,
    favoredCount: favoredMatches.length,
    disfavoredOnly
  };
}

/**
 * Ranks all 56 heroes as Smart Ban candidates combining:
 * - Protection of user's favorite pool and drafted allies (-80)
 * - Counter threats against favorites (+34) and allies (+28)
 * - Official rank/platform meta threat (banRate, winRate, pickRate, tier)
 * - Map terrain / specialist threat bonus
 * - Synergy / Team-Up threat with drafted enemy picks (+10)
 */
export function computeSmartBans({
  favoriteHeroIds = [],
  allyIds = [],
  enemyIds = [],
  bannedIds = [],
  platform = 'pc',
  rank = 'all',
  mapId = 'all'
} = {}) {
  const cleanPlatform = normalizePlatform(platform);
  const cleanRank = normalizeRank(rank);
  const mapMeta = getMapMeta(normalizeMapId(mapId));
  const validFavorites = toValidHeroIds(favoriteHeroIds);
  const validAllies = toValidHeroIds(allyIds);
  const validEnemies = toValidHeroIds(enemyIds);
  const validBanned = toValidHeroIds(bannedIds);

  const favoriteSet = new Set(validFavorites);
  const allySet = new Set(validAllies);
  const enemySet = new Set(validEnemies);
  const bannedSet = new Set(validBanned);
  const protectedTargets = [...new Set([...validFavorites, ...validAllies])];

  return HEROES.map((candidate) => {
    const candidateSyn = getHeroSynergy(candidate.id);
    const officialStat = getOfficialHeroStat(candidate.id, { platform: cleanPlatform, rank: cleanRank }) || null;
    const isProtected = favoriteSet.has(candidate.id) || allySet.has(candidate.id);
    const alreadyBanned = bannedSet.has(candidate.id);

    let rawScore = 0;
    const reasons = [];
    const countersProtected = [];

    if (isProtected) {
      rawScore -= 80;
      reasons.push('Protected Pick');
    }

    for (const targetId of protectedTargets) {
      if (doesHeroCounter(candidate.id, targetId)) {
        const targetHero = HERO_BY_ID[targetId];
        if (targetHero) countersProtected.push(targetHero.name);
        rawScore += favoriteSet.has(targetId) ? 34 : 28;
      }
    }

    if (countersProtected.length > 0) {
      const preview = countersProtected.slice(0, 2).join(', ');
      const suffix = countersProtected.length > 2 ? ` +${countersProtected.length - 2}` : '';
      reasons.push(`Counters ${preview}${suffix}`);
    }

    if (officialStat) {
      const banRate = Number(officialStat.banRate) || 0;
      const winRate = Number(officialStat.winRate) || 0;
      const pickRate = Number(officialStat.pickRate) || 0;
      const tierBonus = BAN_TIER_BONUS[officialStat.tier] || 0;

      rawScore += banRate * 1.4 + Math.max(0, winRate - 48) * 5.2 + pickRate * 0.6 + tierBonus;

      if (officialStat.tier === 'S+' || officialStat.tier === 'S') {
        reasons.push(`${officialStat.tier}-Tier (${winRate.toFixed(1)}% WR)`);
      } else if (winRate >= 51.5) {
        reasons.push(`High WR (${winRate.toFixed(1)}%)`);
      }
      if (banRate >= 10) {
        reasons.push(`${banRate.toFixed(1)}% Ban Rate`);
      }
    }

    if (mapMeta && !isProtected) {
      const mapFit = evaluateHeroMapFit(candidate.id, candidateSyn.archetypes, mapMeta);
      rawScore += mapFit.banBonus;
      if (mapFit.banReason) {
        reasons.push(mapFit.banReason);
      }
    }

    if (validEnemies.length > 0 && !enemySet.has(candidate.id)) {
      const enemyFilteredIds = validEnemies.filter((eid) => eid !== candidate.id);
      const enemyFilteredSet = new Set(enemyFilteredIds);
      const candidateTeamUps = TEAM_UPS_BY_HERO.get(candidate.id) || [];

      const sharesEnemyTeamUp = candidateTeamUps.some(
        (tu) =>
          doesHeroPairInTeamUp(tu, candidate.id, enemyFilteredSet) ||
          tu.allHeroIds.some((id) => id !== candidate.id && enemyFilteredSet.has(id))
      );
      const isEnemyPartner = enemyFilteredIds.some(
        (eid) => candidateSyn.bestPartners.includes(eid) || getHeroSynergy(eid).bestPartners.includes(candidate.id)
      );
      const enemyArchCounts = getTeamArchetypeCounts(enemyFilteredIds);
      const sharesEnemyArch = candidateSyn.archetypes.some((arch) => (enemyArchCounts.get(arch) || 0) > 0);

      if (sharesEnemyTeamUp || isEnemyPartner || sharesEnemyArch) {
        rawScore += 10;
        reasons.push(sharesEnemyTeamUp ? 'Enemy Team-Up Threat' : 'Fits Enemy Draft');
      }
    }

    return {
      heroId: candidate.id,
      hero: candidate,
      score: Math.round(rawScore),
      _rawScore: rawScore,
      officialStat,
      countersProtected,
      isProtected,
      alreadyBanned,
      reasons
    };
  })
    .sort(
      (a, b) =>
        b._rawScore - a._rawScore ||
        (Number(b.officialStat?.winRate) || 0) - (Number(a.officialStat?.winRate) || 0) ||
        a.hero.name.localeCompare(b.hero.name)
    )
    .map(({ _rawScore, ...entry }) => entry);
}

/**
 * Ranks available (unbanned, undrafted) heroes using Team-Up & counter synergy,
 * official platform/rank meta strength, personal comfort pool, and official top lineup fit.
 */
export function computeRankAwareRecommendations({
  allyIds = [],
  enemyIds = [],
  bannedIds = [],
  favoriteHeroIds = [],
  platform = 'pc',
  rank = 'all',
  mapId = 'all'
} = {}) {
  const cleanPlatform = normalizePlatform(platform);
  const cleanRank = normalizeRank(rank);
  const mapMeta = getMapMeta(normalizeMapId(mapId));
  const validAllies = toValidHeroIds(allyIds);
  const validEnemies = toValidHeroIds(enemyIds);
  const validBanned = toValidHeroIds(bannedIds);
  const validFavorites = toValidHeroIds(favoriteHeroIds);

  const allySet = new Set(validAllies);
  const enemySet = new Set(validEnemies);
  const bannedSet = new Set(validBanned);
  const favoriteSet = new Set(validFavorites);
  const sortedLineups = getSortedOfficialLineups({ platform: cleanPlatform, rank: cleanRank });

  return HEROES.filter((h) => !bannedSet.has(h.id) && !allySet.has(h.id) && !enemySet.has(h.id))
    .map((candidate) => {
      const evalEntry = evaluateCandidate(candidate, {
        allyIds: validAllies,
        enemyIds: validEnemies,
        bannedSet
      });
      const officialStat = getOfficialHeroStat(candidate.id, { platform: cleanPlatform, rank: cleanRank }) || null;
      const isFavoritePick = favoriteSet.has(candidate.id);
      const reasons = [...evalEntry.reasons];
      let rawScore = evalEntry.score;

      if (officialStat) {
        const winRate = Number(officialStat.winRate) || 50;
        const tierBonus = REC_TIER_BONUS[officialStat.tier] || 0;
        const winRateBonus = (winRate - 50) * 1.5;
        rawScore += tierBonus + winRateBonus;

        if (officialStat.tier === 'S+' || officialStat.tier === 'S' || officialStat.tier === 'A') {
          reasons.push({
            kind: 'meta',
            text: `${officialStat.tier} Tier · ${winRate.toFixed(1)}% WR`
          });
        } else if (officialStat.tier === 'C') {
          reasons.push({
            kind: 'meta',
            text: `C Tier · ${winRate.toFixed(1)}% WR`
          });
        }
      }

      if (isFavoritePick) {
        rawScore += 14;
        reasons.push({ kind: 'synergy', text: '★ Your Pool' });
      }

      const { bonus: lineupBonus, matchedLineup } = computeOfficialLineupFit(candidate, validAllies, sortedLineups);
      if (lineupBonus > 0 && matchedLineup) {
        rawScore += lineupBonus;
        reasons.push({ kind: 'role', text: `Fits ${matchedLineup.comp} Meta` });
      }

      const candidateSyn = getHeroSynergy(candidate.id);
      const mapFit = evaluateHeroMapFit(candidate.id, candidateSyn.archetypes, mapMeta);
      if (mapMeta) {
        rawScore += mapFit.recBonus;
        reasons.push(...mapFit.recReasons);
      }

      return {
        ...evalEntry,
        score: Math.round(rawScore),
        _rawScore: rawScore,
        officialStat,
        isFavoritePick,
        isMapSpecialist: mapFit.isSpecialist,
        reasons
      };
    })
    .sort(
      (a, b) =>
        b._rawScore - a._rawScore ||
        (Number(b.officialStat?.winRate) || 0) - (Number(a.officialStat?.winRate) || 0) ||
        a.hero.name.localeCompare(b.hero.name)
    )
    .map(({ _rawScore, ...entry }) => entry);
}

function buildMatchupVerdict({
  validAllies,
  validEnemies,
  roleCounts,
  compIdentity,
  enemyIdentity,
  activeTeamUps,
  enemyActiveTeamUps,
  biggestThreats,
  mapMeta,
  mapFitSummary
}) {
  if (validAllies.length === 0 && validEnemies.length === 0) {
    return {
      status: 'neutral',
      headline: mapMeta ? `Drafting on ${mapMeta.name}` : 'Draft Board Empty',
      summary: mapMeta
        ? `${mapMeta.mode} · Favors ${mapMeta.favoredArchetypes.join(' / ')} — draft allies or set Your Pool for map-weighted bans & picks.`
        : 'Select Your Pool or draft Allies and Enemies to evaluate Team-Ups, counters, and official meta fit.',
      allyAdvantages: [],
      warnings: [],
      allyCounterHits: 0,
      enemyCounterHits: 0
    };
  }

  const allyAdvantages = [];
  const warnings = [];
  const allySet = new Set(validAllies);

  let allyCounterHits = 0;
  for (const aid of validAllies) {
    for (const eid of validEnemies) {
      if (doesHeroCounter(aid, eid)) allyCounterHits += 1;
    }
  }

  let enemyCounterHits = 0;
  for (const eid of validEnemies) {
    for (const aid of validAllies) {
      if (doesHeroCounter(eid, aid)) enemyCounterHits += 1;
    }
  }

  if (allyCounterHits > 0) {
    allyAdvantages.push(`${allyCounterHits} active ally counter matchup${allyCounterHits > 1 ? 's' : ''}`);
  }
  if (activeTeamUps.length > 0) {
    allyAdvantages.push(`${activeTeamUps.length} active Team-Up${activeTeamUps.length > 1 ? 's' : ''}`);
  }
  if (activeTeamUps.length > enemyActiveTeamUps.length && validEnemies.length > 0) {
    allyAdvantages.push('Team-Up advantage over enemy comp');
  }

  if (validAllies.length >= 3 && roleCounts.Strategist === 0) {
    warnings.push('No Strategist drafted yet');
  }
  if (validAllies.length >= 3 && roleCounts.Vanguard === 0) {
    warnings.push('No Vanguard frontline drafted yet');
  }

  const allyThreatCount = biggestThreats.filter((t) =>
    t.threatens.some((name) => validAllies.some((aid) => HERO_BY_ID[aid]?.name === name))
  ).length;
  if (allyThreatCount > 0) {
    warnings.push(
      `${allyThreatCount} enemy pick${allyThreatCount > 1 ? 's directly counter' : ' directly counters'} drafted allies`
    );
  } else if (biggestThreats.length > 0) {
    warnings.push(
      `${biggestThreats.length} enemy pick${biggestThreats.length > 1 ? 's threaten' : ' threatens'} your hero pool`
    );
  }

  const allyArchMap = getTeamArchetypeCounts(validAllies);
  const enemyArchMap = getTeamArchetypeCounts(validEnemies);
  if (validAllies.length > 0 && validEnemies.length > 0) {
    if (enemyIdentity.primary === 'Dive') {
      if ((allyArchMap.get('Anti-Dive') || 0) > 0 || (allyArchMap.get('Bunker') || 0) > 0) {
        allyAdvantages.push('Anti-Dive / Bunker checks Enemy Dive');
      } else if ((allyArchMap.get('Poke') || 0) > 0) {
        warnings.push('Backline Poke exposed to Enemy Dive');
      }
    }
    if (enemyIdentity.primary === 'Poke' && (allyArchMap.get('Dive') || 0) > 0) {
      allyAdvantages.push('Dive pressure disrupts Enemy Poke');
    }
    if ((enemyArchMap.get('Brawl') || 0) >= 2 && (allyArchMap.get('Poke') || 0) >= 2) {
      allyAdvantages.push('Poke range pressures Enemy Brawl');
    }
  }

  let mapEdge = 0;
  if (mapMeta && mapFitSummary) {
    if (validAllies.length > 0 && mapFitSummary.allyFitCount >= Math.ceil(validAllies.length / 2)) {
      allyAdvantages.push(`Squad fits ${mapMeta.name} (${mapMeta.favoredArchetypes.slice(0, 2).join(' / ')})`);
      mapEdge += 1;
    }
    if (mapFitSummary.allyDisfavoredCount >= Math.max(1, Math.floor(validAllies.length / 2))) {
      warnings.push(
        `${mapFitSummary.allyDisfavoredCount} ally pick${mapFitSummary.allyDisfavoredCount > 1 ? 's struggle' : ' struggles'} on ${mapMeta.name}`
      );
      mapEdge -= 1;
    }
    if (validEnemies.length >= 2 && mapFitSummary.enemySpecialistCount > mapFitSummary.allySpecialistCount) {
      warnings.push(`Enemy drafted ${mapFitSummary.enemySpecialistCount} ${mapMeta.name} specialist(s)`);
    }
  }

  const edge =
    allyCounterHits * 2 +
    activeTeamUps.length +
    allyAdvantages.length +
    mapEdge -
    enemyCounterHits * 2 -
    warnings.length -
    (enemyActiveTeamUps.length > activeTeamUps.length ? 1 : 0);

  let status = 'even';
  let headline = 'Even Matchup';
  if (enemyCounterHits >= 2 || (warnings.length >= 2 && edge <= 0) || edge <= -2) {
    status = 'warning';
    headline = 'Counter Pressure Alert';
  } else if (edge >= 2 && warnings.length === 0) {
    status = 'favored';
    headline = 'Favorable Draft Edge';
  } else if (edge >= 2) {
    status = 'favored';
    headline = 'Strong Core · Watch Threats';
  } else if (validEnemies.length === 0 && allySet.size > 0) {
    status = activeTeamUps.length > 0 ? 'favored' : 'even';
    headline = activeTeamUps.length > 0 ? `${compIdentity.label} Online` : 'Building Team Core';
  }

  const summaryParts = [];
  if (allyAdvantages.length > 0) summaryParts.push(allyAdvantages[0]);
  if (warnings.length > 0) summaryParts.push(warnings[0]);
  const summary =
    summaryParts.length > 0
      ? summaryParts.join(' • ')
      : `${compIdentity.label} vs ${validEnemies.length > 0 ? enemyIdentity.label : 'Open Enemy Draft'}`;

  return {
    status,
    headline,
    summary,
    allyAdvantages,
    warnings,
    allyCounterHits,
    enemyCounterHits
  };
}

/**
 * Analyzes the full draft board: ally role split, ally/enemy comp identities,
 * active Team-Ups, official lineup matches, top enemy threats with counter suggestions,
 * and an overall matchup verdict.
 */
export function analyzeDraftBoard({
  allyIds = [],
  enemyIds = [],
  bannedIds = [],
  favoriteHeroIds = [],
  platform = 'pc',
  rank = 'all',
  mapId = 'all'
} = {}) {
  const cleanPlatform = normalizePlatform(platform);
  const cleanRank = normalizeRank(rank);
  const mapMeta = getMapMeta(normalizeMapId(mapId));
  const validAllies = toValidHeroIds(allyIds);
  const validEnemies = toValidHeroIds(enemyIds);
  const validBanned = toValidHeroIds(bannedIds);
  const validFavorites = toValidHeroIds(favoriteHeroIds);

  const allySet = new Set(validAllies);
  const enemySet = new Set(validEnemies);
  const bannedSet = new Set(validBanned);
  const favoriteSet = new Set(validFavorites);
  const protectedTargets = [...new Set([...validAllies, ...validFavorites])];

  const roleCounts = getTeamRoleCounts(validAllies);
  const compIdentity = summarizeArchetypeIdentity(validAllies);
  const enemyIdentity = summarizeArchetypeIdentity(validEnemies);
  const activeTeamUps = NORMALIZED_TEAM_UPS.filter((tu) => isTeamUpActiveForSet(tu, allySet));
  const enemyActiveTeamUps = NORMALIZED_TEAM_UPS.filter((tu) => isTeamUpActiveForSet(tu, enemySet));

  const allOfficialLineups = getSortedOfficialLineups({ platform: cleanPlatform, rank: cleanRank });
  const topOfficialLineups = allOfficialLineups.slice(0, 4);
  const matchingOfficialLineup = findMatchingOfficialLineup(validAllies, roleCounts, allOfficialLineups);

  const availablePool = HEROES.filter(
    (h) => !bannedSet.has(h.id) && !allySet.has(h.id) && !enemySet.has(h.id)
  );

  const biggestThreats = validEnemies
    .map((eid) => {
      const enemyHero = HERO_BY_ID[eid];
      const threatens = [];
      for (const targetId of protectedTargets) {
        if (doesHeroCounter(eid, targetId)) {
          const targetHero = HERO_BY_ID[targetId];
          if (targetHero) threatens.push(targetHero.name);
        }
      }
      if (threatens.length === 0) return null;

      const counterPickSuggestions = availablePool
        .filter((h) => doesHeroCounter(h.id, eid))
        .map((h) => {
          const evalRes = evaluateCandidate(h, {
            allyIds: validAllies,
            enemyIds: validEnemies,
            bannedSet
          });
          const stat = getOfficialHeroStat(h.id, { platform: cleanPlatform, rank: cleanRank });
          const score =
            evalRes.score +
            (favoriteSet.has(h.id) ? 14 : 0) +
            (REC_TIER_BONUS[stat?.tier] || 0) +
            ((Number(stat?.winRate) || 50) - 50);
          return { hero: h, score };
        })
        .sort((a, b) => b.score - a.score || a.hero.name.localeCompare(b.hero.name))
        .slice(0, 2)
        .map((item) => item.hero);

      const enemyStat = getOfficialHeroStat(eid, { platform: cleanPlatform, rank: cleanRank });
      return {
        enemyHero,
        threatens,
        counterPickSuggestions,
        _enemyWinRate: Number(enemyStat?.winRate) || 0
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.threatens.length - a.threatens.length || b._enemyWinRate - a._enemyWinRate)
    .map(({ _enemyWinRate, ...item }) => item);

  let mapFitSummary = null;
  if (mapMeta) {
    let allyFitCount = 0;
    let allySpecialistCount = 0;
    let allyDisfavoredCount = 0;
    for (const aid of validAllies) {
      const fit = evaluateHeroMapFit(aid, getHeroSynergy(aid).archetypes, mapMeta);
      if (fit.isSpecialist) allySpecialistCount += 1;
      if (fit.isSpecialist || fit.favoredCount > 0) allyFitCount += 1;
      if (fit.disfavoredOnly) allyDisfavoredCount += 1;
    }

    let enemySpecialistCount = 0;
    for (const eid of validEnemies) {
      const fit = evaluateHeroMapFit(eid, getHeroSynergy(eid).archetypes, mapMeta);
      if (fit.isSpecialist) enemySpecialistCount += 1;
    }

    let statusLabel = 'Neutral Map Fit';
    if (allyDisfavoredCount >= Math.max(1, Math.floor(validAllies.length / 2)) && validAllies.length > 0) {
      statusLabel = 'Off-Map Comp Risk';
    } else if (validAllies.length > 0 && allyFitCount >= Math.ceil(validAllies.length / 2)) {
      statusLabel = allySpecialistCount > 0 ? 'Strong Map Meta Fit' : 'Good Map Fit';
    }

    mapFitSummary = {
      mapMeta,
      allyFitCount,
      allySpecialistCount,
      allyDisfavoredCount,
      enemySpecialistCount,
      statusLabel
    };
  }

  const matchupVerdict = buildMatchupVerdict({
    validAllies,
    validEnemies,
    roleCounts,
    compIdentity,
    enemyIdentity,
    activeTeamUps,
    enemyActiveTeamUps,
    biggestThreats,
    mapMeta,
    mapFitSummary
  });

  return {
    roleCounts,
    compIdentity,
    enemyIdentity,
    activeTeamUps,
    matchingOfficialLineup,
    topOfficialLineups,
    biggestThreats,
    mapFitSummary,
    matchupVerdict
  };
}
