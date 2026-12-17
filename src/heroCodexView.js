import { HEROES, HERO_BY_ID, ROLES, ROLE_META } from '../data/heroes.js';
import { HERO_DETAILS_VS } from '../data/heroDetailsVS.js';
import { HERO_DETAILS_DUELIST } from '../data/heroDetailsDuelist.js';
import { OFFICIAL_HERO_KITS } from '../data/officialHeroKits.js';
import { getHeroTeamUps } from '../data/teamUps.js';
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

function indexDetailsSource(source, map) {
  if (!source || typeof source !== 'object') return;
  for (const [key, item] of Object.entries(source)) {
    if (!item || typeof item !== 'object') continue;
    map.set(key, item);
    map.set(slugify(key), item);
    if (item.id) map.set(String(item.id), item);
    if (item.name) map.set(slugify(item.name), item);
  }
}

const LEGACY_DETAILS_MAP = new Map();
indexDetailsSource(HERO_DETAILS_VS, LEGACY_DETAILS_MAP);
indexDetailsSource(HERO_DETAILS_DUELIST, LEGACY_DETAILS_MAP);

let codexState = {
  search: '',
  roleFilter: 'ALL',
  favoritesOnly: false,
  selectedHeroId: HEROES[0]?.id || null,
  selectedVariantIndex: 0,
  showVideoEmbed: false,
  drawerOpen: typeof window !== 'undefined' ? window.innerWidth >= 1100 : true
};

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
    prevHeroBtn: document.getElementById('codex-prev-hero-btn'),
    nextHeroBtn: document.getElementById('codex-next-hero-btn'),
    drawerToggleBtn: document.getElementById('codex-drawer-toggle-btn'),
    layout: document.getElementById('codex-layout'),
    drawer: document.getElementById('codex-drawer'),
    heroGrid: document.getElementById('codex-hero-grid'),
    detailPanel: document.getElementById('codex-detail-panel')
  };
}

function getHeroKitData(hero) {
  const official = OFFICIAL_HERO_KITS[hero.id] || OFFICIAL_HERO_KITS[slugify(hero.name)] || null;
  const legacy = LEGACY_DETAILS_MAP.get(hero.id) || LEGACY_DETAILS_MAP.get(slugify(hero.name)) || null;

  const variants = official?.variants?.length
    ? official.variants
    : [
        {
          index: 0,
          label: hero.name,
          role: hero.role,
          health: legacy?.baseHp ? String(legacy.baseHp) : '—',
          moveSpeed: legacy?.movementSpeed ? String(legacy.movementSpeed) : '—'
        }
      ];

  const variantIndex = Math.max(0, Math.min(codexState.selectedVariantIndex, variants.length - 1));
  const activeVariant = variants[variantIndex] || variants[0];

  const allSkills = official?.skills || [];
  const variantSkills = allSkills.filter((s) => Number(s.variantIndex) === variantIndex);
  const skills = variantSkills.length > 0 ? variantSkills : allSkills;

  let teamups = official?.teamups || [];
  if (teamups.length === 0) {
    teamups = getHeroTeamUps(hero.id).map((tu) => ({
      name: tu.name,
      key: 'Team-Up',
      icon: '',
      anchorIds: tu.anchorIds || [],
      memberIds: tu.allHeroIds || [],
      tiers: [{ tier: 'base', key: 'Team-Up', icon: '', description: tu.effect || '', stats: [] }]
    }));
  }

  return {
    variants,
    variantIndex,
    activeVariant,
    skills,
    teamups,
    overview: String(legacy?.overview || ROLE_META[hero.role]?.short || ''),
    officialUrl: official?.pageUrl || MARVEL_RIVALS_HEROES_URL || 'https://www.marvelrivals.com/heroes/'
  };
}

function selectHero(heroId) {
  if (!HERO_BY_ID[heroId]) return;
  if (codexState.selectedHeroId !== heroId) {
    codexState.selectedHeroId = heroId;
    codexState.selectedVariantIndex = 0;
    codexState.showVideoEmbed = false;
  }
  renderHeroCodexView();
}

function stepHeroSelection(delta) {
  const filtered = getFilteredCodexHeroes();
  if (filtered.length === 0) return;
  const currentIdx = filtered.findIndex((h) => h.id === codexState.selectedHeroId);
  const nextIdx =
    currentIdx === -1 ? 0 : (currentIdx + delta + filtered.length) % filtered.length;
  selectHero(filtered[nextIdx].id);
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
      const kit = OFFICIAL_HERO_KITS[hero.id];
      const skillNames = (kit?.skills || []).map((s) => s.name).join(' ').toLowerCase();
      const teamUpNames = (kit?.teamups || []).map((t) => t.name).join(' ').toLowerCase();
      if (
        !hero.name.toLowerCase().includes(q) &&
        !skillNames.includes(q) &&
        !teamUpNames.includes(q)
      ) {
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

    card.addEventListener('click', () => selectHero(hero.id));
    dom.heroGrid.appendChild(card);
  }
}

function getKeybindClass(keybind) {
  const k = String(keybind || '').toLowerCase();
  if (k === 'q' || k.includes('ult')) return 'keybind-badge--ult';
  if (k === 'passive') return 'keybind-badge--passive';
  if (k === 'lmb' || k === 'rmb') return 'keybind-badge--weapon';
  return 'keybind-badge--ability';
}

function classifyStatTone(label) {
  const low = String(label || '').toLowerCase();
  if (/heal|regen|revival|lifesteal|recovery|bonus health/.test(low) && !/energy recovery/.test(low)) {
    return 'metric-tile--heal';
  }
  if (/shield|barrier|armor/.test(low)) {
    return 'metric-tile--shield';
  }
  if (/damage|attack|strike|detonation|critical|explosion|pierce|multiplier/.test(low) && !/falloff|reduction/.test(low)) {
    return 'metric-tile--dmg';
  }
  if (/cooldown|energy|duration|charge|reload|interval|fire rate|ammo/.test(low)) {
    return 'metric-tile--cd';
  }
  return '';
}

function formatStatDisplay(st) {
  const val = String(st?.value || '').trim();
  const unit = String(st?.unit || '').trim();
  if (!unit || val.toLowerCase().endsWith(unit.toLowerCase())) return val;
  return `${val} ${unit}`.trim();
}

function renderStatTilesHtml(stats) {
  if (!Array.isArray(stats) || stats.length === 0) return '';
  return `
    <div class="codex-stat-grid">
      ${stats
        .map((st) => {
          const tone = classifyStatTone(st.label);
          return `
            <div class="codex-metric-tile ${tone}">
              <span class="codex-metric-tile__label">${escapeHtml(st.label)}</span>
              <span class="codex-metric-tile__val">${escapeHtml(formatStatDisplay(st))}</span>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderSkillIconHtml(iconUrl, fallbackText, className = 'codex-skill-icon') {
  const cleanFallback = escapeHtml(fallbackText || '⚡');
  if (!iconUrl) {
    return `<div class="${className} ${className}--fallback">${cleanFallback}</div>`;
  }
  return `
    <div class="${className}">
      <img
        src="${escapeHtml(iconUrl)}"
        alt=""
        class="codex-skill-icon__img"
        onerror="this.style.display='none'; if (this.nextElementSibling) this.nextElementSibling.style.display='flex';"
      />
      <span class="codex-skill-icon__fallback" style="display:none">${cleanFallback}</span>
    </div>
  `;
}

function extractUniqueDescriptionLines(tiers) {
  const seen = new Set();
  const lines = [];
  for (const tr of tiers || []) {
    const raw = String(tr?.description || '').trim();
    if (!raw) continue;
    for (const part of raw.split(/\r?\n+/)) {
      const cleaned = part.trim();
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      lines.push(cleaned);
    }
  }
  return lines;
}

function formatDescLineHtml(line) {
  const idx = line.indexOf(':');
  if (idx > 0 && idx < 28) {
    const prefix = line.slice(0, idx).trim();
    const rest = line.slice(idx + 1).trim();
    const isEnhanced = /enhanced|anchor|with /i.test(prefix);
    return `
      <p class="teamup-desc-line">
        <span class="teamup-effect-tag ${isEnhanced ? 'teamup-effect-tag--enhanced' : ''}">${escapeHtml(prefix)}</span>
        <span>${escapeHtml(rest)}</span>
      </p>
    `;
  }
  return `<p class="teamup-desc-line">${escapeHtml(line)}</p>`;
}

function renderKpiGridHtml(hero, kit, officialStat) {
  const tierColorMap = {
    'S+': 'kpi-tile--gold',
    S: 'kpi-tile--vanguard',
    A: 'kpi-tile--heal',
    B: 'kpi-tile--neutral',
    C: 'kpi-tile--dmg'
  };

  const baseTiles = [
    { label: 'Base Health', value: kit.activeVariant?.health || '—', cls: 'kpi-tile--heal' },
    { label: 'Move Speed', value: kit.activeVariant?.moveSpeed || '—', cls: 'kpi-tile--vanguard' },
    { label: 'Abilities', value: String(kit.skills.length), cls: '' },
    { label: 'Team-Ups', value: String(kit.teamups.length), cls: 'kpi-tile--gold' }
  ];

  const metaTiles = officialStat
    ? [
        {
          label: 'PC Meta Tier',
          value: officialStat.tier || '—',
          cls: tierColorMap[officialStat.tier] || ''
        },
        { label: 'Win Rate', value: `${Number(officialStat.winRate).toFixed(1)}%`, cls: 'kpi-tile--heal' },
        { label: 'Pick Rate', value: `${Number(officialStat.pickRate).toFixed(1)}%`, cls: 'kpi-tile--vanguard' },
        { label: 'Ban Rate', value: `${Number(officialStat.banRate).toFixed(1)}%`, cls: 'kpi-tile--dmg' }
      ]
    : [
        {
          label: 'Official Meta (PC)',
          value: 'Pending (Post-Dec 8)',
          cls: 'kpi-tile--wide kpi-tile--muted'
        }
      ];

  const allTiles = [...baseTiles, ...metaTiles];
  return `
    <div class="codex-kpi-grid" aria-label="Hero Vital and Meta Telemetry">
      ${allTiles
        .map(
          (t) => `
          <div class="codex-kpi-tile ${t.cls}">
            <span class="codex-kpi-tile__label">${escapeHtml(t.label)}</span>
            <strong class="codex-kpi-tile__val">${escapeHtml(t.value)}</strong>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function renderTeamUpCardHtml(tu, hero) {
  const anchorSet = new Set(tu.anchorIds || []);
  const partners = (tu.memberIds || [])
    .filter((id) => id !== hero.id && Boolean(HERO_BY_ID[id]))
    .map((id) => HERO_BY_ID[id]);
  const isAnchor = anchorSet.has(hero.id);
  const descLines = extractUniqueDescriptionLines(tu.tiers);

  const baseTier = (tu.tiers || []).find((t) => t.tier === 'base') || tu.tiers?.[0] || null;
  const enhancedTier = (tu.tiers || []).find((t) => t.tier === 'enhanced') || null;
  const baseStatsKey = JSON.stringify(baseTier?.stats || []);
  const showEnhancedStats =
    enhancedTier &&
    Array.isArray(enhancedTier.stats) &&
    enhancedTier.stats.length > 0 &&
    JSON.stringify(enhancedTier.stats) !== baseStatsKey;

  const partnersHtml =
    partners.length > 0
      ? partners
          .map((partner) => {
            const pMeta = ROLE_META[partner.role] || ROLE_META['Multi-Role'];
            const pIsAnchor = anchorSet.has(partner.id);
            return `
              <button
                type="button"
                class="teamup-partner-chip"
                data-jump-hero="${escapeHtml(partner.id)}"
                style="--hero-border:${pMeta.border}"
                title="View ${escapeHtml(partner.name)}'s Hero Info"
              >
                ${renderHeroPortraitHtml(partner, pMeta, 'teamup-partner-avatar')}
                <span class="teamup-partner-chip__name">${escapeHtml(partner.name)}</span>
                ${pIsAnchor ? '<span class="teamup-partner-chip__tag">Anchor</span>' : ''}
              </button>
            `;
          })
          .join('')
      : '<span class="empty-muted">Synergy partner info unavailable</span>';

  return `
    <article class="teamup-rich-card">
      <div class="teamup-rich-card__head">
        <div class="teamup-rich-card__title-wrap">
          ${renderSkillIconHtml(tu.icon, '⚡', 'teamup-emblem-icon')}
          <div>
            <div class="teamup-rich-card__title-row">
              <h4 class="teamup-rich-card__title">${escapeHtml(tu.name)}</h4>
              ${tu.key ? `<span class="keybind-badge ${getKeybindClass(tu.key)}">${escapeHtml(tu.key)}</span>` : ''}
            </div>
            <div class="teamup-partners-row">
              <span class="teamup-with-label">With:</span>
              ${partnersHtml}
            </div>
          </div>
        </div>
        <span class="teamup-role-pill ${isAnchor ? 'teamup-role-pill--anchor' : ''}">
          ${isAnchor ? '⚓ Anchor' : '⚡ Partner Bonus'}
        </span>
      </div>

      ${
        descLines.length > 0
          ? `<div class="teamup-rich-card__desc">
              ${descLines.map(formatDescLineHtml).join('')}
            </div>`
          : ''
      }

      ${
        baseTier?.stats?.length
          ? `<div class="teamup-tier-stats">
              <div class="teamup-tier-stats__label">${showEnhancedStats ? 'Base Synergy Numbers' : 'Synergy Numbers'}</div>
              ${renderStatTilesHtml(baseTier.stats)}
            </div>`
          : ''
      }

      ${
        showEnhancedStats
          ? `<div class="teamup-tier-stats teamup-tier-stats--enhanced">
              <div class="teamup-tier-stats__label">Enhanced Anchor Bonus Numbers</div>
              ${renderStatTilesHtml(enhancedTier.stats)}
            </div>`
          : ''
      }
    </article>
  `;
}

function renderAbilityCardHtml(hero, skill) {
  const clipQuery = encodeURIComponent(`Marvel Rivals ${hero.name} ${skill.name} gameplay`);
  const clipSearchUrl = `https://www.youtube.com/results?search_query=${clipQuery}`;

  return `
    <article class="ability-panel-card">
      <div class="ability-panel-card__head">
        ${renderSkillIconHtml(skill.icon, skill.key, 'codex-skill-icon')}
        <div class="ability-panel-card__title-col">
          <div class="ability-panel-card__title-row">
            <span class="keybind-badge ${getKeybindClass(skill.key)}">${escapeHtml(skill.key)}</span>
            <h4 class="ability-card__name">${escapeHtml(skill.name)}</h4>
          </div>
          ${
            skill.description
              ? `<p class="ability-panel-card__desc">${escapeHtml(skill.description)}</p>`
              : ''
          }
        </div>
        <a
          href="${clipSearchUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--subtle btn--xs ability-clip-link"
          title="Search ${escapeHtml(skill.name)} ability gameplay clips on YouTube"
        >
          ▶ Find Clip ↗
        </a>
      </div>

      ${renderStatTilesHtml(skill.stats)}
    </article>
  `;
}

function renderCodexDetailPanel() {
  if (!dom?.detailPanel) return;

  const hero = HERO_BY_ID[codexState.selectedHeroId] || HEROES[0];
  if (!hero) {
    dom.detailPanel.innerHTML = '<div class="empty-muted">Select a hero to inspect stats and abilities.</div>';
    return;
  }

  const kit = getHeroKitData(hero);
  const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
  const profile = callbacks.getSelectedProfile();
  const isFav = Boolean(profile && (profile.favorites || []).includes(hero.id));
  const videoInfo = HERO_VIDEOS?.[hero.id] || null;
  const officialStat = getOfficialHeroStat(hero.id, { platform: 'pc', rank: 'all' });

  const variantsBarHtml =
    kit.variants.length > 1
      ? `
        <div class="codex-variant-bar" role="group" aria-label="Hero Forms and Stances">
          <span class="control-label">Form / Loadout:</span>
          <div class="codex-variant-pills">
            ${kit.variants
              .map(
                (v, idx) => `
                <button
                  type="button"
                  class="filter-pill ${idx === kit.variantIndex ? 'filter-pill--active' : ''}"
                  data-codex-variant="${idx}"
                >
                  ${escapeHtml(v.label)}
                </button>
              `
              )
              .join('')}
          </div>
        </div>
      `
      : '';

  const primarySkills = kit.skills.filter((s) => s.type === 'normal');
  const abilitySkills = kit.skills.filter((s) => s.type !== 'normal');

  const teamUpsSectionHtml =
    kit.teamups.length > 0
      ? `
        <section class="codex-section codex-teamups-section" aria-label="Team-Up Synergies">
          <div class="codex-section__head">
            <div class="codex-section__title-group">
              <h3 class="codex-section__title">⚡ Team-Up Synergies</h3>
              <span class="codex-section__meta">${kit.teamups.length} active pairing${kit.teamups.length === 1 ? '' : 's'} — click any partner portrait to inspect</span>
            </div>
          </div>
          <div class="teamup-rich-grid">
            ${kit.teamups.map((tu) => renderTeamUpCardHtml(tu, hero)).join('')}
          </div>
        </section>
      `
      : '';

  const abilitiesGroupsHtml = [
    primarySkills.length > 0
      ? `<div class="ability-group">
          <h4 class="ability-group-title">Basic Attacks (${primarySkills.length})</h4>
          <div class="ability-cards-stack">
            ${primarySkills.map((s) => renderAbilityCardHtml(hero, s)).join('')}
          </div>
        </div>`
      : '',
    abilitySkills.length > 0
      ? `<div class="ability-group">
          <h4 class="ability-group-title">Abilities, Passives &amp; Ultimate (${abilitySkills.length})</h4>
          <div class="ability-cards-stack">
            ${abilitySkills.map((s) => renderAbilityCardHtml(hero, s)).join('')}
          </div>
        </div>`
      : ''
  ]
    .filter(Boolean)
    .join('');

  dom.detailPanel.innerHTML = `
    <div class="codex-detail-header" style="--hero-color:${meta.color}; --hero-bg:${meta.bg}; --hero-border:${meta.border}">
      <div class="codex-detail-identity">
        ${renderHeroPortraitHtml(hero, meta, 'codex-detail-emblem codex-detail-emblem--lg')}
        <div class="codex-detail-meta">
          <div class="codex-detail-title-row">
            <h2 class="codex-detail-name">${escapeHtml(hero.name)}</h2>
            <span class="role-tag" style="color:${meta.color}; border-color:${meta.border}; background:${meta.bg}">
              ${escapeHtml(hero.role)}
            </span>
            ${hero.role === 'Multi-Role' ? '<span class="multi-badge">Flex All Roles</span>' : ''}
          </div>
          ${kit.overview ? `<p class="codex-detail-summary">${escapeHtml(kit.overview)}</p>` : ''}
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
                ${codexState.showVideoEmbed ? '▾ Hide Showcase' : '▶ Hero Showcase'}
              </button>`
            : ''
        }
        <a href="${escapeHtml(RIVALSVISION_HEROES_URL || 'https://rivalsvision.com/heroes')}" target="_blank" rel="noopener noreferrer" class="btn btn--subtle btn--xs">
          RivalsVision ↗
        </a>
        <a href="${escapeHtml(kit.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--subtle btn--xs">
          Official Kit ↗
        </a>
      </div>
    </div>

    ${variantsBarHtml}

    ${renderKpiGridHtml(hero, kit, officialStat)}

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

    ${teamUpsSectionHtml}

    <section class="codex-section codex-abilities-section" aria-label="Abilities and Actions">
      <div class="codex-section__head">
        <div class="codex-section__title-group">
          <h3 class="codex-section__title">⚔ Abilities &amp; Numbers</h3>
          <span class="codex-section__meta">${kit.skills.length} skills · Official NetEase kit values</span>
        </div>
      </div>
      <div class="abilities-groups-wrap">
        ${abilitiesGroupsHtml || '<div class="empty-muted">No ability data available for this form.</div>'}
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

  dom.detailPanel.querySelectorAll('[data-codex-variant]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number.parseInt(btn.dataset.codexVariant, 10);
      if (!Number.isNaN(idx)) {
        codexState.selectedVariantIndex = idx;
        renderCodexDetailPanel();
      }
    });
  });

  dom.detailPanel.querySelectorAll('[data-jump-hero]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.jumpHero;
      if (HERO_BY_ID[targetId]) {
        codexState.roleFilter = 'ALL';
        codexState.favoritesOnly = false;
        if (dom.searchInput) dom.searchInput.value = '';
        codexState.search = '';
        selectHero(targetId);
      }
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

  dom.prevHeroBtn?.addEventListener('click', () => stepHeroSelection(-1));
  dom.nextHeroBtn?.addEventListener('click', () => stepHeroSelection(1));

  renderHeroCodexView();
}

export function selectCodexHero(heroId) {
  selectHero(heroId);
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
  renderCodexHeroGrid(filtered);
  renderCodexDetailPanel();
}
