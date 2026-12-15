import { HERO_BY_ID } from '../data/heroes.js';

const STORAGE_KEY = 'marvel_rivals_squad_randomizer_v1';

const PROFILE_COLORS = [
  '#38bdf8',
  '#fb7185',
  '#34d399',
  '#facc15',
  '#a78bfa',
  '#fb923c',
  '#f472b6',
  '#2dd4bf'
];

const VALID_PLAYSTYLES = new Set(['any', 'Brawl', 'Dive', 'Poke', 'Anti-Dive', 'Sustain']);
const VALID_ROLE_MODES = new Set(['off', 'min', 'fixed']);
const DEFAULT_ROLE_RULE = { mode: 'off', Vanguard: 2, Duelist: 2, Strategist: 2 };

function clampRoleCount(value, fallback = 0) {
  if (value === null || value === undefined || value === '') return fallback;
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(6, Math.floor(num)));
}

function sanitizeRoleRule(rawRule, legacyCompMode) {
  if (rawRule && typeof rawRule === 'object') {
    const mode = VALID_ROLE_MODES.has(rawRule.mode) ? rawRule.mode : 'off';
    const fallbackCount = mode === 'off' ? 2 : 0;
    return {
      mode,
      Vanguard: clampRoleCount(rawRule.Vanguard, fallbackCount),
      Duelist: clampRoleCount(rawRule.Duelist, fallbackCount),
      Strategist: clampRoleCount(rawRule.Strategist, fallbackCount)
    };
  }

  // Gracefully migrate legacy compMode saved in older localStorage/share payloads
  if (legacyCompMode === 'balanced') {
    return { mode: 'fixed', Vanguard: 2, Duelist: 2, Strategist: 2 };
  }
  if (legacyCompMode === 'min-support-tank') {
    return { mode: 'min', Vanguard: 1, Duelist: 0, Strategist: 1 };
  }
  return { ...DEFAULT_ROLE_RULE };
}

export function createDefaultState() {
  const defaultProfiles = [
    {
      id: 'p1',
      name: 'Player 1',
      color: PROFILE_COLORS[0],
      favoritesOnly: false,
      favorites: ['captain-america', 'doctor-strange', 'magneto', 'thor', 'venom']
    },
    {
      id: 'p2',
      name: 'Player 2',
      color: PROFILE_COLORS[1],
      favoritesOnly: false,
      favorites: ['spider-man', 'iron-man', 'scarlet-witch', 'star-lord', 'wolverine']
    },
    {
      id: 'p3',
      name: 'Player 3',
      color: PROFILE_COLORS[2],
      favoritesOnly: false,
      favorites: ['luna-snow', 'mantis', 'cloak-and-dagger', 'rocket-raccoon']
    },
    {
      id: 'p4',
      name: 'Player 4',
      color: PROFILE_COLORS[3],
      favoritesOnly: false,
      favorites: ['groot', 'hulk-bruce-banner', 'emma-frost', 'deadpool']
    },
    {
      id: 'p5',
      name: 'Player 5',
      color: PROFILE_COLORS[4],
      favoritesOnly: false,
      favorites: ['psylocke', 'hela', 'hawkeye', 'magik', 'winter-soldier']
    },
    {
      id: 'p6',
      name: 'Player 6',
      color: PROFILE_COLORS[5],
      favoritesOnly: false,
      favorites: ['jeff-the-land-shark', 'invisible-woman', 'adam-warlock', 'loki']
    }
  ];

  const slots = defaultProfiles.map((p, idx) => ({
    slotIndex: idx,
    enabled: true,
    locked: false,
    profileId: p.id,
    favoritesOnly: p.favoritesOnly,
    assignedHeroId: null,
    assignedRole: null
  }));

  return {
    profiles: defaultProfiles,
    slots,
    compMode: 'any',
    roleRule: { ...DEFAULT_ROLE_RULE },
    playstyle: 'any',
    allowDuplicates: false,
    selectedProfileId: 'p1',
    history: []
  };
}

export function sanitizeState(raw) {
  const fallback = createDefaultState();
  if (!raw || typeof raw !== 'object') return fallback;

  const profiles = Array.isArray(raw.profiles) && raw.profiles.length > 0
    ? raw.profiles.map((p, i) => ({
        id: String(p.id || `p_${i}_${Date.now()}`),
        name: String(p.name || `Player ${i + 1}`).slice(0, 32),
        color: typeof p.color === 'string' ? p.color : PROFILE_COLORS[i % PROFILE_COLORS.length],
        favoritesOnly: Boolean(p.favoritesOnly),
        favorites: Array.isArray(p.favorites)
          ? [...new Set(p.favorites.filter((id) => Boolean(HERO_BY_ID[id])))]
          : []
      }))
    : fallback.profiles;

  const profileIds = new Set(profiles.map((p) => p.id));

  const slots = Array.from({ length: 6 }, (_, idx) => {
    const s = Array.isArray(raw.slots) ? raw.slots[idx] : null;
    const defaultProfileId = profiles[idx]?.id || profiles[0]?.id || null;
    const profileId = s && profileIds.has(s.profileId) ? s.profileId : defaultProfileId;
    const assignedHeroId = s && HERO_BY_ID[s.assignedHeroId] ? s.assignedHeroId : null;
    const hero = assignedHeroId ? HERO_BY_ID[assignedHeroId] : null;
    const assignedRole =
      hero && s?.assignedRole && hero.roles.includes(s.assignedRole)
        ? s.assignedRole
        : hero
          ? hero.roles[0]
          : null;
    const locked = Boolean(s && s.locked && assignedHeroId);

    return {
      slotIndex: idx,
      enabled: s ? Boolean(s.enabled) : true,
      locked,
      profileId,
      favoritesOnly: s ? Boolean(s.favoritesOnly) : false,
      assignedHeroId,
      assignedRole
    };
  });

  const validCompModes = new Set(['any', 'balanced', 'min-support-tank']);
  const compMode = validCompModes.has(raw.compMode) ? raw.compMode : 'any';
  const roleRule = sanitizeRoleRule(raw.roleRule, compMode);
  const playstyle = VALID_PLAYSTYLES.has(raw.playstyle) ? raw.playstyle : 'any';
  const allowDuplicates = Boolean(raw.allowDuplicates);
  const selectedProfileId = profileIds.has(raw.selectedProfileId)
    ? raw.selectedProfileId
    : profiles[0].id;
  const history = Array.isArray(raw.history) ? raw.history.slice(0, 12) : [];

  return {
    profiles,
    slots,
    compMode,
    roleRule,
    playstyle,
    allowDuplicates,
    selectedProfileId,
    history
  };
}

export function loadState() {
  // Check URL hash for shared squad payload (#squad=...)
  try {
    if (window.location.hash && window.location.hash.startsWith('#squad=')) {
      const encoded = window.location.hash.slice('#squad='.length);
      const json = decodeURIComponent(escape(atob(encoded)));
      const parsed = JSON.parse(json);
      const clean = sanitizeState(parsed);
      saveState(clean);
      // Clean URL hash so refreshes don't keep overwriting edits
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      return { state: clean, importedFromLink: true };
    }
  } catch {
    // Ignore malformed share hash
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { state: createDefaultState(), importedFromLink: false };
    return { state: sanitizeState(JSON.parse(raw)), importedFromLink: false };
  } catch {
    return { state: createDefaultState(), importedFromLink: false };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function encodeShareUrl(state) {
  const payload = {
    profiles: state.profiles,
    slots: state.slots.map((s) => ({
      ...s,
      assignedHeroId: null,
      assignedRole: null,
      locked: false
    })),
    compMode: state.compMode,
    roleRule: sanitizeRoleRule(state.roleRule, state.compMode),
    playstyle: VALID_PLAYSTYLES.has(state.playstyle) ? state.playstyle : 'any',
    allowDuplicates: state.allowDuplicates
  };
  const json = JSON.stringify(payload);
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return `${window.location.origin}${window.location.pathname}#squad=${b64}`;
}

export { PROFILE_COLORS };
