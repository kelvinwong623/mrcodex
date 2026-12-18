import { HEROES, HERO_BY_ID, ROLES, ROLE_META } from '../data/heroes.js';
import { MAP_MODES, COMPETITIVE_MAPS, MAP_BY_ID, getMapMeta } from '../data/maps.js';
import {
  OFFICIAL_META_INFO,
  OFFICIAL_RANK_TIERS,
  getOfficialHeroStat,
  getOfficialLineups,
  getOfficialRankings
} from '../data/officialMetaStats.js';
import { renderHeroPortraitHtml } from './avatar.js';
import {
  analyzeDraftBoard,
  computeRankAwareRecommendations,
  computeSmartBans,
  loadDraftPrefs,
  saveDraftPrefs
} from './draftIntelligence.js';
import {
  NORMALIZED_TEAM_UPS,
  TEAM_UPS_BY_HERO,
  escapeHtml,
  evaluateCandidate,
  getHeroSynergy,
  getTeamArchetypeCounts,
  getTeamRoleCounts,
  isTeamUpActiveForSet
} from './synergyEngine.js';

const TIER_CLASS_MAP = {
  'S+': 's-plus',
  S: 's',
  A: 'a',
  B: 'b',
  C: 'c'
};

const initialPrefs = loadDraftPrefs();
const VALID_RANK_KEYS = new Set(OFFICIAL_RANK_TIERS.map((r) => r.key));

let draftState = {
  platform: initialPrefs.platform === 'console' ? 'console' : 'pc',
  rank: VALID_RANK_KEYS.has(initialPrefs.rank) ? initialPrefs.rank : 'all',
  mapId: getMapMeta(initialPrefs.mapId) ? initialPrefs.mapId : 'all',
  favoriteHeroIds: initialPrefs.favoriteHeroIds || [],
  favPickerOpen: false,
  favSearch: '',
  favRoleFilter: 'ALL',
  metaTab: 'heroes', // 'heroes' | 'comps'
  metaRoleFilter: 'ALL', // 'ALL' | 'Vanguard' | 'Duelist' | 'Strategist'
  metaSortBy: 'winRate', // 'winRate' | 'banRate' | 'pickRate'
  bannedIds: [],
  allyIds: [],
  enemyIds: [],
  inspectedHeroId: HERO_BY_ID['deadpool'] ? 'deadpool' : HEROES[0]?.id || null,
  clickMode: 'inspect', // 'inspect' | 'ally' | 'enemy' | 'ban'
  search: '',
  roleFilter: 'ALL'
};

let callbacks = {
  getProfiles: () => [],
  onToast: null
};

let dom = null;

function getDomRefs() {
  return {
    platformPcBtn: document.getElementById('ranked-platform-pc-btn'),
    platformConsoleBtn: document.getElementById('ranked-platform-console-btn'),
    tierSelect: document.getElementById('ranked-tier-select'),
    mapSelect: document.getElementById('ranked-map-select'),
    mapBrief: document.getElementById('ranked-map-brief'),
    metaSourceLink: document.getElementById('ranked-meta-source-link'),
    toggleFavPickerBtn: document.getElementById('ranked-toggle-fav-picker-btn'),
    importProfileSelect: document.getElementById('ranked-import-profile-select'),
    clearFavsBtn: document.getElementById('ranked-clear-favs-btn'),
    favChips: document.getElementById('ranked-fav-chips'),
    favPicker: document.getElementById('ranked-fav-picker'),
    favSearchInput: document.getElementById('ranked-fav-search-input'),
    favRoleFilterRow: document.getElementById('ranked-fav-role-filter-row'),
    favPickerGrid: document.getElementById('ranked-fav-picker-grid'),
    boardSummary: document.getElementById('ranked-board-summary'),
    bansList: document.getElementById('ranked-bans-list'),
    clearBansBtn: document.getElementById('ranked-clear-bans-btn'),
    allySlots: document.getElementById('ranked-ally-slots'),
    clearAllyBtn: document.getElementById('ranked-clear-ally-btn'),
    enemySlots: document.getElementById('ranked-enemy-slots'),
    clearEnemyBtn: document.getElementById('ranked-clear-enemy-btn'),
    activeTeamUpsBar: document.getElementById('ranked-active-teamups'),
    smartBansSubtitle: document.getElementById('ranked-smart-bans-subtitle'),
    applyTopBansBtn: document.getElementById('ranked-apply-top-bans-btn'),
    smartBansList: document.getElementById('ranked-smart-bans-list'),
    matchupRadar: document.getElementById('ranked-matchup-radar'),
    modeRow: document.getElementById('ranked-click-mode-row'),
    searchInput: document.getElementById('ranked-search-input'),
    roleFilterRow: document.getElementById('ranked-role-filter-row'),
    heroPicker: document.getElementById('ranked-hero-picker'),
    inspectorPanel: document.getElementById('ranked-inspector-panel'),
    recommendationsList: document.getElementById('ranked-recommendations-list'),
    metaExplorerSubtitle: document.getElementById('ranked-meta-explorer-subtitle'),
    metaTabHeroesBtn: document.getElementById('meta-tab-heroes-btn'),
    metaTabCompsBtn: document.getElementById('meta-tab-comps-btn'),
    metaControls: document.getElementById('ranked-meta-controls'),
    metaContent: document.getElementById('ranked-meta-content')
  };
}

function getPlatformLabel(platform = draftState.platform) {
  return platform === 'console' ? 'Console' : 'PC';
}

function getRankLabel(rankKey = draftState.rank) {
  return OFFICIAL_RANK_TIERS.find((r) => r.key === rankKey)?.label || 'All Ranks';
}

function formatTierBadgeHtml(tier, extraClass = '') {
  if (!tier) {
    return `<span class="tier-badge tier-badge--pending ${extraClass}">Pending</span>`;
  }
  const cls = TIER_CLASS_MAP[tier] || 'b';
  return `<span class="tier-badge tier-badge--${cls} ${extraClass}">${escapeHtml(tier)}</span>`;
}

function matchesRoleFilter(hero, roleFilter) {
  if (!hero) return false;
  if (roleFilter === 'ALL') return true;
  if (roleFilter === 'Multi-Role') return hero.role === 'Multi-Role';
  return Array.isArray(hero.roles) && hero.roles.includes(roleFilter);
}

function persistPrefs() {
  const saved = saveDraftPrefs({
    platform: draftState.platform,
    rank: draftState.rank,
    mapId: draftState.mapId,
    favoriteHeroIds: draftState.favoriteHeroIds
  });
  draftState.platform = saved.platform;
  draftState.rank = VALID_RANK_KEYS.has(saved.rank) ? saved.rank : 'all';
  draftState.mapId = getMapMeta(saved.mapId) ? saved.mapId : 'all';
  draftState.favoriteHeroIds = saved.favoriteHeroIds;
}

function toggleFavoriteHero(heroId) {
  if (!HERO_BY_ID[heroId]) return;
  if (draftState.favoriteHeroIds.includes(heroId)) {
    draftState.favoriteHeroIds = draftState.favoriteHeroIds.filter((id) => id !== heroId);
  } else {
    draftState.favoriteHeroIds = [...draftState.favoriteHeroIds, heroId];
  }
  persistPrefs();
  renderRankedDraftView();
}

function addBan(heroId) {
  if (!HERO_BY_ID[heroId]) return;
  draftState.allyIds = draftState.allyIds.filter((id) => id !== heroId);
  draftState.enemyIds = draftState.enemyIds.filter((id) => id !== heroId);
  if (!draftState.bannedIds.includes(heroId) && draftState.bannedIds.length < 6) {
    draftState.bannedIds.push(heroId);
  }
  draftState.inspectedHeroId = heroId;
  renderRankedDraftView();
}

function removeBan(heroId) {
  draftState.bannedIds = draftState.bannedIds.filter((id) => id !== heroId);
  renderRankedDraftView();
}

function addAllyPick(heroId) {
  if (!HERO_BY_ID[heroId]) return;
  if (draftState.bannedIds.includes(heroId)) {
    draftState.bannedIds = draftState.bannedIds.filter((id) => id !== heroId);
  }
  draftState.enemyIds = draftState.enemyIds.filter((id) => id !== heroId);
  if (!draftState.allyIds.includes(heroId) && draftState.allyIds.length < 6) {
    draftState.allyIds.push(heroId);
  }
  draftState.inspectedHeroId = heroId;
  renderRankedDraftView();
}

function removeAllyPick(heroId) {
  draftState.allyIds = draftState.allyIds.filter((id) => id !== heroId);
  renderRankedDraftView();
}

function addEnemyPick(heroId) {
  if (!HERO_BY_ID[heroId]) return;
  if (draftState.bannedIds.includes(heroId)) {
    draftState.bannedIds = draftState.bannedIds.filter((id) => id !== heroId);
  }
  draftState.allyIds = draftState.allyIds.filter((id) => id !== heroId);
  if (!draftState.enemyIds.includes(heroId) && draftState.enemyIds.length < 6) {
    draftState.enemyIds.push(heroId);
  }
  draftState.inspectedHeroId = heroId;
  renderRankedDraftView();
}

function removeEnemyPick(heroId) {
  draftState.enemyIds = draftState.enemyIds.filter((id) => id !== heroId);
  renderRankedDraftView();
}

function populateTierSelect() {
  if (!dom?.tierSelect) return;
  dom.tierSelect.innerHTML = OFFICIAL_RANK_TIERS.map(
    (tier) => `<option value="${escapeHtml(tier.key)}">${escapeHtml(tier.label)}</option>`
  ).join('');
  dom.tierSelect.value = draftState.rank;
}

function populateMapSelect() {
  if (!dom?.mapSelect) return;
  const groupsHtml = MAP_MODES.map((mode) => {
    const modeMaps = COMPETITIVE_MAPS.filter((m) => m.mode === mode);
    if (modeMaps.length === 0) return '';
    return `
      <optgroup label="${escapeHtml(mode)} (${modeMaps.length})">
        ${modeMaps
          .map(
            (m) =>
              `<option value="${escapeHtml(m.id)}">${escapeHtml(m.name)} — ${escapeHtml(m.region)}</option>`
          )
          .join('')}
      </optgroup>
    `;
  }).join('');
  dom.mapSelect.innerHTML = `<option value="all">Any Map (Global Meta)</option>${groupsHtml}`;
  dom.mapSelect.value = draftState.mapId;
}

function renderMetaBar() {
  const isConsole = draftState.platform === 'console';
  if (dom.platformPcBtn) {
    dom.platformPcBtn.classList.toggle('segmented-btn--active', !isConsole);
    dom.platformPcBtn.setAttribute('aria-pressed', String(!isConsole));
  }
  if (dom.platformConsoleBtn) {
    dom.platformConsoleBtn.classList.toggle('segmented-btn--active', isConsole);
    dom.platformConsoleBtn.setAttribute('aria-pressed', String(isConsole));
  }
  if (dom.tierSelect) {
    if (dom.tierSelect.options.length === 0) populateTierSelect();
    dom.tierSelect.value = draftState.rank;
  }
  if (dom.mapSelect) {
    if (dom.mapSelect.options.length === 0) populateMapSelect();
    dom.mapSelect.value = draftState.mapId;
  }
  if (dom.metaSourceLink) {
    dom.metaSourceLink.href = OFFICIAL_META_INFO.sourceUrl;
    dom.metaSourceLink.textContent = `Official NetEase Hero Hot List • ${OFFICIAL_META_INFO.dataPeriod} ↗`;
  }
}

function renderMapBrief() {
  if (!dom?.mapBrief) return;
  const mapMeta = getMapMeta(draftState.mapId);
  if (!mapMeta) {
    dom.mapBrief.classList.add('hidden');
    dom.mapBrief.innerHTML = '';
    return;
  }

  dom.mapBrief.classList.remove('hidden');
  const bannedSet = new Set(draftState.bannedIds);
  const allySet = new Set(draftState.allyIds);

  const specialistChips = (mapMeta.strongHeroes || [])
    .map((hid) => HERO_BY_ID[hid])
    .filter(Boolean)
    .map((hero) => {
      const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
      const isAlly = allySet.has(hero.id);
      const isBanned = bannedSet.has(hero.id);
      return `
        <button
          type="button"
          class="map-specialist-chip ${isAlly ? 'map-specialist-chip--ally' : ''} ${isBanned ? 'map-specialist-chip--banned' : ''}"
          data-map-pick="${escapeHtml(hero.id)}"
          style="--hero-border:${meta.border}"
          title="Click to inspect or draft ${escapeHtml(hero.name)} (${escapeHtml(hero.role)}) on ${escapeHtml(mapMeta.name)}"
        >
          ${renderHeroPortraitHtml(hero, meta, 'teamup-partner-avatar')}
          <span>${escapeHtml(hero.name)}</span>
          ${isAlly ? '✓' : isBanned ? '🚫' : ''}
        </button>
      `;
    })
    .join('');

  dom.mapBrief.innerHTML = `
    <div class="ranked-map-brief__layout">
      <div class="ranked-map-brief__art-wrap">
        <img
          src="${escapeHtml(mapMeta.image)}"
          alt="${escapeHtml(mapMeta.name)} map preview"
          class="ranked-map-brief__art"
          onerror="this.style.display='none'"
        />
        <span class="map-mode-badge map-mode-badge--${escapeHtml(mapMeta.mode.toLowerCase())}">${escapeHtml(mapMeta.mode)}</span>
      </div>

      <div class="ranked-map-brief__body">
        <div class="ranked-map-brief__top">
          <div>
            <div class="ranked-map-brief__title-row">
              <h3 class="ranked-map-brief__title">🗺 ${escapeHtml(mapMeta.name)}</h3>
              <span class="ranked-map-brief__region">${escapeHtml(mapMeta.region)}</span>
            </div>
            <p class="ranked-map-brief__tip">${escapeHtml(mapMeta.draftTip)}</p>
          </div>
          <button type="button" id="ranked-clear-map-btn" class="btn btn--subtle btn--xs">Reset Map</button>
        </div>

        <div class="ranked-map-brief__tags">
          <span class="control-label">Favored Comps:</span>
          ${mapMeta.favoredArchetypes.map((a) => `<span class="archetype-pill archetype-pill--map">${escapeHtml(a)}</span>`).join('')}
          ${(mapMeta.disfavoredArchetypes || []).map((a) => `<span class="radar-signal radar-signal--warn">⚠ Tough for ${escapeHtml(a)}</span>`).join('')}
        </div>

        <div class="ranked-map-brief__specialists">
          <span class="control-label">Top Specialists:</span>
          <div class="ranked-map-brief__chips">${specialistChips}</div>
        </div>
      </div>
    </div>
  `;

  dom.mapBrief.querySelector('#ranked-clear-map-btn')?.addEventListener('click', () => {
    draftState.mapId = 'all';
    persistPrefs();
    renderRankedDraftView();
  });

  dom.mapBrief.querySelectorAll('[data-map-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const heroId = btn.dataset.mapPick;
      draftState.inspectedHeroId = heroId;
      if (draftState.clickMode === 'ally') addAllyPick(heroId);
      else if (draftState.clickMode === 'enemy') addEnemyPick(heroId);
      else if (draftState.clickMode === 'ban') addBan(heroId);
      else renderRankedDraftView();
    });
  });
}

function renderFavoritesBar() {
  const profiles = callbacks.getProfiles() || [];
  if (dom.importProfileSelect) {
    const prevValue = dom.importProfileSelect.value;
    dom.importProfileSelect.innerHTML = [
      '<option value="">Import from Profile...</option>',
      ...profiles.map(
        (p) =>
          `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (${(p.favorites || []).length}★)</option>`
      )
    ].join('');
    if (prevValue && profiles.some((p) => p.id === prevValue)) {
      dom.importProfileSelect.value = prevValue;
    }
  }

  if (dom.toggleFavPickerBtn) {
    dom.toggleFavPickerBtn.setAttribute('aria-expanded', String(draftState.favPickerOpen));
    dom.toggleFavPickerBtn.classList.toggle('btn--gold-outline', draftState.favPickerOpen);
    dom.toggleFavPickerBtn.classList.toggle('btn--secondary', !draftState.favPickerOpen);
    dom.toggleFavPickerBtn.textContent = draftState.favPickerOpen
      ? `Done Picking (${draftState.favoriteHeroIds.length})`
      : `Pick Favorites (${draftState.favoriteHeroIds.length})`;
  }

  if (dom.clearFavsBtn) {
    dom.clearFavsBtn.disabled = draftState.favoriteHeroIds.length === 0;
  }

  if (dom.favChips) {
    if (draftState.favoriteHeroIds.length === 0) {
      dom.favChips.innerHTML =
        '<span class="empty-muted">No comfort picks selected yet — click <strong>Pick Favorites</strong> or import a Squad Roller profile to shield your mains and personalize counter-bans.</span>';
    } else {
      dom.favChips.innerHTML = draftState.favoriteHeroIds
        .map((hid) => {
          const hero = HERO_BY_ID[hid];
          if (!hero) return '';
          const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
          const stat = getOfficialHeroStat(hero.id, { platform: draftState.platform, rank: draftState.rank });
          return `
            <div class="fav-pool-chip" style="--hero-border:${meta.border}; --hero-color:${meta.color}">
              <button type="button" class="fav-pool-chip__inspect" data-inspect-fav="${escapeHtml(hero.id)}" title="Inspect ${escapeHtml(hero.name)}">
                ${renderHeroPortraitHtml(hero, meta, 'fav-pool-chip__avatar')}
                <span class="fav-pool-chip__name">${escapeHtml(hero.name)}</span>
                ${stat ? formatTierBadgeHtml(stat.tier, 'tier-badge--xs') : ''}
              </button>
              <button
                type="button"
                class="fav-pool-chip__remove"
                data-remove-fav="${escapeHtml(hero.id)}"
                aria-label="Remove ${escapeHtml(hero.name)} from Best Picks"
                title="Remove ${escapeHtml(hero.name)}"
              >×</button>
            </div>
          `;
        })
        .join('');

      dom.favChips.querySelectorAll('[data-inspect-fav]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draftState.inspectedHeroId = btn.dataset.inspectFav;
          renderRankedDraftView();
        });
      });

      dom.favChips.querySelectorAll('[data-remove-fav]').forEach((btn) => {
        btn.addEventListener('click', () => toggleFavoriteHero(btn.dataset.removeFav));
      });
    }
  }

  if (dom.favPicker) {
    dom.favPicker.classList.toggle('hidden', !draftState.favPickerOpen);
    if (draftState.favPickerOpen) {
      renderFavPickerContents();
    }
  }
}

function renderFavPickerContents() {
  if (dom.favRoleFilterRow) {
    const roles = [
      { key: 'ALL', label: `All (${HEROES.length})` },
      ...ROLES.map((r) => ({ key: r, label: r })),
      { key: 'Multi-Role', label: 'Flex' }
    ];
    dom.favRoleFilterRow.innerHTML = roles
      .map(
        (r) => `
        <button
          type="button"
          class="filter-pill ${draftState.favRoleFilter === r.key ? 'filter-pill--active' : ''}"
          data-fav-role="${escapeHtml(r.key)}"
        >
          ${escapeHtml(r.label)}
        </button>
      `
      )
      .join('');

    dom.favRoleFilterRow.querySelectorAll('[data-fav-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draftState.favRoleFilter = btn.dataset.favRole;
        renderFavPickerContents();
      });
    });
  }

  if (!dom.favPickerGrid) return;
  const q = draftState.favSearch.trim().toLowerCase();
  const favSet = new Set(draftState.favoriteHeroIds);
  const visible = HEROES.filter((hero) => {
    if (!matchesRoleFilter(hero, draftState.favRoleFilter)) return false;
    if (q && !hero.name.toLowerCase().includes(q)) return false;
    return true;
  });

  if (visible.length === 0) {
    dom.favPickerGrid.innerHTML = '<div class="empty-muted">No heroes match your search or role filter.</div>';
    return;
  }

  dom.favPickerGrid.innerHTML = '';
  for (const hero of visible) {
    const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
    const isFav = favSet.has(hero.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `fav-picker-tile ${isFav ? 'fav-picker-tile--active' : ''}`;
    btn.style.setProperty('--hero-color', meta.color);
    btn.style.setProperty('--hero-border', meta.border);
    btn.style.setProperty('--hero-bg', meta.bg);
    btn.setAttribute('aria-pressed', String(isFav));

    btn.innerHTML = `
      ${renderHeroPortraitHtml(hero, meta, 'fav-picker-tile__avatar')}
      <span class="fav-picker-tile__name">${escapeHtml(hero.name)}</span>
      <span class="fav-picker-tile__star">${isFav ? '★' : '☆'}</span>
    `;
    btn.addEventListener('click', () => toggleFavoriteHero(hero.id));
    dom.favPickerGrid.appendChild(btn);
  }
}

function renderBoardSummary() {
  if (!dom.boardSummary) return;
  const roleCounts = getTeamRoleCounts(draftState.allyIds);
  const archCounts = getTeamArchetypeCounts(draftState.allyIds);
  const topArchs = [...archCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([name]) => name);

  const allySet = new Set(draftState.allyIds);
  const activeTUs = NORMALIZED_TEAM_UPS.filter((tu) => isTeamUpActiveForSet(tu, allySet));
  const activeMap = getMapMeta(draftState.mapId);

  dom.boardSummary.innerHTML = `
    <span class="summary-pill summary-pill--meta">${escapeHtml(getPlatformLabel())} · ${escapeHtml(getRankLabel())}</span>
    ${activeMap ? `<span class="summary-pill summary-pill--map">🗺 ${escapeHtml(activeMap.name)} (${escapeHtml(activeMap.mode)})</span>` : ''}
    <span class="summary-pill">Your Draft: <strong>${draftState.allyIds.length}/6</strong></span>
    <span class="summary-pill summary-pill--vanguard">Vanguard: <strong>${roleCounts.Vanguard}</strong></span>
    <span class="summary-pill summary-pill--duelist">Duelist: <strong>${roleCounts.Duelist}</strong></span>
    <span class="summary-pill summary-pill--strategist">Strategist: <strong>${roleCounts.Strategist}</strong></span>
    <span class="summary-pill">Active Team-Ups: <strong>${activeTUs.length}</strong></span>
    <span class="summary-pill">Bans: <strong>${draftState.bannedIds.length}/6</strong></span>
    ${topArchs.length > 0 ? `<span class="summary-pill summary-pill--gold">Comp: <strong>${escapeHtml(topArchs.join(' / '))}</strong></span>` : ''}
  `;
}

function renderBansBoard() {
  if (!dom.bansList) return;
  const slots = Array.from({ length: 6 }, (_, i) => draftState.bannedIds[i] || null);
  dom.bansList.innerHTML = slots
    .map((hid, idx) => {
      if (!hid || !HERO_BY_ID[hid]) {
        return `<div class="draft-slot draft-slot--empty draft-slot--ban-empty">Ban ${idx + 1}</div>`;
      }
      const hero = HERO_BY_ID[hid];
      const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
      return `
        <div class="draft-slot draft-slot--ban" data-inspect-hero="${escapeHtml(hero.id)}">
          ${renderHeroPortraitHtml(hero, meta, 'draft-slot__badge')}
          <span class="draft-slot__name">${escapeHtml(hero.name)}</span>
          <button type="button" class="draft-slot__remove" data-remove-ban="${escapeHtml(hero.id)}" title="Remove ban">×</button>
        </div>
      `;
    })
    .join('');

  dom.bansList.querySelectorAll('[data-inspect-hero]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-remove-ban]')) return;
      draftState.inspectedHeroId = el.dataset.inspectHero;
      renderRankedDraftView();
    });
  });

  dom.bansList.querySelectorAll('[data-remove-ban]').forEach((btn) => {
    btn.addEventListener('click', () => removeBan(btn.dataset.removeBan));
  });
}

function renderTeamSlots(container, heroIds, type) {
  if (!container) return;
  const slots = Array.from({ length: 6 }, (_, i) => heroIds[i] || null);

  container.innerHTML = slots
    .map((hid, idx) => {
      if (!hid || !HERO_BY_ID[hid]) {
        return `
          <div class="draft-slot draft-slot--empty">
            <span class="draft-slot__idx">${type === 'ally' ? `Ally ${idx + 1}` : `Enemy ${idx + 1}`}</span>
          </div>
        `;
      }
      const hero = HERO_BY_ID[hid];
      const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
      const isInspected = draftState.inspectedHeroId === hero.id;
      return `
        <div
          class="draft-slot draft-slot--filled ${type === 'enemy' ? 'draft-slot--enemy' : 'draft-slot--ally'} ${isInspected ? 'draft-slot--inspected' : ''}"
          style="--hero-color:${meta.color}; --hero-border:${meta.border}; --hero-bg:${meta.bg}"
          data-inspect-hero="${escapeHtml(hero.id)}"
        >
          ${renderHeroPortraitHtml(hero, meta, 'draft-slot__badge')}
          <div class="draft-slot__info">
            <span class="draft-slot__name">${escapeHtml(hero.name)}</span>
            <span class="draft-slot__role" style="color:${meta.color}">${escapeHtml(hero.role)}</span>
          </div>
          <button
            type="button"
            class="draft-slot__remove"
            data-remove-${type}="${escapeHtml(hero.id)}"
            title="Remove ${escapeHtml(hero.name)}"
          >×</button>
        </div>
      `;
    })
    .join('');

  container.querySelectorAll('[data-inspect-hero]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      draftState.inspectedHeroId = el.dataset.inspectHero;
      renderRankedDraftView();
    });
  });

  container.querySelectorAll(`[data-remove-${type}]`).forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute(`data-remove-${type}`);
      if (type === 'ally') removeAllyPick(id);
      else removeEnemyPick(id);
    });
  });
}

function renderActiveTeamUpsBar() {
  if (!dom.activeTeamUpsBar) return;
  const allySet = new Set(draftState.allyIds);
  const activeTUs = NORMALIZED_TEAM_UPS.filter((tu) => isTeamUpActiveForSet(tu, allySet));

  if (activeTUs.length === 0) {
    dom.activeTeamUpsBar.innerHTML =
      '<span class="empty-muted">Draft 2+ compatible allies to activate Team-Up bonuses.</span>';
    return;
  }

  dom.activeTeamUpsBar.innerHTML = activeTUs
    .map((tu) => {
      const members = tu.allHeroIds
        .filter((id) => allySet.has(id))
        .map((id) => HERO_BY_ID[id]?.name || id);
      return `
        <div class="active-tu-pill">
          <strong>⚡ ${escapeHtml(tu.name)}</strong>
          <span>(${escapeHtml(members.join(' + '))})</span>
        </div>
      `;
    })
    .join('');
}

function getSmartBanReasonClass(reason) {
  if (reason.startsWith('Counters ')) return 'reason-chip--counter';
  if (reason.startsWith('🗺') || reason.startsWith('📍')) return 'reason-chip--map';
  if (reason.includes('Team-Up') || reason.includes('Enemy Draft')) return 'reason-chip--teamup';
  if (reason.includes('Ban Rate')) return 'reason-chip--ban';
  if (reason.includes('Tier') || reason.includes('High WR')) return 'reason-chip--meta';
  if (reason === 'Protected Pick') return 'reason-chip--protected';
  return '';
}

function renderSmartBansPanel() {
  if (!dom.smartBansList) return;

  const activeMap = getMapMeta(draftState.mapId);
  const smartBans = computeSmartBans({
    favoriteHeroIds: draftState.favoriteHeroIds,
    allyIds: draftState.allyIds,
    enemyIds: draftState.enemyIds,
    bannedIds: draftState.bannedIds,
    platform: draftState.platform,
    rank: draftState.rank,
    mapId: draftState.mapId
  });

  const protectedItems = smartBans.filter((item) => item.isProtected);
  const nonProtected = smartBans.filter((item) => !item.isProtected);
  const topCandidates =
    nonProtected.length >= 6
      ? nonProtected.slice(0, 6)
      : [...nonProtected, ...protectedItems.slice(0, 6 - nonProtected.length)];

  const actionableBans = nonProtected.filter((item) => !item.alreadyBanned);
  const bansFull = draftState.bannedIds.length >= 6;

  if (dom.smartBansSubtitle) {
    const protectedCount = new Set([...draftState.favoriteHeroIds, ...draftState.allyIds]).size;
    const mapSuffix = activeMap ? ` • ${activeMap.name} weighted` : '';
    dom.smartBansSubtitle.textContent =
      protectedCount > 0
        ? `Shielding ${protectedCount} comfort/ally pick(s) • Top ${getRankLabel()} (${getPlatformLabel()})${mapSuffix} threats`
        : `Top ${getRankLabel()} (${getPlatformLabel()})${mapSuffix} meta & enemy synergy ban targets`;
  }

  if (dom.applyTopBansBtn) {
    dom.applyTopBansBtn.disabled = actionableBans.length === 0 || bansFull;
  }

  const cardsHtml = topCandidates
    .map((item) => {
      const meta = ROLE_META[item.hero.role] || ROLE_META['Multi-Role'];
      const stat = item.officialStat;
      const statsHtml = stat
        ? `<span class="smart-ban-stat">Win ${Number(stat.winRate).toFixed(1)}%</span><span class="smart-ban-stat">Pick ${Number(stat.pickRate).toFixed(1)}%</span><span class="smart-ban-stat">Ban ${Number(stat.banRate).toFixed(1)}%</span>`
        : '<span class="smart-ban-stat">Stats pending — added Dec 11</span>';
      const banDisabled = item.alreadyBanned || bansFull;
      const visibleReasons = item.reasons.filter((r) => r !== 'Protected Pick').slice(0, 3);

      return `
        <article
          class="smart-ban-card ${item.isProtected ? 'smart-ban-card--protected' : ''} ${item.alreadyBanned ? 'smart-ban-card--banned' : ''}"
          style="--hero-border:${meta.border}"
        >
          <div class="smart-ban-card__top">
            <button type="button" class="smart-ban-card__hero" data-inspect-ban="${escapeHtml(item.heroId)}">
              ${renderHeroPortraitHtml(item.hero, meta, 'chain-emblem')}
              <div class="smart-ban-card__identity">
                <div class="smart-ban-card__title">
                  <strong>${escapeHtml(item.hero.name)}</strong>
                  <span class="role-tag role-tag--xs" style="color:${meta.color}; border-color:${meta.border}; background:${meta.bg}">${escapeHtml(item.hero.role)}</span>
                  ${stat ? formatTierBadgeHtml(stat.tier, 'tier-badge--xs') : ''}
                  ${item.isProtected ? '<span class="protected-badge">🛡 PROTECTED</span>' : ''}
                </div>
                <div class="smart-ban-card__stats">${statsHtml}</div>
              </div>
            </button>

            <button
              type="button"
              class="btn ${item.alreadyBanned ? 'btn--subtle' : 'btn--danger-outline'} btn--xs smart-ban-card__btn"
              data-smart-ban="${escapeHtml(item.heroId)}"
              ${banDisabled ? 'disabled' : ''}
            >
              ${item.alreadyBanned ? '✓ Banned' : '🚫 Ban'}
            </button>
          </div>

          ${
            visibleReasons.length > 0
              ? `<div class="smart-ban-card__reasons">
                  ${visibleReasons
                    .map((r) => `<span class="reason-chip ${getSmartBanReasonClass(r)}">${escapeHtml(r)}</span>`)
                    .join('')}
                </div>`
              : ''
          }
        </article>
      `;
    })
    .join('');

  const protectedStripHtml =
    protectedItems.length > 0
      ? `
        <div class="smart-bans-protected-bar">
          <span class="protected-badge">🛡 PROTECTED</span>
          <span class="smart-bans-protected-names">
            ${protectedItems
              .slice(0, 8)
              .map((p) => escapeHtml(p.hero.name))
              .join(', ')}${protectedItems.length > 8 ? ` +${protectedItems.length - 8} more` : ''}
          </span>
        </div>
      `
      : '';

  dom.smartBansList.innerHTML = `<div class="smart-bans-grid">${cardsHtml}</div>${protectedStripHtml}`;

  dom.smartBansList.querySelectorAll('[data-inspect-ban]').forEach((btn) => {
    btn.addEventListener('click', () => {
      draftState.inspectedHeroId = btn.dataset.inspectBan;
      renderRankedDraftView();
    });
  });

  dom.smartBansList.querySelectorAll('[data-smart-ban]').forEach((btn) => {
    btn.addEventListener('click', () => addBan(btn.dataset.smartBan));
  });
}

function renderMatchupRadar() {
  const analysis = analyzeDraftBoard({
    allyIds: draftState.allyIds,
    enemyIds: draftState.enemyIds,
    bannedIds: draftState.bannedIds,
    favoriteHeroIds: draftState.favoriteHeroIds,
    platform: draftState.platform,
    rank: draftState.rank,
    mapId: draftState.mapId
  });

  if (!dom.matchupRadar) return analysis;

  const {
    roleCounts,
    compIdentity,
    enemyIdentity,
    matchingOfficialLineup,
    topOfficialLineups,
    biggestThreats,
    mapFitSummary,
    matchupVerdict
  } = analysis;

  const topMetaLineup = topOfficialLineups[0] || null;
  const lineupMatchHtml = matchingOfficialLineup
    ? `
      <div class="radar-metric-value">
        <strong>${escapeHtml(matchingOfficialLineup.comp)} Comp</strong>
        <span class="radar-tag ${matchingOfficialLineup.isExact ? 'radar-tag--good' : ''}">
          ${matchingOfficialLineup.isExact ? 'Exact Match' : 'On Pace'}
        </span>
      </div>
      <div class="radar-metric-sub">
        ${Number(matchingOfficialLineup.winRate).toFixed(1)}% Win Rate · ${Number(matchingOfficialLineup.pickRate).toFixed(1)}% Pick Rate
      </div>
    `
    : draftState.allyIds.length > 0
      ? `
        <div class="radar-metric-value">
          <strong>${roleCounts.Vanguard}-${roleCounts.Duelist}-${roleCounts.Strategist} Split</strong>
          <span class="radar-tag radar-tag--warn">Off-Meta</span>
        </div>
        <div class="radar-metric-sub">
          ${
            topMetaLineup
              ? `Top ${escapeHtml(getRankLabel())} Lineup: ${escapeHtml(topMetaLineup.comp)} (${Number(topMetaLineup.winRate).toFixed(1)}% WR)`
              : 'Custom role split'
          }
        </div>
      `
      : `
        <div class="radar-metric-value">
          <strong>${topMetaLineup ? `${escapeHtml(topMetaLineup.comp)} Meta Benchmark` : 'Open Lineup'}</strong>
        </div>
        <div class="radar-metric-sub">
          ${
            topMetaLineup
              ? `${Number(topMetaLineup.winRate).toFixed(1)}% Win Rate · ${Number(topMetaLineup.pickRate).toFixed(1)}% Pick Rate`
              : 'Draft allies to match official lineups'
          }
        </div>
      `;

  const threatsHtml =
    biggestThreats.length > 0
      ? biggestThreats
          .map((threat) => {
            const eMeta = ROLE_META[threat.enemyHero.role] || ROLE_META['Multi-Role'];
            const counterButtons =
              threat.counterPickSuggestions.length > 0
                ? threat.counterPickSuggestions
                    .map((ch) => {
                      const cMeta = ROLE_META[ch.role] || ROLE_META['Multi-Role'];
                      return `
                        <button
                          type="button"
                          class="counter-pick-chip"
                          data-counter-ally="${escapeHtml(ch.id)}"
                          style="--hero-border:${cMeta.border}; --hero-color:${cMeta.color}"
                          ${draftState.allyIds.length >= 6 ? 'disabled' : ''}
                          title="Draft ${escapeHtml(ch.name)} to counter ${escapeHtml(threat.enemyHero.name)}"
                        >
                          + Draft ${escapeHtml(ch.name)}
                        </button>
                      `;
                    })
                    .join('')
                : '<span class="empty-muted">No unbanned counter available</span>';

            return `
              <div class="radar-threat-row">
                <div class="radar-threat-row__enemy">
                  ${renderHeroPortraitHtml(threat.enemyHero, eMeta, 'chain-emblem')}
                  <div>
                    <div class="radar-threat-row__name">
                      <strong>${escapeHtml(threat.enemyHero.name)}</strong>
                      <span class="radar-threat-targets">Counters ${escapeHtml(threat.threatens.join(', '))}</span>
                    </div>
                  </div>
                </div>
                <div class="radar-threat-row__counters">${counterButtons}</div>
              </div>
            `;
          })
          .join('')
      : `<div class="empty-muted">${
          draftState.enemyIds.length > 0
            ? 'No direct enemy counter threats detected against your allies or Favorite Pool.'
            : 'Add Enemy Picks or set your Favorite Pool to reveal counter threats and 1-click counter-picks.'
        }</div>`;

  const verdictStatus = matchupVerdict.status || 'neutral';
  const verdictPills = [
    ...matchupVerdict.allyAdvantages.map((a) => `<span class="radar-signal radar-signal--good">✓ ${escapeHtml(a)}</span>`),
    ...matchupVerdict.warnings.map((w) => `<span class="radar-signal radar-signal--warn">⚠ ${escapeHtml(w)}</span>`)
  ].join('');

  dom.matchupRadar.innerHTML = `
    <div class="panel-header">
      <div>
        <h2 class="panel-title">📡 Draft Matchup &amp; Comp Radar</h2>
        <p class="panel-subtitle">Comp identity vs ${escapeHtml(getRankLabel())} official lineups &amp; counter threats</p>
      </div>
      <span class="verdict-badge verdict-badge--${escapeHtml(verdictStatus)}">${escapeHtml(matchupVerdict.headline)}</span>
    </div>

    <div class="radar-verdict-box radar-verdict-box--${escapeHtml(verdictStatus)}">
      <div class="radar-verdict-box__summary">${escapeHtml(matchupVerdict.summary)}</div>
      ${verdictPills ? `<div class="radar-verdict-signals">${verdictPills}</div>` : ''}
    </div>

    <div class="radar-metrics-grid">
      <div class="radar-metric-card">
        <span class="radar-metric-label">Your Team Comp Identity</span>
        <div class="radar-metric-value">
          <strong>${escapeHtml(compIdentity.label)}</strong>
          <span class="radar-tag">${roleCounts.Vanguard}V · ${roleCounts.Duelist}D · ${roleCounts.Strategist}S${roleCounts.Flex ? ` · ${roleCounts.Flex}F` : ''}</span>
        </div>
        <div class="radar-metric-sub">
          ${
            mapFitSummary
              ? `Map: <strong>${escapeHtml(mapFitSummary.mapMeta.name)}</strong> · ${escapeHtml(mapFitSummary.statusLabel)}`
              : draftState.enemyIds.length > 0
                ? `Enemy Identity: ${escapeHtml(enemyIdentity.label)}`
                : 'Enemy Identity: Waiting on Enemy Picks'
          }
        </div>
      </div>

      <div class="radar-metric-card">
        <span class="radar-metric-label">Official Lineup Match (${escapeHtml(getPlatformLabel())})</span>
        ${lineupMatchHtml}
      </div>
    </div>

    <div class="radar-threats-block">
      <div class="radar-threats-head">
        <span class="control-label">Biggest Enemy Threats &amp; 1-Click Counter Picks</span>
      </div>
      <div class="radar-threats-list">${threatsHtml}</div>
    </div>
  `;

  dom.matchupRadar.querySelectorAll('[data-counter-ally]').forEach((btn) => {
    btn.addEventListener('click', () => addAllyPick(btn.dataset.counterAlly));
  });

  return analysis;
}

function renderControlsAndPicker() {
  if (dom.modeRow) {
    const modes = [
      { key: 'inspect', label: '🔍 Inspect Synergy' },
      { key: 'ally', label: '+ Your Team' },
      { key: 'enemy', label: '+ Enemy Team' },
      { key: 'ban', label: '🚫 Ban Hero' }
    ];
    dom.modeRow.innerHTML = modes
      .map(
        (m) => `
        <button
          type="button"
          class="filter-pill ${draftState.clickMode === m.key ? 'filter-pill--active' : ''} mode-pill--${m.key}"
          data-draft-mode="${m.key}"
        >
          ${escapeHtml(m.label)}
        </button>
      `
      )
      .join('');

    dom.modeRow.querySelectorAll('[data-draft-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draftState.clickMode = btn.dataset.draftMode;
        renderControlsAndPicker();
      });
    });
  }

  if (dom.roleFilterRow) {
    const roles = [
      { key: 'ALL', label: `All (${HEROES.length})` },
      ...ROLES.map((r) => ({ key: r, label: r })),
      { key: 'Multi-Role', label: 'Flex' }
    ];
    dom.roleFilterRow.innerHTML = roles
      .map(
        (r) => `
        <button
          type="button"
          class="filter-pill ${draftState.roleFilter === r.key ? 'filter-pill--active' : ''}"
          data-draft-role="${escapeHtml(r.key)}"
        >
          ${escapeHtml(r.label)}
        </button>
      `
      )
      .join('');

    dom.roleFilterRow.querySelectorAll('[data-draft-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draftState.roleFilter = btn.dataset.draftRole;
        renderControlsAndPicker();
      });
    });
  }

  if (!dom.heroPicker) return;
  const q = draftState.search.trim().toLowerCase();
  const bannedSet = new Set(draftState.bannedIds);
  const allySet = new Set(draftState.allyIds);
  const enemySet = new Set(draftState.enemyIds);
  const favSet = new Set(draftState.favoriteHeroIds);

  const visible = HEROES.filter((hero) => {
    if (!matchesRoleFilter(hero, draftState.roleFilter)) return false;
    if (q && !hero.name.toLowerCase().includes(q)) return false;
    return true;
  });

  if (visible.length === 0) {
    dom.heroPicker.innerHTML = '<div class="empty-muted">No heroes match your filter.</div>';
    return;
  }

  dom.heroPicker.innerHTML = '';
  for (const hero of visible) {
    const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
    const isBanned = bannedSet.has(hero.id);
    const isAlly = allySet.has(hero.id);
    const isEnemy = enemySet.has(hero.id);
    const isFav = favSet.has(hero.id);
    const isInspected = draftState.inspectedHeroId === hero.id;
    const tuCount = (TEAM_UPS_BY_HERO.get(hero.id) || []).length;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = [
      'ranked-hero-tile',
      isInspected ? 'ranked-hero-tile--inspected' : '',
      isBanned ? 'ranked-hero-tile--banned' : '',
      isAlly ? 'ranked-hero-tile--ally' : '',
      isEnemy ? 'ranked-hero-tile--enemy' : '',
      isFav ? 'ranked-hero-tile--fav' : ''
    ]
      .filter(Boolean)
      .join(' ');
    btn.style.setProperty('--hero-color', meta.color);
    btn.style.setProperty('--hero-border', meta.border);
    btn.style.setProperty('--hero-bg', meta.bg);

    const statusTag = isBanned
      ? '<span class="tile-tag tile-tag--ban">BAN</span>'
      : isAlly
        ? '<span class="tile-tag tile-tag--ally">ALLY</span>'
        : isEnemy
          ? '<span class="tile-tag tile-tag--enemy">FOE</span>'
          : isFav
            ? '<span class="tile-tag tile-tag--fav">★ POOL</span>'
            : `<span class="tile-tag">${tuCount} TU</span>`;

    btn.innerHTML = `
      <div class="ranked-hero-tile__top">
        ${renderHeroPortraitHtml(hero, meta, 'ranked-hero-tile__avatar')}
        ${statusTag}
      </div>
      <div class="ranked-hero-tile__name">${escapeHtml(hero.name)}</div>
    `;

    btn.addEventListener('click', () => {
      draftState.inspectedHeroId = hero.id;
      if (draftState.clickMode === 'ally') {
        if (isAlly) removeAllyPick(hero.id);
        else addAllyPick(hero.id);
      } else if (draftState.clickMode === 'enemy') {
        if (isEnemy) removeEnemyPick(hero.id);
        else addEnemyPick(hero.id);
      } else if (draftState.clickMode === 'ban') {
        if (isBanned) removeBan(hero.id);
        else addBan(hero.id);
      } else {
        renderRankedDraftView();
      }
    });

    dom.heroPicker.appendChild(btn);
  }
}

function renderInspector() {
  if (!dom.inspectorPanel) return;
  const hero = HERO_BY_ID[draftState.inspectedHeroId] || HEROES[0];
  if (!hero) {
    dom.inspectorPanel.innerHTML = '<div class="empty-muted">Click any hero to inspect Team-Ups and official rank stats.</div>';
    return;
  }

  const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
  const syn = getHeroSynergy(hero.id);
  const officialStat = getOfficialHeroStat(hero.id, {
    platform: draftState.platform,
    rank: draftState.rank
  });
  const heroTeamUps = TEAM_UPS_BY_HERO.get(hero.id) || [];
  const bannedSet = new Set(draftState.bannedIds);
  const allySet = new Set(draftState.allyIds);
  const enemySet = new Set(draftState.enemyIds);

  const isAlly = allySet.has(hero.id);
  const isEnemy = enemySet.has(hero.id);
  const isBanned = bannedSet.has(hero.id);
  const isFav = draftState.favoriteHeroIds.includes(hero.id);

  const chainCandidates = HEROES.filter(
    (h) => h.id !== hero.id && !bannedSet.has(h.id) && !allySet.has(h.id) && !enemySet.has(h.id)
  )
    .map((candidate) =>
      evaluateCandidate(candidate, {
        allyIds: draftState.allyIds,
        enemyIds: draftState.enemyIds,
        bannedSet,
        focusHeroId: hero.id
      })
    )
    .filter((entry) => entry.score > 0 || entry.activatedTeamUps.length > 0 || entry.bridgedTeamUps.length > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  const officialMetaHtml = officialStat
    ? `
      <div class="inspector-meta-card">
        <div class="inspector-meta-card__head">
          <span class="control-label">Official Competitive (${escapeHtml(getPlatformLabel())} · ${escapeHtml(getRankLabel())})</span>
          ${formatTierBadgeHtml(officialStat.tier)}
        </div>
        <div class="inspector-meta-stats">
          <div class="inspector-stat-box">
            <span class="inspector-stat-box__label">Win Rate</span>
            <strong class="inspector-stat-box__val ${officialStat.winRate >= 50 ? 'stat-val--good' : 'stat-val--warn'}">${Number(officialStat.winRate).toFixed(1)}%</strong>
          </div>
          <div class="inspector-stat-box">
            <span class="inspector-stat-box__label">Pick Rate</span>
            <strong class="inspector-stat-box__val">${Number(officialStat.pickRate).toFixed(1)}%</strong>
          </div>
          <div class="inspector-stat-box">
            <span class="inspector-stat-box__label">Ban Rate</span>
            <strong class="inspector-stat-box__val ${officialStat.banRate >= 10 ? 'stat-val--danger' : ''}">${Number(officialStat.banRate).toFixed(1)}%</strong>
          </div>
        </div>
        ${
          officialStat.roleBreakdown
            ? `<div class="inspector-role-breakdown">
                ${Object.entries(officialStat.roleBreakdown)
                  .map(
                    ([rName, rStat]) =>
                      `<span>${escapeHtml(rName)}: ${Number(rStat.winRate).toFixed(1)}% WR · ${Number(rStat.pickRate).toFixed(1)}% PR</span>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>
    `
    : `
      <div class="inspector-meta-card inspector-meta-card--pending">
        <div class="inspector-meta-card__head">
          <span class="control-label">Official Competitive (${escapeHtml(getPlatformLabel())} · ${escapeHtml(getRankLabel())})</span>
          ${formatTierBadgeHtml(null)}
        </div>
        <p class="empty-muted">Stats pending — added Dec 11 (after official ${escapeHtml(OFFICIAL_META_INFO.dataPeriod)} snapshot).</p>
      </div>
    `;

  const teamUpsHtml =
    heroTeamUps.length > 0
      ? heroTeamUps
          .map((tu) => {
            const isAnchor = tu.anchorIds.includes(hero.id);
            const isPartner = tu.partnerIds.includes(hero.id);
            const roleLabel = isAnchor ? 'Anchor' : isPartner ? 'Partner' : 'Participant';
            const otherIds = tu.allHeroIds.filter((id) => id !== hero.id);

            return `
              <div class="synergy-tu-card">
                <div class="synergy-tu-card__head">
                  <strong>⚡ ${escapeHtml(tu.name)}</strong>
                  <span class="tu-role-badge ${isAnchor ? 'tu-role-badge--anchor' : ''}">${escapeHtml(roleLabel)}</span>
                </div>
                ${tu.effect ? `<p class="synergy-tu-card__effect">${escapeHtml(tu.effect)}</p>` : ''}
                <div class="synergy-tu-partners">
                  ${otherIds
                    .map((pid) => {
                      const ph = HERO_BY_ID[pid];
                      if (!ph) return '';
                      const pMeta = ROLE_META[ph.role] || ROLE_META['Multi-Role'];
                      const pBanned = bannedSet.has(pid);
                      const pAlly = allySet.has(pid);
                      return `
                        <button
                          type="button"
                          class="partner-action-chip ${pBanned ? 'partner-action-chip--banned' : ''} ${pAlly ? 'partner-action-chip--ally' : ''}"
                          data-inspect-partner="${escapeHtml(pid)}"
                          style="--hero-color:${pMeta.color}"
                          title="Inspect ${escapeHtml(ph.name)}"
                        >
                          <span class="partner-dot" style="background:${pMeta.color}"></span>
                          ${escapeHtml(ph.name)}
                          ${pAlly ? '✓' : pBanned ? '🚫' : ''}
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `;
          })
          .join('')
      : '<div class="empty-muted">No active Team-Ups recorded for this hero in dataset.</div>';

  const chainHtml =
    chainCandidates.length > 0
      ? chainCandidates
          .map((item) => {
            const cMeta = ROLE_META[item.hero.role] || ROLE_META['Multi-Role'];
            return `
              <div class="chain-partner-row ${item.isChainPick ? 'chain-partner-row--highlight' : ''}">
                <div class="chain-partner-row__left">
                  ${renderHeroPortraitHtml(item.hero, cMeta, 'chain-emblem')}
                  <div>
                    <div class="chain-partner-row__name-row">
                      <button type="button" class="link-btn" data-inspect-partner="${escapeHtml(item.hero.id)}">${escapeHtml(item.hero.name)}</button>
                      <span class="role-tag role-tag--xs" style="color:${cMeta.color}; border-color:${cMeta.border}; background:${cMeta.bg}">${escapeHtml(item.hero.role)}</span>
                      ${item.isChainPick ? '<span class="chain-tag">Multi-Team-Up</span>' : ''}
                    </div>
                    <div class="chain-reasons">
                      ${item.reasons
                        .slice(0, 3)
                        .map((r) => `<span class="reason-chip reason-chip--${r.kind}">${escapeHtml(r.text)}</span>`)
                        .join('')}
                    </div>
                  </div>
                </div>
                <button type="button" class="btn btn--secondary btn--xs" data-quick-ally="${escapeHtml(item.hero.id)}">
                  + Draft
                </button>
              </div>
            `;
          })
          .join('')
      : '<div class="empty-muted">No unbanned chain synergy partners found.</div>';

  const activeMap = getMapMeta(draftState.mapId);
  const mapSpecialistHtml = activeMap
    ? (() => {
        const isSpec = activeMap.strongHeroes.includes(hero.id);
        const favored = syn.archetypes.filter((a) => activeMap.favoredArchetypes.includes(a));
        const disfavored = syn.archetypes.filter((a) => (activeMap.disfavoredArchetypes || []).includes(a));
        const label = isSpec
          ? `📍 Premier Specialist on ${activeMap.name} (${activeMap.mode})`
          : favored.length > 0
            ? `🗺 Fits ${activeMap.name} (${favored.join(' / ')})`
            : disfavored.length > 0
              ? `⚠ Challenged on ${activeMap.name} (${disfavored.join(' / ')})`
              : `🗺 Neutral fit on ${activeMap.name}`;
        return `<div class="inspector-map-fit ${isSpec ? 'inspector-map-fit--good' : disfavored.length > 0 && favored.length === 0 ? 'inspector-map-fit--warn' : ''}">${escapeHtml(label)}</div>`;
      })()
    : '';

  dom.inspectorPanel.innerHTML = `
    <div class="inspector-head">
      <div class="inspector-identity">
        ${renderHeroPortraitHtml(hero, meta, 'codex-detail-emblem')}
        <div>
          <div class="codex-detail-title-row">
            <h3 class="inspector-hero-name">${escapeHtml(hero.name)}</h3>
            <span class="role-tag" style="color:${meta.color}; border-color:${meta.border}; background:${meta.bg}">${escapeHtml(hero.role)}</span>
          </div>
          <div class="archetype-row">
            ${
              syn.archetypes.length > 0
                ? syn.archetypes.map((a) => `<span class="archetype-pill">${escapeHtml(a)}</span>`).join('')
                : '<span class="archetype-pill archetype-pill--muted">Generalist</span>'
            }
          </div>
        </div>
      </div>

      <div class="inspector-quick-actions">
        <button type="button" class="btn btn--sm ${isAlly ? 'btn--gold-outline' : 'btn--secondary'}" data-toggle-ally="${escapeHtml(hero.id)}">
          ${isAlly ? '✓ On Team' : '+ Your Team'}
        </button>
        <button type="button" class="btn btn--sm ${isEnemy ? 'btn--danger-outline' : 'btn--subtle'}" data-toggle-enemy="${escapeHtml(hero.id)}">
          ${isEnemy ? '✓ Enemy' : '+ Enemy'}
        </button>
        <button type="button" class="btn btn--sm ${isBanned ? 'btn--danger' : 'btn--subtle'}" data-toggle-ban="${escapeHtml(hero.id)}">
          ${isBanned ? 'Unban' : 'Ban'}
        </button>
        <button type="button" class="btn btn--sm ${isFav ? 'btn--gold-outline' : 'btn--subtle'}" data-toggle-fav="${escapeHtml(hero.id)}" aria-pressed="${isFav}">
          ${isFav ? '★ In My Best Picks' : '☆ Add to Best Picks'}
        </button>
      </div>
    </div>

    ${officialMetaHtml}

    ${mapSpecialistHtml}

    ${syn.summary ? `<p class="inspector-summary">${escapeHtml(syn.summary)}</p>` : ''}

    <div class="inspector-section">
      <h4 class="inspector-section__title">Team-Ups (${heroTeamUps.length})</h4>
      <div class="synergy-tu-list">${teamUpsHtml}</div>
    </div>

    <div class="inspector-section">
      <h4 class="inspector-section__title">Chain Synergy &amp; Best Follow-Up Picks</h4>
      <div class="chain-partners-list">${chainHtml}</div>
    </div>

    ${
      syn.counters.length > 0 || syn.counteredBy.length > 0
        ? `
      <div class="inspector-matchups">
        ${
          syn.counters.length > 0
            ? `<div class="matchup-box matchup-box--good">
                <span class="matchup-box__label">Strong Against</span>
                <div class="matchup-chips">
                  ${syn.counters
                    .map((id) => HERO_BY_ID[id])
                    .filter(Boolean)
                    .map((h) => `<span class="partner-chip">${escapeHtml(h.name)}</span>`)
                    .join('')}
                </div>
              </div>`
            : ''
        }
        ${
          syn.counteredBy.length > 0
            ? `<div class="matchup-box matchup-box--warn">
                <span class="matchup-box__label">Watch Out For</span>
                <div class="matchup-chips">
                  ${syn.counteredBy
                    .map((id) => HERO_BY_ID[id])
                    .filter(Boolean)
                    .map((h) => `<span class="partner-chip">${escapeHtml(h.name)}</span>`)
                    .join('')}
                </div>
              </div>`
            : ''
        }
      </div>
    `
        : ''
    }
  `;

  dom.inspectorPanel.querySelector('[data-toggle-ally]')?.addEventListener('click', () => {
    if (isAlly) removeAllyPick(hero.id);
    else addAllyPick(hero.id);
  });
  dom.inspectorPanel.querySelector('[data-toggle-enemy]')?.addEventListener('click', () => {
    if (isEnemy) removeEnemyPick(hero.id);
    else addEnemyPick(hero.id);
  });
  dom.inspectorPanel.querySelector('[data-toggle-ban]')?.addEventListener('click', () => {
    if (isBanned) removeBan(hero.id);
    else addBan(hero.id);
  });
  dom.inspectorPanel.querySelector('[data-toggle-fav]')?.addEventListener('click', () => {
    toggleFavoriteHero(hero.id);
  });
  dom.inspectorPanel.querySelectorAll('[data-inspect-partner]').forEach((btn) => {
    btn.addEventListener('click', () => {
      draftState.inspectedHeroId = btn.dataset.inspectPartner;
      renderRankedDraftView();
    });
  });
  dom.inspectorPanel.querySelectorAll('[data-quick-ally]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addAllyPick(btn.dataset.quickAlly);
    });
  });
}

function renderRecommendations() {
  if (!dom.recommendationsList) return;

  if (draftState.allyIds.length >= 6) {
    dom.recommendationsList.innerHTML =
      '<div class="empty-muted">Your 6-player team is full! Remove a pick to see next recommendations.</div>';
    return;
  }

  const candidates = computeRankAwareRecommendations({
    allyIds: draftState.allyIds,
    enemyIds: draftState.enemyIds,
    bannedIds: draftState.bannedIds,
    favoriteHeroIds: draftState.favoriteHeroIds,
    platform: draftState.platform,
    rank: draftState.rank,
    mapId: draftState.mapId
  }).slice(0, 10);

  if (candidates.length === 0) {
    dom.recommendationsList.innerHTML = '<div class="empty-muted">No eligible heroes remaining.</div>';
    return;
  }

  dom.recommendationsList.innerHTML = candidates
    .map((item, idx) => {
      const meta = ROLE_META[item.hero.role] || ROLE_META['Multi-Role'];
      const stat = item.officialStat;
      const tierCls = stat ? TIER_CLASS_MAP[stat.tier] || 'b' : 'pending';
      const metaBadge = stat
        ? `<span class="rec-meta-badge tier-badge--${tierCls}">${escapeHtml(stat.tier)} · ${Number(stat.winRate).toFixed(1)}% WR</span>`
        : '<span class="rec-meta-badge tier-badge--pending">Pending</span>';
      const favBadge = item.isFavoritePick
        ? '<span class="fav-pool-badge">★ Your Pool</span>'
        : '';
      const displayReasons = item.reasons.filter(
        (r) => r.kind !== 'meta' && r.text !== '★ Your Pool'
      );

      return `
        <button
          type="button"
          class="rec-card ${item.isChainPick ? 'rec-card--chain' : ''} ${item.isFavoritePick ? 'rec-card--fav' : ''}"
          data-pick-rec="${escapeHtml(item.hero.id)}"
          style="--hero-color:${meta.color}; --hero-border:${meta.border}; --hero-bg:${meta.bg}"
          title="Click to draft ${escapeHtml(item.hero.name)} onto Your Team"
        >
          <div class="rec-card__rank">#${idx + 1}</div>
          <div class="rec-card__body">
            <div class="rec-card__head">
              <div class="rec-card__title">
                ${renderHeroPortraitHtml(item.hero, meta, 'chain-emblem')}
                <strong>${escapeHtml(item.hero.name)}</strong>
                <span class="role-tag role-tag--xs" style="color:${meta.color}; border-color:${meta.border}; background:${meta.bg}">${escapeHtml(item.hero.role)}</span>
                ${metaBadge}
                ${favBadge}
              </div>
              <span class="rec-score-pill">Score ${item.score}</span>
            </div>
            <div class="rec-card__reasons">
              ${
                displayReasons.length > 0
                  ? displayReasons
                      .map((r) => `<span class="reason-chip reason-chip--${r.kind}">${escapeHtml(r.text)}</span>`)
                      .join('')
                  : '<span class="reason-chip">Solid flexible pick</span>'
              }
            </div>
          </div>
          <span class="rec-card__cta">+ Draft</span>
        </button>
      `;
    })
    .join('');

  dom.recommendationsList.querySelectorAll('[data-pick-rec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addAllyPick(btn.dataset.pickRec);
    });
  });
}

function renderMetaExplorer(matchingLineupComp = null) {
  const isComps = draftState.metaTab === 'comps';

  if (dom.metaTabHeroesBtn) {
    dom.metaTabHeroesBtn.classList.toggle('subtab-btn--active', !isComps);
    dom.metaTabHeroesBtn.setAttribute('aria-selected', String(!isComps));
  }
  if (dom.metaTabCompsBtn) {
    dom.metaTabCompsBtn.classList.toggle('subtab-btn--active', isComps);
    dom.metaTabCompsBtn.setAttribute('aria-selected', String(isComps));
  }
  if (dom.metaExplorerSubtitle) {
    dom.metaExplorerSubtitle.textContent = `${getPlatformLabel()} · ${getRankLabel()} · ${OFFICIAL_META_INFO.gameVersion} (${OFFICIAL_META_INFO.dataPeriod})`;
  }

  if (!dom.metaControls || !dom.metaContent) return;

  if (!isComps) {
    const roleOptions = [
      { key: 'ALL', label: 'ALL' },
      { key: 'Vanguard', label: 'Vanguard' },
      { key: 'Duelist', label: 'Duelist' },
      { key: 'Strategist', label: 'Strategist' }
    ];
    dom.metaControls.innerHTML = `
      <div class="filter-row">
        ${roleOptions
          .map(
            (r) => `
          <button
            type="button"
            class="filter-pill ${draftState.metaRoleFilter === r.key ? 'filter-pill--active' : ''}"
            data-meta-role="${escapeHtml(r.key)}"
          >
            ${escapeHtml(r.label)}
          </button>
        `
          )
          .join('')}
      </div>
      <div class="control-group">
        <label for="ranked-meta-sort-select" class="control-label">Sort By</label>
        <select id="ranked-meta-sort-select" class="select-input select-input--sm">
          <option value="winRate">Win Rate</option>
          <option value="banRate">Ban Rate</option>
          <option value="pickRate">Pick Rate</option>
        </select>
      </div>
    `;

    const sortSelect = dom.metaControls.querySelector('#ranked-meta-sort-select');
    if (sortSelect) {
      sortSelect.value = draftState.metaSortBy;
      sortSelect.addEventListener('change', (e) => {
        draftState.metaSortBy = e.target.value;
        renderMetaExplorer(matchingLineupComp);
      });
    }

    dom.metaControls.querySelectorAll('[data-meta-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draftState.metaRoleFilter = btn.dataset.metaRole;
        renderMetaExplorer(matchingLineupComp);
      });
    });

    const rankings = getOfficialRankings({
      platform: draftState.platform,
      rank: draftState.rank,
      role: draftState.metaRoleFilter,
      sortBy: draftState.metaSortBy
    });

    const missingEntries = (OFFICIAL_META_INFO.missingHeroes || [])
      .map((hid) => HERO_BY_ID[hid])
      .filter((hero) => hero && matchesRoleFilter(hero, draftState.metaRoleFilter))
      .map((hero) => ({
        heroId: hero.id,
        hero,
        name: hero.name,
        role: hero.role,
        pending: true
      }));

    const rows = [...rankings, ...missingEntries];
    const favSet = new Set(draftState.favoriteHeroIds);
    const allySet = new Set(draftState.allyIds);
    const enemySet = new Set(draftState.enemyIds);
    const bannedSet = new Set(draftState.bannedIds);
    const activeMap = getMapMeta(draftState.mapId);
    const mapStrongSet = new Set(activeMap?.strongHeroes || []);

    dom.metaContent.innerHTML = `
      <div class="meta-heroes-list">
        ${rows
          .map((row, idx) => {
            const hero = row.hero || HERO_BY_ID[row.heroId];
            if (!hero) return '';
            const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
            const isFav = favSet.has(hero.id);
            const isAlly = allySet.has(hero.id);
            const isEnemy = enemySet.has(hero.id);
            const isBanned = bannedSet.has(hero.id);

            const statsHtml = row.pending
              ? '<div class="meta-hero-row__pending">Stats pending — added Dec 11</div>'
              : `
                <div class="meta-hero-row__stats">
                  <span class="meta-stat-pill meta-stat-pill--win">Win <strong>${Number(row.winRate).toFixed(1)}%</strong></span>
                  <span class="meta-stat-pill">Pick <strong>${Number(row.pickRate).toFixed(1)}%</strong></span>
                  <span class="meta-stat-pill ${row.banRate >= 10 ? 'meta-stat-pill--ban' : ''}">Ban <strong>${Number(row.banRate).toFixed(1)}%</strong></span>
                </div>
              `;

            return `
              <div class="meta-hero-row ${row.pending ? 'meta-hero-row--pending' : ''}" style="--hero-border:${meta.border}">
                <div class="meta-hero-row__left">
                  <span class="meta-hero-row__rank">${row.pending ? '—' : `#${idx + 1}`}</span>
                  <button type="button" class="meta-hero-row__inspect" data-meta-inspect="${escapeHtml(hero.id)}">
                    ${renderHeroPortraitHtml(hero, meta, 'chain-emblem')}
                    <div class="meta-hero-row__name-wrap">
                      <span class="meta-hero-row__name">${escapeHtml(hero.name)}</span>
                      <div class="meta-hero-row__badges">
                        <span class="role-tag role-tag--xs" style="color:${meta.color}; border-color:${meta.border}; background:${meta.bg}">${escapeHtml(hero.role)}</span>
                        ${row.pending ? formatTierBadgeHtml(null, 'tier-badge--xs') : formatTierBadgeHtml(row.tier, 'tier-badge--xs')}
                        ${mapStrongSet.has(hero.id) ? '<span class="map-fit-pill">📍 Map Fit</span>' : ''}
                      </div>
                    </div>
                  </button>
                </div>

                ${statsHtml}

                <div class="meta-hero-row__actions">
                  <button
                    type="button"
                    class="btn btn--xs ${isFav ? 'btn--gold-outline' : 'btn--subtle'}"
                    data-meta-fav="${escapeHtml(hero.id)}"
                    aria-pressed="${isFav}"
                  >
                    ${isFav ? '★ Fav' : '☆ Fav'}
                  </button>
                  <button
                    type="button"
                    class="btn btn--xs ${isAlly ? 'btn--secondary' : 'btn--subtle'}"
                    data-meta-ally="${escapeHtml(hero.id)}"
                    ${isAlly || draftState.allyIds.length >= 6 ? 'disabled' : ''}
                  >
                    ${isAlly ? '✓ Ally' : '+ Ally'}
                  </button>
                  <button
                    type="button"
                    class="btn btn--xs ${isEnemy ? 'btn--danger-outline' : 'btn--subtle'}"
                    data-meta-enemy="${escapeHtml(hero.id)}"
                    ${isEnemy || draftState.enemyIds.length >= 6 ? 'disabled' : ''}
                  >
                    ${isEnemy ? '✓ Foe' : '+ Foe'}
                  </button>
                  <button
                    type="button"
                    class="btn btn--xs ${isBanned ? 'btn--danger' : 'btn--subtle'}"
                    data-meta-ban="${escapeHtml(hero.id)}"
                    ${isBanned || draftState.bannedIds.length >= 6 ? 'disabled' : ''}
                  >
                    ${isBanned ? '✓ Ban' : '🚫 Ban'}
                  </button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    dom.metaContent.querySelectorAll('[data-meta-inspect]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draftState.inspectedHeroId = btn.dataset.metaInspect;
        renderRankedDraftView();
      });
    });
    dom.metaContent.querySelectorAll('[data-meta-fav]').forEach((btn) => {
      btn.addEventListener('click', () => toggleFavoriteHero(btn.dataset.metaFav));
    });
    dom.metaContent.querySelectorAll('[data-meta-ally]').forEach((btn) => {
      btn.addEventListener('click', () => addAllyPick(btn.dataset.metaAlly));
    });
    dom.metaContent.querySelectorAll('[data-meta-enemy]').forEach((btn) => {
      btn.addEventListener('click', () => addEnemyPick(btn.dataset.metaEnemy));
    });
    dom.metaContent.querySelectorAll('[data-meta-ban]').forEach((btn) => {
      btn.addEventListener('click', () => addBan(btn.dataset.metaBan));
    });
  } else {
    const lineups = getOfficialLineups({
      platform: draftState.platform,
      rank: draftState.rank
    });

    dom.metaControls.innerHTML = `
      <span class="empty-muted">
        Official role compositions (Vanguard-Duelist-Strategist) for <strong>${escapeHtml(getPlatformLabel())} · ${escapeHtml(getRankLabel())}</strong>
      </span>
    `;

    if (lineups.length === 0) {
      dom.metaContent.innerHTML = '<div class="empty-muted">No official lineup data for this selection.</div>';
      return;
    }

    const maxPick = Math.max(...lineups.map((l) => Number(l.pickRate) || 0), 1);
    dom.metaContent.innerHTML = `
      <div class="meta-comps-grid">
        ${lineups
          .map((lineup, idx) => {
            const winRate = Number(lineup.winRate) || 0;
            const pickRate = Number(lineup.pickRate) || 0;
            const winBarWidth = Math.max(4, Math.min(100, winRate));
            const pickBarWidth = Math.max(3, Math.min(100, (pickRate / maxPick) * 100));
            const isMatched = matchingLineupComp === lineup.comp;

            return `
              <article class="meta-comp-card ${isMatched ? 'meta-comp-card--matched' : ''}">
                <div class="meta-comp-card__head">
                  <div class="meta-comp-card__title">
                    <span class="meta-comp-card__rank">#${idx + 1}</span>
                    <strong class="meta-comp-card__split">${escapeHtml(lineup.comp)}</strong>
                    ${isMatched ? '<span class="radar-tag radar-tag--good">Matches Draft</span>' : ''}
                  </div>
                  <div class="meta-comp-card__roles">
                    <span class="comp-role-dot comp-role-dot--v">${lineup.vanguard}V</span>
                    <span class="comp-role-dot comp-role-dot--d">${lineup.duelist}D</span>
                    <span class="comp-role-dot comp-role-dot--s">${lineup.strategist}S</span>
                  </div>
                </div>

                <div class="meta-comp-bars">
                  <div class="meta-bar-row">
                    <div class="meta-bar-row__label">
                      <span>Win Rate</span>
                      <strong class="${winRate >= 50 ? 'stat-val--good' : 'stat-val--warn'}">${winRate.toFixed(1)}%</strong>
                    </div>
                    <div class="meta-bar-track">
                      <div class="meta-bar-fill ${winRate >= 50 ? 'meta-bar-fill--win-high' : 'meta-bar-fill--win-low'}" style="width:${winBarWidth}%"></div>
                    </div>
                  </div>

                  <div class="meta-bar-row">
                    <div class="meta-bar-row__label">
                      <span>Pick Rate</span>
                      <strong>${pickRate.toFixed(1)}%</strong>
                    </div>
                    <div class="meta-bar-track">
                      <div class="meta-bar-fill meta-bar-fill--pick" style="width:${pickBarWidth}%"></div>
                    </div>
                  </div>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  }
}

export function initRankedDraftView(options = {}) {
  callbacks = {
    ...callbacks,
    ...options
  };
  dom = getDomRefs();

  const loaded = loadDraftPrefs();
  draftState.platform = loaded.platform === 'console' ? 'console' : 'pc';
  draftState.rank = VALID_RANK_KEYS.has(loaded.rank) ? loaded.rank : 'all';
  draftState.mapId = getMapMeta(loaded.mapId) ? loaded.mapId : 'all';
  draftState.favoriteHeroIds = loaded.favoriteHeroIds || [];

  populateTierSelect();
  populateMapSelect();

  dom.platformPcBtn?.addEventListener('click', () => {
    draftState.platform = 'pc';
    persistPrefs();
    renderRankedDraftView();
  });

  dom.platformConsoleBtn?.addEventListener('click', () => {
    draftState.platform = 'console';
    persistPrefs();
    renderRankedDraftView();
  });

  dom.tierSelect?.addEventListener('change', (e) => {
    draftState.rank = VALID_RANK_KEYS.has(e.target.value) ? e.target.value : 'all';
    persistPrefs();
    renderRankedDraftView();
  });

  dom.mapSelect?.addEventListener('change', (e) => {
    draftState.mapId = getMapMeta(e.target.value) ? e.target.value : 'all';
    persistPrefs();
    renderRankedDraftView();
  });

  dom.toggleFavPickerBtn?.addEventListener('click', () => {
    draftState.favPickerOpen = !draftState.favPickerOpen;
    renderFavoritesBar();
  });

  dom.favSearchInput?.addEventListener('input', (e) => {
    draftState.favSearch = e.target.value;
    renderFavPickerContents();
  });

  dom.importProfileSelect?.addEventListener('change', (e) => {
    const profileId = e.target.value;
    if (!profileId) return;
    const profiles = callbacks.getProfiles() || [];
    const profile = profiles.find((p) => p.id === profileId);
    if (!profile) return;

    const validFavs = [];
    const seen = new Set();
    for (const hid of profile.favorites || []) {
      if (HERO_BY_ID[hid] && !seen.has(hid)) {
        seen.add(hid);
        validFavs.push(hid);
      }
    }
    draftState.favoriteHeroIds = validFavs;
    persistPrefs();
    renderRankedDraftView();
    callbacks.onToast?.(`Imported ${validFavs.length} favorite pick(s) from "${profile.name}"`, 'success');
  });

  dom.clearFavsBtn?.addEventListener('click', () => {
    draftState.favoriteHeroIds = [];
    if (dom.importProfileSelect) dom.importProfileSelect.value = '';
    persistPrefs();
    renderRankedDraftView();
  });

  dom.applyTopBansBtn?.addEventListener('click', () => {
    const bans = computeSmartBans({
      favoriteHeroIds: draftState.favoriteHeroIds,
      allyIds: draftState.allyIds,
      enemyIds: draftState.enemyIds,
      bannedIds: draftState.bannedIds,
      platform: draftState.platform,
      rank: draftState.rank,
      mapId: draftState.mapId
    }).filter((item) => !item.isProtected && !item.alreadyBanned);

    let applied = 0;
    for (const candidate of bans.slice(0, 2)) {
      if (draftState.bannedIds.length < 6 && !draftState.bannedIds.includes(candidate.heroId)) {
        draftState.enemyIds = draftState.enemyIds.filter((id) => id !== candidate.heroId);
        draftState.bannedIds.push(candidate.heroId);
        applied += 1;
      }
    }
    if (applied > 0) {
      renderRankedDraftView();
      callbacks.onToast?.(`Applied top ${applied} Smart Counter-Ban${applied > 1 ? 's' : ''}`, 'info');
    }
  });

  dom.clearBansBtn?.addEventListener('click', () => {
    draftState.bannedIds = [];
    renderRankedDraftView();
  });

  dom.clearAllyBtn?.addEventListener('click', () => {
    draftState.allyIds = [];
    renderRankedDraftView();
  });

  dom.clearEnemyBtn?.addEventListener('click', () => {
    draftState.enemyIds = [];
    renderRankedDraftView();
  });

  dom.searchInput?.addEventListener('input', (e) => {
    draftState.search = e.target.value;
    renderControlsAndPicker();
  });

  dom.metaTabHeroesBtn?.addEventListener('click', () => {
    draftState.metaTab = 'heroes';
    renderRankedDraftView();
  });

  dom.metaTabCompsBtn?.addEventListener('click', () => {
    draftState.metaTab = 'comps';
    renderRankedDraftView();
  });

  renderRankedDraftView();
}

export function renderRankedDraftView() {
  if (!dom) dom = getDomRefs();
  renderMetaBar();
  renderMapBrief();
  renderFavoritesBar();
  renderBoardSummary();
  renderBansBoard();
  renderTeamSlots(dom.allySlots, draftState.allyIds, 'ally');
  renderTeamSlots(dom.enemySlots, draftState.enemyIds, 'enemy');
  renderActiveTeamUpsBar();
  renderSmartBansPanel();
  const analysis = renderMatchupRadar();
  renderControlsAndPicker();
  renderInspector();
  renderRecommendations();
  renderMetaExplorer(analysis?.matchingOfficialLineup?.comp || null);
}
