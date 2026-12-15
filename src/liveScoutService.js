import { HERO_BY_ID } from '../data/heroes.js';
import { resolveHeroId } from './synergyEngine.js';

export const LOCAL_ACCOUNTS_STORAGE_KEY = 'rivalry_local_accounts_v1';

export function loadLocalAccounts() {
  try {
    const raw = localStorage.getItem(LOCAL_ACCOUNTS_STORAGE_KEY);
    if (!raw) return { selfQuery: '', allyQueriesRaw: '', enemyQueriesRaw: '' };
    const parsed = JSON.parse(raw);
    return {
      selfQuery: String(parsed?.selfQuery || ''),
      allyQueriesRaw: String(parsed?.allyQueriesRaw || ''),
      enemyQueriesRaw: String(parsed?.enemyQueriesRaw || '')
    };
  } catch {
    return { selfQuery: '', allyQueriesRaw: '', enemyQueriesRaw: '' };
  }
}

export function saveLocalAccounts(data) {
  try {
    const payload = {
      selfQuery: String(data?.selfQuery || '').trim(),
      allyQueriesRaw: String(data?.allyQueriesRaw || ''),
      enemyQueriesRaw: String(data?.enemyQueriesRaw || '')
    };
    localStorage.setItem(LOCAL_ACCOUNTS_STORAGE_KEY, JSON.stringify(payload));
    return payload;
  } catch {
    return { selfQuery: '', allyQueriesRaw: '', enemyQueriesRaw: '' };
  }
}

export function clearLocalAccounts() {
  try {
    localStorage.removeItem(LOCAL_ACCOUNTS_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

export function parsePlayerQueries(rawText) {
  const seen = new Set();
  const list = [];
  for (const part of String(rawText || '').split(/[\n,]+/)) {
    const clean = part.trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    list.push(clean);
    if (list.length >= 6) break;
  }
  return list;
}

function attachHeroRefs(player) {
  const topHeroes = (Array.isArray(player?.topHeroes) ? player.topHeroes : []).map((item) => {
    const heroId = item.heroId || resolveHeroId(item.heroName);
    const hero = heroId ? HERO_BY_ID[heroId] : null;
    return {
      ...item,
      heroId: heroId || null,
      heroName: hero ? hero.name : item.heroName,
      hero
    };
  });

  const recentMatches = (Array.isArray(player?.recentMatches) ? player.recentMatches : []).map((m) => {
    const heroId = m.heroId || resolveHeroId(m.heroName);
    const hero = heroId ? HERO_BY_ID[heroId] : null;
    return {
      ...m,
      heroId: heroId || null,
      heroName: hero ? hero.name : m.heroName,
      hero
    };
  });

  return {
    ...player,
    topHeroes,
    recentMatches
  };
}

const DEMO_ENEMY_TEMPLATES = [
  {
    name: 'WebSlinger99',
    rank: 'Celestial III',
    topHeroes: [
      { heroName: 'Spider-Man', matches: 62, wins: 40, winRate: 65, mvps: 14 },
      { heroName: 'Black Panther', matches: 16, wins: 9, winRate: 56, mvps: 2 },
      { heroName: 'Psylocke', matches: 9, wins: 5, winRate: 56, mvps: 1 }
    ],
    recentMatches: [
      { heroName: 'Spider-Man', result: 'W', kda: '24/4/7' },
      { heroName: 'Spider-Man', result: 'W', kda: '19/5/6' },
      { heroName: 'Black Panther', result: 'L', kda: '11/7/3' },
      { heroName: 'Spider-Man', result: 'W', kda: '21/3/9' }
    ]
  },
  {
    name: 'AsgardCrown',
    rank: 'Grandmaster I',
    topHeroes: [
      { heroName: 'Hela', matches: 48, wins: 30, winRate: 63, mvps: 11 },
      { heroName: 'Hawkeye', matches: 21, wins: 12, winRate: 57, mvps: 4 },
      { heroName: 'Phoenix', matches: 14, wins: 8, winRate: 57, mvps: 2 }
    ],
    recentMatches: [
      { heroName: 'Hela', result: 'W', kda: '27/4/5' },
      { heroName: 'Hela', result: 'L', kda: '16/6/4' },
      { heroName: 'Hawkeye', result: 'W', kda: '22/3/8' }
    ]
  },
  {
    name: 'SharkFinDiff',
    rank: 'Grandmaster II',
    topHeroes: [
      { heroName: 'Jeff the Land Shark', matches: 51, wins: 31, winRate: 61, mvps: 7 },
      { heroName: 'Luna Snow', matches: 26, wins: 15, winRate: 58, mvps: 5 },
      { heroName: 'Mantis', matches: 15, wins: 8, winRate: 53, mvps: 2 }
    ],
    recentMatches: [
      { heroName: 'Jeff the Land Shark', result: 'W', kda: '7/2/31' },
      { heroName: 'Luna Snow', result: 'W', kda: '9/3/28' },
      { heroName: 'Jeff the Land Shark', result: 'W', kda: '8/4/24' }
    ]
  },
  {
    name: 'YggdrasilWall',
    rank: 'Grandmaster I',
    topHeroes: [
      { heroName: 'Groot', matches: 44, wins: 25, winRate: 57, mvps: 8 },
      { heroName: 'Magneto', matches: 30, wins: 17, winRate: 57, mvps: 5 },
      { heroName: 'Doctor Strange', matches: 18, wins: 9, winRate: 50, mvps: 2 }
    ],
    recentMatches: [
      { heroName: 'Groot', result: 'W', kda: '15/4/19' },
      { heroName: 'Magneto', result: 'L', kda: '11/6/14' },
      { heroName: 'Groot', result: 'W', kda: '18/3/16' }
    ]
  },
  {
    name: 'MercPoolX',
    rank: 'Celestial III',
    topHeroes: [
      { heroName: 'Deadpool', matches: 39, wins: 23, winRate: 59, mvps: 9 },
      { heroName: 'Wolverine', matches: 24, wins: 14, winRate: 58, mvps: 5 },
      { heroName: 'Elsa Bloodstone', matches: 15, wins: 8, winRate: 53, mvps: 2 }
    ],
    recentMatches: [
      { heroName: 'Deadpool', result: 'W', kda: '23/6/8' },
      { heroName: 'Wolverine', result: 'W', kda: '17/5/9' },
      { heroName: 'Deadpool', result: 'L', kda: '14/7/6' }
    ]
  },
  {
    name: 'LokiShadow',
    rank: 'Diamond I',
    topHeroes: [
      { heroName: 'Loki', matches: 34, wins: 19, winRate: 56, mvps: 6 },
      { heroName: 'Cloak & Dagger', matches: 29, wins: 15, winRate: 52, mvps: 4 },
      { heroName: 'Invisible Woman', matches: 17, wins: 9, winRate: 53, mvps: 2 }
    ],
    recentMatches: [
      { heroName: 'Loki', result: 'W', kda: '8/3/26' },
      { heroName: 'Cloak & Dagger', result: 'L', kda: '5/6/21' }
    ]
  }
];

const DEMO_ALLY_TEMPLATES = [
  {
    name: 'Your Squad Captain',
    rank: 'Grandmaster II',
    topHeroes: [
      { heroName: 'Captain America', matches: 46, wins: 28, winRate: 61, mvps: 9 },
      { heroName: 'Thor', matches: 22, wins: 12, winRate: 55, mvps: 3 }
    ],
    recentMatches: [
      { heroName: 'Captain America', result: 'W', kda: '16/3/14' },
      { heroName: 'Captain America', result: 'W', kda: '14/4/18' }
    ]
  },
  {
    name: 'Squad Merc',
    rank: 'Grandmaster I',
    topHeroes: [
      { heroName: 'Deadpool', matches: 41, wins: 24, winRate: 59, mvps: 8 },
      { heroName: 'Star-Lord', matches: 20, wins: 11, winRate: 55, mvps: 3 }
    ],
    recentMatches: [{ heroName: 'Deadpool', result: 'W', kda: '22/5/9' }]
  },
  {
    name: 'Squad Support',
    rank: 'Grandmaster II',
    topHeroes: [
      { heroName: 'Jeff the Land Shark', matches: 37, wins: 22, winRate: 59, mvps: 5 },
      { heroName: 'Luna Snow', matches: 25, wins: 14, winRate: 56, mvps: 4 }
    ],
    recentMatches: [{ heroName: 'Jeff the Land Shark', result: 'W', kda: '6/2/29' }]
  }
];

function buildDemoReports(queries, side) {
  const bank = side === 'ally' ? DEMO_ALLY_TEMPLATES : DEMO_ENEMY_TEMPLATES;
  const labels = queries.length > 0 ? queries : bank.map((b) => b.name);
  const reports = labels.slice(0, 6).map((label, idx) => {
    const tpl = bank[idx % bank.length];
    return {
      ok: true,
      isDemo: true,
      player: attachHeroRefs({
        query: label,
        uid: `demo-${side}-${idx + 1}`,
        name: queries.length > 0 ? label : tpl.name,
        rank: tpl.rank,
        topHeroes: tpl.topHeroes,
        recentMatches: tpl.recentMatches
      })
    };
  });
  return {
    reports,
    globalErrorCode: null,
    globalMessage: 'Demo Lobby active (sample seasonal stats & match history).'
  };
}

export async function scoutPlayers(queries, { useDemo = false, side = 'enemy' } = {}) {
  const cleanQueries = Array.isArray(queries) ? queries.map((q) => String(q).trim()).filter(Boolean).slice(0, 6) : [];
  if (useDemo) {
    return buildDemoReports(cleanQueries, side);
  }

  if (cleanQueries.length === 0) {
    return {
      reports: [],
      globalErrorCode: 'MISSING_QUERY',
      globalMessage: 'Enter at least one Marvel Rivals username or numeric UID to scout.'
    };
  }

  const reports = await Promise.all(
    cleanQueries.map(async (q) => {
      try {
        const resp = await fetch(`/api/scout?query=${encodeURIComponent(q)}&includeHistory=1`);
        const contentType = resp.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          return {
            ok: false,
            isDemo: false,
            code: 'STATIC_LOCAL_HOST',
            query: q,
            message:
              'Live API proxy runs on Cloudflare Pages (/api/scout). Use Demo Lobby locally or test on rivalry.pages.dev once MARVEL_RIVALS_API_KEY is configured.'
          };
        }
        const data = await resp.json();
        if (!data?.ok) {
          return {
            ok: false,
            isDemo: false,
            code: data?.code || 'LOOKUP_FAILED',
            query: q,
            message: data?.message || 'Unable to load player stats.'
          };
        }
        return {
          ok: true,
          isDemo: false,
          player: attachHeroRefs(data.player)
        };
      } catch {
        return {
          ok: false,
          isDemo: false,
          code: 'NETWORK_ERROR',
          query: q,
          message: 'Network error contacting /api/scout.'
        };
      }
    })
  );

  const firstConfigErr = reports.find(
    (r) => !r.ok && (r.code === 'API_KEY_NOT_CONFIGURED' || r.code === 'STATIC_LOCAL_HOST')
  );

  return {
    reports,
    globalErrorCode: firstConfigErr ? firstConfigErr.code : null,
    globalMessage: firstConfigErr ? firstConfigErr.message : null
  };
}

export function computeTargetBans({ enemyReports = [], allyReports = [], bannedIds = [] } = {}) {
  const bannedSet = new Set(bannedIds);
  const allyMainMap = new Map();

  for (const rep of allyReports) {
    if (!rep?.ok || !rep.player) continue;
    for (const h of (rep.player.topHeroes || []).slice(0, 2)) {
      if (!h.heroId || h.matches < 10) continue;
      if (!allyMainMap.has(h.heroId)) allyMainMap.set(h.heroId, []);
      allyMainMap.get(h.heroId).push(rep.player.name);
    }
  }

  const byHero = new Map();

  for (const rep of enemyReports) {
    if (!rep?.ok || !rep.player) continue;
    const player = rep.player;
    const totalTopMatches = (player.topHeroes || []).reduce((acc, h) => acc + (h.matches || 0), 0);

    for (const entry of player.topHeroes || []) {
      if (!entry.heroId || !HERO_BY_ID[entry.heroId]) continue;
      const share = totalTopMatches > 0 ? entry.matches / totalTopMatches : 0;
      const isOneTrick =
        (share >= 0.42 && entry.matches >= 10) || (entry.winRate >= 58 && entry.matches >= 25);

      const recentHits = (player.recentMatches || []).filter((m) => m.heroId === entry.heroId).length;
      const entryScore =
        entry.matches * 0.8 +
        Math.max(0, entry.winRate - 45) * 1.6 +
        (isOneTrick ? 32 : 0) +
        recentHits * 8;

      if (!byHero.has(entry.heroId)) {
        byHero.set(entry.heroId, {
          heroId: entry.heroId,
          hero: HERO_BY_ID[entry.heroId],
          score: 0,
          threatenedBy: [],
          isOneTrickThreat: false,
          recentCount: 0
        });
      }

      const bucket = byHero.get(entry.heroId);
      bucket.score += entryScore;
      bucket.recentCount += recentHits;
      if (isOneTrick) bucket.isOneTrickThreat = true;
      bucket.threatenedBy.push({
        playerName: player.name,
        matches: entry.matches,
        winRate: entry.winRate,
        isOneTrick
      });
    }
  }

  return [...byHero.values()]
    .map((bucket) => {
      const allyOwners = allyMainMap.get(bucket.heroId) || [];
      const isAllyMain = allyOwners.length > 0;
      let finalScore = bucket.score;
      const reasons = [];

      if (bucket.isOneTrickThreat) {
        finalScore += 18;
        reasons.push('One-Trick Alert');
      }
      if (bucket.threatenedBy.length >= 2) {
        finalScore += 16;
        reasons.push(`${bucket.threatenedBy.length} enemies play`);
      }
      if (bucket.recentCount >= 2) {
        reasons.push(`${bucket.recentCount} recent games`);
      }
      if (isAllyMain) {
        finalScore -= 45;
        reasons.push(`Protected ally main (${allyOwners.join(', ')})`);
      }

      return {
        heroId: bucket.heroId,
        hero: bucket.hero,
        score: Math.round(finalScore),
        threatenedBy: bucket.threatenedBy.sort((a, b) => b.matches - a.matches),
        isOneTrickThreat: bucket.isOneTrickThreat,
        isAllyMain,
        alreadyBanned: bannedSet.has(bucket.heroId),
        reasons
      };
    })
    .sort((a, b) => b.score - a.score);
}
