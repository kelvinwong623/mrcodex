import { HEROES, HERO_BY_ID, ROLES, ROLE_META } from '../data/heroes.js';
import { HERO_DETAILS_VS } from '../data/heroDetailsVS.js';
import { HERO_DETAILS_DUELIST } from '../data/heroDetailsDuelist.js';
import {
  HERO_VIDEOS,
  MARVEL_RIVALS_HEROES_URL,
  RIVALSVISION_HEROES_URL
} from '../data/heroMedia.js';
import { getOfficialHeroStat } from '../data/officialMetaStats.js';
import { renderHeroPortraitHtml } from './avatar.js';

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatStatValue(val) {
  if (val === null || val === undefined || val === '') return null;
  if (typeof val === 'object') {
    if (Array.isArray(val)) return val.join(', ');
    return Object.entries(val)
      .map(([k, v]) => `${k}: ${v}`)
      .join(' • ');
  }
  return String(val);
}

function indexDetailsSource(source, map) {
  if (!source) return;
  if (Array.isArray(source)) {
    for (const item of source) {
      if (!item || typeof item !== 'object') continue;
      if (item.id) map.set(String(item.id), item);
      if (item.name) map.set(slugify(item.name), item);
    }
    return;
  }
  if (typeof source === 'object') {
    for (const [key, item] of Object.entries(source)) {
      if (!item || typeof item !== 'object') continue;
      map.set(key, item);
      map.set(slugify(key), item);
      if (item.id) map.set(String(item.id), item);
      if (item.name) map.set(slugify(item.name), item);
    }
  }
}

const DETAILS_MAP = new Map();
indexDetailsSource(HERO_DETAILS_VS, DETAILS_MAP);
indexDetailsSource(HERO_DETAILS_DUELIST, DETAILS_MAP);

function normalizeAbility(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const keybind = raw.keybind ?? raw.key ?? raw.hotkey ?? raw.input ?? raw.slot ?? 'Ability';
  const name = raw.name ?? raw.title ?? 'Ability';
  const type = raw.type ?? raw.category ?? '';
  const cooldown = formatStatValue(raw.cooldown ?? raw.cd);
  const damage = formatStatValue(raw.damage ?? raw.dmg);
  const healing = formatStatValue(raw.healing ?? raw.heal);
  const shield = formatStatValue(raw.shield ?? raw.shields ?? raw.bonusHealth ?? raw.barrier);
  const healingOrShield = formatStatValue(raw.healingOrShield ?? raw.sustain);
  const range = formatStatValue(raw.range ?? raw.radius);
  const ammo = formatStatValue(raw.ammo ?? raw.charges);
  const duration = formatStatValue(raw.duration);
  const description = raw.description ?? raw.mechanics ?? raw.details ?? raw.summary ?? '';
  const notes = raw.notes ?? raw.tip ?? '';

  return {
    name: String(name),
    keybind: String(keybind),
    type: String(type),
    cooldown,
    damage,
    healing: healing || (healingOrShield && !shield ? healingOrShield : null),
    shield: shield || null,
    range,
    ammo,
    duration,
    description: String(description),
    notes: String(notes)
  };
}

function normalizeTeamUp(raw) {
  if (!raw) return null;
  if (typeof raw === 'string') {
    return { name: raw, partners: [], description: '', role: '' };
  }
  if (typeof raw !== 'object') return null;
  const partnersRaw = raw.partners ?? raw.allies ?? raw.with ?? raw.heroes ?? [];
  const partners = Array.isArray(partnersRaw)
    ? partnersRaw.map((p) => (typeof p === 'string' ? p : p?.name || '')).filter(Boolean)
    : typeof partnersRaw === 'string'
      ? [partnersRaw]
      : [];

  return {
    name: String(raw.name ?? raw.title ?? 'Team-Up Synergy'),
    partners,
    role: String(raw.role ?? raw.type ?? ''),
    description: String(raw.description ?? raw.effect ?? raw.bonus ?? raw.mechanics ?? '')
  };
}

function getHeroDetails(hero) {
  const raw = DETAILS_MAP.get(hero.id) || DETAILS_MAP.get(slugify(hero.name)) || null;
  if (!raw) {
    return {
      hasData: false,
      baseHp: null,
      moveSpeed: null,
      difficulty: null,
      summary: '',
      teamUps: [],
      abilities: []
    };
  }

  const baseHp = formatStatValue(raw.baseHp ?? raw.hp ?? raw.health ?? raw.baseHealth);
  const moveSpeed = formatStatValue(raw.moveSpeed ?? raw.movementSpeed ?? raw.speed ?? raw.baseSpeed);
  const difficulty = formatStatValue(raw.difficulty ?? raw.stars);
  const summary = String(raw.summary ?? raw.overview ?? raw.playstyle ?? raw.description ?? '');
  const rawTeamUps = raw.teamUps ?? raw.teamups ?? raw.teamUpAbilities ?? raw.synergies ?? [];
  const teamUps = Array.isArray(rawTeamUps)
    ? rawTeamUps.map(normalizeTeamUp).filter(Boolean)
    : [];
  const rawAbilities = raw.abilities ?? raw.kit ?? raw.skills ?? [];
  const abilities = Array.isArray(rawAbilities)
    ? rawAbilities.map(normalizeAbility).filter(Boolean)
    : [];

  return {
    hasData: true,
    baseHp,
    moveSpeed,
    difficulty,
    summary,
    teamUps,
    abilities
  };
}

function getKeybindClass(keybind) {
  const k = String(keybind).toLowerCase();
  if (k.includes('q') || k.includes('ult')) return 'keybind-badge--ult';
  if (k.includes('passive')) return 'keybind-badge--passive';
  if (k.includes('lmb') || k.includes('rmb') || k.includes('primary') || k.includes('secondary')) {
    return 'keybind-badge--weapon';
  }
  return 'keybind-badge--ability';
}

let codexState = {
  search: '',
  roleFilter: 'ALL',
  favoritesOnly: false,
  selectedHeroId: HEROES[0]?.id || null,
  showVideoEmbed: false,
  drawerOpen: typeof window !== 'undefined' ? window.innerWidth >= 1100 : true,
  expandedAbilities: new Set(),
  teamUpsOpen: false
};

let pendingScrollerCenter = false;

let callbacks = {
  getProfiles: () => [],
  getSelectedProfile: () => null,
  onToggleFavorite: () => {},
  onSelectProfile: () => {}
};

let dom = null;

function getDomRefs() {
  return {
    searchInput: document.getElementById('codex-search-input'),
    roleFilterRow: document.getElementById('codex-role-filter-row'),
    favsOnlyCheckbox: document.getElementById('codex-favs-only-checkbox'),
    profileSelect: document.getElementById('codex-profile-select'),
    countBadge: document.getElementById('codex-count-badge'),
    drawerToggleBtn: document.getElementById('codex-drawer-toggle-btn'),
    heroScroller: document.getElementById('codex-hero-scroller'),
    layout: document.getElementById('codex-layout'),
    drawer: document.getElementById('codex-drawer'),
    heroGrid: document.getElementById('codex-hero-grid'),
    detailPanel: document.getElementById('codex-detail-panel')
  };
}

function selectHero(heroId, scrollScroller = false) {
  if (!HERO_BY_ID[heroId]) return;
  if (codexState.selectedHeroId !== heroId) {
    codexState.selectedHeroId = heroId;
    codexState.showVideoEmbed = false;
    codexState.expandedAbilities = new Set();
    codexState.teamUpsOpen = false;
  }
  pendingScrollerCenter = scrollScroller;
  renderHeroCodexView();
}

function renderDrawerState() {
  if (dom?.drawer) {
    dom.drawer.classList.toggle('hidden', !codexState.drawerOpen);
  }
  if (dom?.layout) {
    dom.layout.classList.toggle('codex-layout--drawer-closed', !codexState.drawerOpen);
  }
  if (dom?.drawerToggleBtn) {
    dom.drawerToggleBtn.setAttribute('aria-expanded', String(codexState.drawerOpen));
    dom.drawerToggleBtn.textContent = codexState.drawerOpen ? '◂ Hide Roster' : '☰ Show Roster';
  }
}

function getFilteredCodexHeroes() {
  const q = codexState.search.trim().toLowerCase();
  const profile = callbacks.getSelectedProfile();
  const favSet = new Set(profile?.favorites || []);

  return HEROES.filter((hero) => {
    if (codexState.roleFilter !== 'ALL') {
      if (codexState.roleFilter === 'Multi-Role') {
        if (hero.role !== 'Multi-Role') return false;
      } else if (!hero.roles.includes(codexState.roleFilter)) {
        return false;
      }
    }
    if (codexState.favoritesOnly && !favSet.has(hero.id)) {
      return false;
    }
    if (q) {
      const details = getHeroDetails(hero);
      const abilityText = details.abilities.map((a) => a.name).join(' ').toLowerCase();
      if (!hero.name.toLowerCase().includes(q) && !abilityText.includes(q)) {
        return false;
      }
    }
    return true;
  });
}

function renderRoleFilters() {
  if (!dom?.roleFilterRow) return;
  const filters = [
    { key: 'ALL', label: `All (${HEROES.length})` },
    ...ROLES.map((r) => ({
      key: r,
      label: `${r} (${HEROES.filter((h) => h.roles.includes(r)).length})`
    })),
    {
      key: 'Multi-Role',
      label: `Multi-Role (${HEROES.filter((h) => h.role === 'Multi-Role').length})`
    }
  ];

  dom.roleFilterRow.innerHTML = filters
    .map(
      (f) => `
      <button
        type="button"
        class="filter-pill ${codexState.roleFilter === f.key ? 'filter-pill--active' : ''}"
        data-codex-role="${escapeHtml(f.key)}"
      >
        ${escapeHtml(f.label)}
      </button>
    `
    )
    .join('');

  dom.roleFilterRow.querySelectorAll('[data-codex-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      codexState.roleFilter = btn.dataset.codexRole;
      renderHeroCodexView();
    });
  });
}

function renderProfileDropdown() {
  if (!dom?.profileSelect) return;
  const profiles = callbacks.getProfiles() || [];
  const selected = callbacks.getSelectedProfile();
  dom.profileSelect.innerHTML = profiles
    .map(
      (p) =>
        `<option value="${escapeHtml(p.id)}" ${selected && p.id === selected.id ? 'selected' : ''}>${escapeHtml(p.name)} (${(p.favorites || []).length}★)</option>`
    )
    .join('');
}

function renderCodexHeroScroller(filteredHeroes) {
  if (!dom?.heroScroller) return;

  if (filteredHeroes.length === 0) {
    dom.heroScroller.innerHTML = '<div class="empty-muted">No heroes match the active filters.</div>';
    return;
  }

  dom.heroScroller.innerHTML = '';
  let activePill = null;

  for (const hero of filteredHeroes) {
    const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
    const isSelected = hero.id === codexState.selectedHeroId;

    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = `codex-scroller-pill ${isSelected ? 'codex-scroller-pill--active' : ''}`;
    pill.style.setProperty('--hero-color', meta.color);
    pill.style.setProperty('--hero-bg', meta.bg);
    pill.style.setProperty('--hero-border', meta.border);
    pill.setAttribute('role', 'option');
    pill.setAttribute('aria-selected', String(isSelected));
    pill.dataset.codexScrollerHero = hero.id;

    pill.innerHTML = `
      ${renderHeroPortraitHtml(hero, meta, 'codex-scroller-avatar')}
      <span class="codex-scroller-pill__name">${escapeHtml(hero.name)}</span>
      <span class="codex-role-dot" style="background:${meta.color}" title="${escapeHtml(hero.role)}"></span>
    `;

    pill.addEventListener('click', () => selectHero(hero.id, true));

    if (isSelected) activePill = pill;
    dom.heroScroller.appendChild(pill);
  }

  if (pendingScrollerCenter && activePill) {
    pendingScrollerCenter = false;
    activePill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }
}

function renderCodexHeroGrid(filteredHeroes) {
  if (dom?.countBadge) {
    dom.countBadge.textContent = `${filteredHeroes.length} / ${HEROES.length} Heroes`;
  }
  if (!dom?.heroGrid) return;

  const profile = callbacks.getSelectedProfile();
  const favSet = new Set(profile?.favorites || []);

  if (filteredHeroes.length === 0) {
    dom.heroGrid.innerHTML = '<div class="empty-muted">No heroes match your search or role filter.</div>';
    return;
  }

  dom.heroGrid.innerHTML = '';

  for (const hero of filteredHeroes) {
    const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
    const isSelected = hero.id === codexState.selectedHeroId;
    const isFav = favSet.has(hero.id);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = [
      'codex-hero-card',
      isSelected ? 'codex-hero-card--active' : '',
      isFav ? 'codex-hero-card--fav' : ''
    ]
      .filter(Boolean)
      .join(' ');
    card.style.setProperty('--hero-color', meta.color);
    card.style.setProperty('--hero-bg', meta.bg);
    card.style.setProperty('--hero-border', meta.border);
    card.setAttribute('aria-pressed', String(isSelected));

    card.innerHTML = `
      ${renderHeroPortraitHtml(hero, meta, 'codex-hero-emblem')}
      <div class="codex-hero-card__info">
        <div class="codex-hero-card__name">${escapeHtml(hero.name)}</div>
        <div class="codex-hero-card__role" style="color:${meta.color}">${escapeHtml(hero.role)}</div>
      </div>
      <span class="codex-hero-fav-mark ${isFav ? 'codex-hero-fav-mark--on' : ''}" title="${isFav ? 'Favorited' : 'Not favorited'}">
        ${isFav ? '★' : '☆'}
      </span>
    `;

    card.addEventListener('click', () => selectHero(hero.id, true));

    dom.heroGrid.appendChild(card);
  }
}

function renderCodexDetailPanel() {
  if (!dom?.detailPanel) return;

  const hero = HERO_BY_ID[codexState.selectedHeroId] || HEROES[0];
  if (!hero) {
    dom.detailPanel.innerHTML = '<div class="empty-muted">Select a hero to inspect stats and abilities.</div>';
    return;
  }

  const details = getHeroDetails(hero);
  const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
  const profile = callbacks.getSelectedProfile();
  const isFav = Boolean(profile && (profile.favorites || []).includes(hero.id));
  const videoInfo = HERO_VIDEOS?.[hero.id] || null;
  const allExpanded =
    details.abilities.length > 0 &&
    details.abilities.every((_, idx) => codexState.expandedAbilities.has(idx));

  const officialStat = getOfficialHeroStat(hero.id, { platform: 'pc', rank: 'all' });
  const officialVital = officialStat
    ? `Win ${Number(officialStat.winRate).toFixed(1)}% · Pick ${Number(officialStat.pickRate).toFixed(1)}% · Ban ${Number(officialStat.banRate).toFixed(1)}% · Tier ${officialStat.tier}`
    : 'Pending (Post-Dec 8)';

  const vitalsParts = [
    `HP ${details.baseHp || '—'}`,
    `Speed ${details.moveSpeed || '—'}`,
    `${details.abilities.length} ${details.abilities.length === 1 ? 'Ability' : 'Abilities'}`,
    `${details.teamUps.length} ${details.teamUps.length === 1 ? 'Team-Up' : 'Team-Ups'}`,
    officialVital
  ];

  const abilitiesHtml =
    details.abilities.length > 0
      ? details.abilities
          .map((ab, idx) => {
            const isExpanded = codexState.expandedAbilities.has(idx);
            const headerBadges = [];
            if (ab.damage) {
              headerBadges.push(`<span class="ability-stat ability-stat--dmg">DMG <strong>${escapeHtml(ab.damage)}</strong></span>`);
            }
            if (ab.healing) {
              headerBadges.push(`<span class="ability-stat ability-stat--heal">HEAL <strong>${escapeHtml(ab.healing)}</strong></span>`);
            }
            if (ab.shield) {
              headerBadges.push(`<span class="ability-stat ability-stat--shield">SHIELD <strong>${escapeHtml(ab.shield)}</strong></span>`);
            }
            if (ab.cooldown) {
              headerBadges.push(`<span class="ability-stat ability-stat--cd">CD <strong>${escapeHtml(ab.cooldown)}</strong></span>`);
            }

            const extraStats = [];
            if (ab.type) {
              extraStats.push(`<span class="ability-stat">TYPE <strong>${escapeHtml(ab.type)}</strong></span>`);
            }
            if (ab.range) {
              extraStats.push(`<span class="ability-stat">RANGE <strong>${escapeHtml(ab.range)}</strong></span>`);
            }
            if (ab.ammo) {
              extraStats.push(`<span class="ability-stat">CHARGES <strong>${escapeHtml(ab.ammo)}</strong></span>`);
            }
            if (ab.duration) {
              extraStats.push(`<span class="ability-stat">DURATION <strong>${escapeHtml(ab.duration)}</strong></span>`);
            }

            return `
              <article class="ability-card ability-row ${isExpanded ? 'ability-row--open' : ''}">
                <div class="ability-row__head" data-ability-head="${idx}">
                  <div class="ability-row__title-group">
                    <span class="keybind-badge ${getKeybindClass(ab.keybind)}">${escapeHtml(ab.keybind)}</span>
                    <h4 class="ability-card__name">${escapeHtml(ab.name)}</h4>
                  </div>
                  <div class="ability-row__telemetry">
                    ${headerBadges.join('')}
                  </div>
                  <button
                    type="button"
                    class="btn btn--subtle btn--xs ability-details-btn"
                    data-ability-toggle="${idx}"
                    aria-expanded="${isExpanded}"
                  >
                    ${isExpanded ? 'Hide ▴' : 'Details ▾'}
                  </button>
                </div>
                <div class="ability-row__body ${isExpanded ? '' : 'hidden'}">
                  ${extraStats.length > 0 ? `<div class="ability-stats-row">${extraStats.join('')}</div>` : ''}
                  ${
                    ab.description
                      ? `<p class="ability-card__desc">${escapeHtml(ab.description)}</p>`
                      : '<p class="ability-card__desc ability-card__desc--muted">No detailed description available.</p>'
                  }
                  ${ab.notes ? `<div class="ability-card__note">${escapeHtml(ab.notes)}</div>` : ''}
                </div>
              </article>
            `;
          })
          .join('')
      : `
        <div class="codex-fallback-box">
          <strong>Detailed ability breakdown pending</strong>
          <p>Core roster entry for <strong>${escapeHtml(hero.name)}</strong> (${escapeHtml(hero.role)}) is loaded, but full ability numbers were not found in the hero details dataset.</p>
        </div>
      `;

  const teamUpsHtml =
    details.teamUps.length > 0
      ? `
        <details id="codex-teamups-details" class="codex-teamups-details" ${codexState.teamUpsOpen ? 'open' : ''}>
          <summary class="codex-teamups-summary">
            <span>⚡ Team-Ups (${details.teamUps.length})</span>
            <span class="codex-teamups-chevron" aria-hidden="true">▾</span>
          </summary>
          <div class="teamup-list codex-teamups-body">
            ${details.teamUps
              .map(
                (tu) => `
                <div class="teamup-card">
                  <div class="teamup-card__head">
                    <strong>${escapeHtml(tu.name)}</strong>
                    ${tu.role ? `<span class="teamup-role-pill">${escapeHtml(tu.role)}</span>` : ''}
                  </div>
                  ${
                    tu.partners.length > 0
                      ? `<div class="teamup-partners">Partners: ${tu.partners.map((p) => `<span class="partner-chip">${escapeHtml(p)}</span>`).join('')}</div>`
                      : ''
                  }
                  ${tu.description ? `<p class="teamup-card__desc">${escapeHtml(tu.description)}</p>` : ''}
                </div>
              `
              )
              .join('')}
          </div>
        </details>
      `
      : '';

  dom.detailPanel.innerHTML = `
    <div class="codex-detail-header" style="--hero-color:${meta.color}; --hero-bg:${meta.bg}; --hero-border:${meta.border}">
      <div class="codex-detail-identity">
        ${renderHeroPortraitHtml(hero, meta, 'codex-detail-emblem')}
        <div class="codex-detail-meta">
          <div class="codex-detail-title-row">
            <h2 class="codex-detail-name">${escapeHtml(hero.name)}</h2>
            <span class="role-tag" style="color:${meta.color}; border-color:${meta.border}; background:${meta.bg}">
              ${escapeHtml(hero.role)}
            </span>
            ${hero.role === 'Multi-Role' ? '<span class="multi-badge">Flex All Roles</span>' : ''}
          </div>
          <div class="codex-vitals-strip">${escapeHtml(vitalsParts.join(' · '))}</div>
          ${details.summary ? `<p class="codex-detail-summary">${escapeHtml(details.summary)}</p>` : `<p class="codex-detail-summary">${escapeHtml(meta.short)}</p>`}
        </div>
      </div>

      <div class="codex-header-actions">
        <button
          type="button"
          id="codex-fav-toggle-btn"
          class="btn btn--sm ${isFav ? 'btn--gold-outline' : 'btn--secondary'} codex-fav-btn"
          aria-pressed="${isFav}"
        >
          ${isFav ? '★ Favorited' : '☆ Favorite'}${profile ? ` (${escapeHtml(profile.name)})` : ''}
        </button>
        ${
          videoInfo?.embedUrl
            ? `<button type="button" id="codex-video-toggle-btn" class="btn btn--secondary btn--xs">
                ${codexState.showVideoEmbed ? '▾ Hide Video' : '▶ Ability Video'}
              </button>`
            : ''
        }
        <a href="${escapeHtml(RIVALSVISION_HEROES_URL || 'https://rivalsvision.com/heroes')}" target="_blank" rel="noopener noreferrer" class="btn btn--subtle btn--xs">
          RivalsVision ↗
        </a>
        <a href="${escapeHtml(MARVEL_RIVALS_HEROES_URL || 'https://www.marvelrivals.com/heroes/')}" target="_blank" rel="noopener noreferrer" class="btn btn--subtle btn--xs">
          Official ↗
        </a>
      </div>
    </div>

    ${
      codexState.showVideoEmbed && videoInfo?.embedUrl
        ? `<div class="codex-video-wrap">
            <div class="codex-video-title">${escapeHtml(videoInfo.title || `${hero.name} Official Showcase`)}</div>
            <div class="codex-video-frame">
              <iframe
                src="${escapeHtml(videoInfo.embedUrl)}"
                title="${escapeHtml(videoInfo.title || hero.name)}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
          </div>`
        : ''
    }

    ${teamUpsHtml}

    <section class="codex-section">
      <div class="codex-section__head">
        <div class="codex-section__title-group">
          <h3 class="codex-section__title">Abilities &amp; Telemetry</h3>
          <span class="codex-section__meta">${details.abilities.length} abilities</span>
        </div>
        ${
          details.abilities.length > 0
            ? `<button type="button" id="codex-toggle-all-abilities-btn" class="btn btn--subtle btn--xs">
                ${allExpanded ? 'Collapse All ▴' : 'Expand All ▾'}
              </button>`
            : ''
        }
      </div>
      <div class="abilities-list">
        ${abilitiesHtml}
      </div>
    </section>
  `;

  dom.detailPanel.querySelector('#codex-fav-toggle-btn')?.addEventListener('click', () => {
    callbacks.onToggleFavorite(hero.id);
  });

  dom.detailPanel.querySelector('#codex-video-toggle-btn')?.addEventListener('click', () => {
    codexState.showVideoEmbed = !codexState.showVideoEmbed;
    renderCodexDetailPanel();
  });

  dom.detailPanel.querySelector('#codex-teamups-details')?.addEventListener('toggle', (e) => {
    codexState.teamUpsOpen = Boolean(e.currentTarget.open);
  });

  dom.detailPanel.querySelector('#codex-toggle-all-abilities-btn')?.addEventListener('click', () => {
    if (allExpanded) {
      codexState.expandedAbilities.clear();
    } else {
      details.abilities.forEach((_, idx) => codexState.expandedAbilities.add(idx));
    }
    renderCodexDetailPanel();
  });

  dom.detailPanel.querySelectorAll('[data-ability-head]').forEach((headEl) => {
    headEl.addEventListener('click', (e) => {
      const idx = Number(headEl.dataset.abilityHead);
      if (Number.isNaN(idx)) return;
      if (e.target.closest('button') && !e.target.closest('[data-ability-toggle]')) return;
      if (codexState.expandedAbilities.has(idx)) {
        codexState.expandedAbilities.delete(idx);
      } else {
        codexState.expandedAbilities.add(idx);
      }
      renderCodexDetailPanel();
    });
  });
}

export function initHeroCodexView(options = {}) {
  callbacks = {
    ...callbacks,
    ...options
  };
  dom = getDomRefs();

  if (dom.searchInput) {
    dom.searchInput.addEventListener('input', (e) => {
      codexState.search = e.target.value;
      renderHeroCodexView();
    });
  }

  if (dom.favsOnlyCheckbox) {
    dom.favsOnlyCheckbox.addEventListener('change', (e) => {
      codexState.favoritesOnly = e.target.checked;
      renderHeroCodexView();
    });
  }

  if (dom.profileSelect) {
    dom.profileSelect.addEventListener('change', (e) => {
      callbacks.onSelectProfile(e.target.value);
    });
  }

  if (dom.drawerToggleBtn) {
    dom.drawerToggleBtn.addEventListener('click', () => {
      codexState.drawerOpen = !codexState.drawerOpen;
      renderDrawerState();
    });
  }

  renderHeroCodexView();
}

export function selectCodexHero(heroId) {
  selectHero(heroId, true);
}

export function renderHeroCodexView() {
  if (!dom) dom = getDomRefs();
  renderProfileDropdown();
  renderRoleFilters();
  renderDrawerState();
  if (dom.favsOnlyCheckbox) {
    dom.favsOnlyCheckbox.checked = codexState.favoritesOnly;
  }
  const filtered = getFilteredCodexHeroes();
  renderCodexHeroScroller(filtered);
  renderCodexHeroGrid(filtered);
  renderCodexDetailPanel();
}
