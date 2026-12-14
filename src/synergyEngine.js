import { HEROES, HERO_BY_ID } from '../data/heroes.js';
import { TEAM_UPS, HERO_SYNERGY } from '../data/teamUps.js';

export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function resolveHeroId(rawId) {
  if (!rawId) return null;
  if (HERO_BY_ID[rawId]) return rawId;
  const slug = slugify(rawId);
  if (HERO_BY_ID[slug]) return slug;
  const found = HEROES.find((h) => h.name.toLowerCase() === String(rawId).toLowerCase());
  return found ? found.id : null;
}

export const NORMALIZED_TEAM_UPS = (Array.isArray(TEAM_UPS) ? TEAM_UPS : [])
  .filter((tu) => tu && typeof tu === 'object')
  .map((tu, idx) => {
    const anchorIds = (Array.isArray(tu.anchorIds) ? tu.anchorIds : [])
      .map(resolveHeroId)
      .filter(Boolean);
    const partnerIds = (Array.isArray(tu.partnerIds) ? tu.partnerIds : [])
      .map(resolveHeroId)
      .filter(Boolean);
    const rawAll = Array.isArray(tu.allHeroIds)
      ? tu.allHeroIds.map(resolveHeroId).filter(Boolean)
      : [...anchorIds, ...partnerIds];
    const allHeroIds = [...new Set([...anchorIds, ...partnerIds, ...rawAll])];

    return {
      id: String(tu.id ?? `tu-${idx}`),
      name: String(tu.name ?? 'Team-Up'),
      anchorIds,
      partnerIds,
      allHeroIds,
      effect: String(tu.effect ?? tu.description ?? ''),
      sourceUrl: tu.sourceUrl ? String(tu.sourceUrl) : ''
    };
  });

export const TEAM_UPS_BY_HERO = new Map();
for (const h of HEROES) TEAM_UPS_BY_HERO.set(h.id, []);
for (const tu of NORMALIZED_TEAM_UPS) {
  for (const hid of tu.allHeroIds) {
    if (!TEAM_UPS_BY_HERO.has(hid)) TEAM_UPS_BY_HERO.set(hid, []);
    TEAM_UPS_BY_HERO.get(hid).push(tu);
  }
}

export function getHeroSynergy(heroId) {
  const raw =
    (HERO_SYNERGY && (HERO_SYNERGY[heroId] || HERO_SYNERGY[HERO_BY_ID[heroId]?.name])) || null;
  if (!raw || typeof raw !== 'object') {
    return {
      hasData: false,
      archetypes: [],
      bestPartners: [],
      counters: [],
      counteredBy: [],
      summary: ''
    };
  }
  return {
    hasData: true,
    archetypes: Array.isArray(raw.archetypes) ? raw.archetypes.map(String) : [],
    bestPartners: (Array.isArray(raw.bestPartners) ? raw.bestPartners : [])
      .map(resolveHeroId)
      .filter(Boolean),
    counters: (Array.isArray(raw.counters) ? raw.counters : [])
      .map(resolveHeroId)
      .filter(Boolean),
    counteredBy: (Array.isArray(raw.counteredBy) ? raw.counteredBy : [])
      .map(resolveHeroId)
      .filter(Boolean),
    summary: String(raw.summary ?? '')
  };
}

export function isTeamUpActiveForSet(tu, heroIdSet) {
  if (tu.anchorIds.length > 0 && tu.partnerIds.length > 0) {
    const hasAnchor = tu.anchorIds.some((id) => heroIdSet.has(id));
    const hasPartner = tu.partnerIds.some((id) => heroIdSet.has(id));
    return hasAnchor && hasPartner;
  }
  let count = 0;
  for (const id of tu.allHeroIds) {
    if (heroIdSet.has(id)) count += 1;
  }
  return count >= 2;
}

export function doesHeroPairInTeamUp(tu, candidateId, existingSet) {
  if (!tu.allHeroIds.includes(candidateId)) return false;
  if (tu.anchorIds.length > 0 && tu.partnerIds.length > 0) {
    const candidateIsAnchor = tu.anchorIds.includes(candidateId);
    const candidateIsPartner = tu.partnerIds.includes(candidateId);
    const hasExistingAnchor = tu.anchorIds.some((id) => id !== candidateId && existingSet.has(id));
    const hasExistingPartner = tu.partnerIds.some((id) => id !== candidateId && existingSet.has(id));
    return (candidateIsAnchor && hasExistingPartner) || (candidateIsPartner && hasExistingAnchor);
  }
  return tu.allHeroIds.some((id) => id !== candidateId && existingSet.has(id));
}

export function getTeamRoleCounts(heroIds) {
  const counts = { Vanguard: 0, Duelist: 0, Strategist: 0, Flex: 0 };
  for (const id of heroIds) {
    const h = HERO_BY_ID[id];
    if (!h) continue;
    if (h.role === 'Multi-Role') {
      counts.Flex += 1;
      counts.Duelist += 1;
    } else if (counts[h.role] !== undefined) {
      counts[h.role] += 1;
    }
  }
  return counts;
}

export function getTeamArchetypeCounts(heroIds) {
  const counts = new Map();
  for (const id of heroIds) {
    const syn = getHeroSynergy(id);
    for (const arch of syn.archetypes) {
      counts.set(arch, (counts.get(arch) || 0) + 1);
    }
  }
  return counts;
}

/**
 * Scores a candidate hero for Team Builder, Ranked Draft, and Synergy Inspector views.
 */
export function evaluateCandidate(candidate, context) {
  const { allyIds = [], enemyIds = [], bannedSet = new Set(), focusHeroId = null } = context;
  const referenceSet = new Set(focusHeroId ? [focusHeroId, ...allyIds] : allyIds);
  const candidateSyn = getHeroSynergy(candidate.id);
  const candidateTeamUps = TEAM_UPS_BY_HERO.get(candidate.id) || [];

  let score = 0;
  const reasons = [];
  const activatedTeamUps = [];
  const bridgedTeamUps = [];

  for (const tu of candidateTeamUps) {
    const alreadyActive = isTeamUpActiveForSet(tu, referenceSet);
    const pairedWithRef = doesHeroPairInTeamUp(tu, candidate.id, referenceSet);
    const hasRefOverlap = tu.allHeroIds.some((id) => id !== candidate.id && referenceSet.has(id));

    if (pairedWithRef && !alreadyActive) {
      activatedTeamUps.push(tu);
      score += 36;
    } else if (pairedWithRef && alreadyActive) {
      bridgedTeamUps.push(tu);
      score += 18;
    } else if (hasRefOverlap) {
      bridgedTeamUps.push(tu);
      score += 12;
    }
  }

  const totalConnectedTeamUps = activatedTeamUps.length + bridgedTeamUps.length;
  const multiTeamUpChain = totalConnectedTeamUps >= 2;
  const highBridgeCount = candidateTeamUps.length >= 2 && totalConnectedTeamUps >= 1;

  if (activatedTeamUps.length >= 2) {
    score += 28;
    reasons.push({
      kind: 'chain',
      text: `Chain Synergy: unlocks ${activatedTeamUps.length} Team-Ups`
    });
  } else if (multiTeamUpChain) {
    score += 18;
    reasons.push({
      kind: 'chain',
      text: `Multi-Team-Up Overlap (${totalConnectedTeamUps} links)`
    });
  } else if (activatedTeamUps.length === 1) {
    reasons.push({
      kind: 'teamup',
      text: `Activates ${activatedTeamUps[0].name}`
    });
  }

  if (candidateTeamUps.length >= 2 && totalConnectedTeamUps >= 1) {
    const futureLinks = candidateTeamUps.filter(
      (tu) => !activatedTeamUps.includes(tu) && tu.allHeroIds.some((id) => !bannedSet.has(id) && id !== candidate.id)
    );
    if (futureLinks.length > 0) {
      score += Math.min(10, futureLinks.length * 4);
      if (highBridgeCount && !reasons.some((r) => r.kind === 'chain')) {
        reasons.push({
          kind: 'chain',
          text: `Bridges ${candidateTeamUps.length} total Team-Ups`
        });
      }
    }
  }

  let partnerMatches = 0;
  for (const refId of referenceSet) {
    const refSyn = getHeroSynergy(refId);
    if (refSyn.bestPartners.includes(candidate.id) || candidateSyn.bestPartners.includes(refId)) {
      partnerMatches += 1;
    }
  }
  if (partnerMatches > 0) {
    score += Math.min(24, partnerMatches * 12);
    reasons.push({
      kind: 'synergy',
      text: partnerMatches > 1 ? `Core duo with ${partnerMatches} picks` : 'Strong duo synergy'
    });
  }

  const archCounts = getTeamArchetypeCounts([...referenceSet]);
  const sharedArchetypes = candidateSyn.archetypes.filter((a) => (archCounts.get(a) || 0) > 0);
  if (sharedArchetypes.length > 0) {
    score += sharedArchetypes.length * 9;
    reasons.push({
      kind: 'archetype',
      text: `Fits ${sharedArchetypes.slice(0, 2).join(' / ')} comp`
    });
  }

  const roleCounts = getTeamRoleCounts(allyIds);
  if (candidate.role === 'Multi-Role') {
    score += 12;
    reasons.push({ kind: 'role', text: 'Flex all roles' });
  } else {
    const currentInRole = roleCounts[candidate.role] || 0;
    if (allyIds.length < 6) {
      if (currentInRole === 0) {
        score += candidate.role === 'Strategist' || candidate.role === 'Vanguard' ? 22 : 14;
        reasons.push({ kind: 'role', text: `Fills needed ${candidate.role}` });
      } else if (currentInRole === 1) {
        score += candidate.role === 'Strategist' || candidate.role === 'Vanguard' ? 12 : 8;
        reasons.push({ kind: 'role', text: `Completes 2nd ${candidate.role}` });
      } else if (currentInRole >= 3) {
        score -= 16;
      }
    }
  }

  const counteredEnemies = [];
  const threatenedByEnemies = [];
  for (const eid of enemyIds) {
    const eSyn = getHeroSynergy(eid);
    if (candidateSyn.counters.includes(eid) || eSyn.counteredBy.includes(candidate.id)) {
      counteredEnemies.push(HERO_BY_ID[eid]?.name || eid);
    }
    if (candidateSyn.counteredBy.includes(eid) || eSyn.counters.includes(candidate.id)) {
      threatenedByEnemies.push(HERO_BY_ID[eid]?.name || eid);
    }
  }
  if (counteredEnemies.length > 0) {
    score += counteredEnemies.length * 14;
    reasons.push({
      kind: 'counter',
      text: `Counters ${counteredEnemies.slice(0, 2).join(', ')}`
    });
  }
  if (threatenedByEnemies.length > 0) {
    score -= threatenedByEnemies.length * 10;
  }

  if (referenceSet.size === 0 && candidateTeamUps.length > 0) {
    score += Math.min(8, candidateTeamUps.length * 2);
  }

  return {
    hero: candidate,
    score: Math.round(score),
    reasons,
    activatedTeamUps,
    bridgedTeamUps,
    candidateTeamUps,
    archetypes: candidateSyn.archetypes,
    counteredEnemies,
    threatenedByEnemies,
    isChainPick: multiTeamUpChain || highBridgeCount
  };
}
