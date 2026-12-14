import { HEROES, HERO_BY_ID, ROLES, ROLE_META } from '../data/heroes.js';
import { getEligibleHeroes, rollSquad } from './randomizer.js';
import {
  PROFILE_COLORS,
  createDefaultState,
  encodeShareUrl,
  loadState,
  sanitizeState,
  saveState
} from './store.js';
import { initHeroCodexView, renderHeroCodexView } from './heroCodexView.js';
import { initPatchNotesView, renderPatchNotesView } from './patchNotesView.js';
import { initRankedDraftView, renderRankedDraftView } from './rankedDraftView.js';
import { initTeamBuilderView, renderTeamBuilderView } from './teamBuilderView.js';
import { initEventsStoreView, renderEventsStoreView } from './eventsStoreView.js';
import { renderHeroPortraitHtml } from './avatar.js';

const { state: initialState, importedFromLink } = loadState();

let state = initialState;
let activeTab = 'squad'; // 'squad' | 'profiles' | 'codex' | 'patches' | 'ranked'
let heroSearch = '';
let heroRoleFilter = 'ALL';
let showOnlySelectedFavs = false;
let rollingAnimationSlots = new Set();
let toastTimeout = null;

// DOM Refs
const tabSquadBtn = document.getElementById('tab-squad-btn');
const tabProfilesBtn = document.getElementById('tab-profiles-btn');
const tabCodexBtn = document.getElementById('tab-codex-btn');
const tabPatchesBtn = document.getElementById('tab-patches-btn');
const tabRankedBtn = document.getElementById('tab-ranked-btn');
const tabBuilderBtn = document.getElementById('tab-builder-btn');
const tabEventsBtn = document.getElementById('tab-events-btn');
const squadView = document.getElementById('squad-view');
const profilesView = document.getElementById('profiles-view');
const codexView = document.getElementById('codex-view');
const patchesView = document.getElementById('patches-view');
const rankedView = document.getElementById('ranked-view');
const builderView = document.getElementById('builder-view');
const eventsView = document.getElementById('events-view');

const rollAllBtn = document.getElementById('roll-all-btn');
const clearLocksBtn = document.getElementById('clear-locks-btn');
const copySquadBtn = document.getElementById('copy-squad-btn');
const shareLinkBtn = document.getElementById('share-link-btn');
const compModeSelect = document.getElementById('comp-mode-select');
const allowDuplicatesCheckbox = document.getElementById('allow-duplicates-checkbox');

const squadGrid = document.getElementById('squad-grid');
const statusBanner = document.getElementById('status-banner');
const roleSummaryBar = document.getElementById('role-summary-bar');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history-btn');

// Profiles DOM Refs
const profilesListEl = document.getElementById('profiles-list');
const newProfileBtn = document.getElementById('new-profile-btn');
const exportJsonBtn = document.getElementById('export-json-btn');
const importJsonInput = document.getElementById('import-json-input');
const resetAllBtn = document.getElementById('reset-all-btn');

const profileNameInput = document.getElementById('profile-name-input');
const profileColorRow = document.getElementById('profile-color-row');
const profileFavOnlyCheckbox = document.getElementById('profile-fav-only-checkbox');
const profileFavCountBadge = document.getElementById('profile-fav-count-badge');
const deleteProfileBtn = document.getElementById('delete-profile-btn');

const heroSearchInput = document.getElementById('hero-search-input');
const roleFilterRow = document.getElementById('role-filter-row');
const onlyFavsFilterCheckbox = document.getElementById('only-favs-filter-checkbox');
const selectVisibleFavsBtn = document.getElementById('select-visible-favs-btn');
const clearAllFavsBtn = document.getElementById('clear-all-favs-btn');
const heroPickerGrid = document.getElementById('hero-picker-grid');

const toastEl = document.getElementById('toast');

function getProfilesById() {
  return Object.fromEntries(state.profiles.map((p) => [p.id, p]));
}

function getSelectedProfile() {
  return state.profiles.find((p) => p.id === state.selectedProfileId) || state.profiles[0];
}

function showToast(message, type = 'info') {
  toastEl.textContent = message;
  toastEl.className = `toast toast--visible toast--${type}`;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.className = 'toast';
  }, 3200);
}

function showBanner(message, type = 'error') {
  if (!message) {
    statusBanner.className = 'status-banner hidden';
    statusBanner.textContent = '';
    return;
  }
  statusBanner.className = `status-banner status-banner--${type}`;
  statusBanner.textContent = message;
}

function persistAndRender() {
  saveState(state);
  render();
}

function setTab(tab) {
  activeTab = tab;
  const tabs = [
    ['squad', tabSquadBtn, squadView],
    ['profiles', tabProfilesBtn, profilesView],
    ['codex', tabCodexBtn, codexView],
    ['patches', tabPatchesBtn, patchesView],
    ['ranked', tabRankedBtn, rankedView],
    ['builder', tabBuilderBtn, builderView],
    ['events', tabEventsBtn, eventsView]
  ];
  for (const [key, btn, view] of tabs) {
    const isActive = tab === key;
    if (btn) {
      btn.classList.toggle('nav-tab--active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    }
    if (view) {
      view.classList.toggle('hidden', !isActive);
    }
  }
  render();
}

function triggerRollAnimation(slotIndices) {
  rollingAnimationSlots = new Set(slotIndices);
  renderSquadGrid();
  setTimeout(() => {
    rollingAnimationSlots.clear();
    renderSquadGrid();
  }, 340);
}

function handleRollSquad(targetSlotIndex = null) {
  showBanner(null);
  const profilesById = getProfilesById();

  // If rolling a single slot, temporarily treat other enabled assigned slots as locked
  const workingSlots = state.slots.map((slot) => {
    if (targetSlotIndex === null) return slot;
    if (slot.slotIndex === targetSlotIndex) {
      return { ...slot, enabled: true, locked: false };
    }
    if (slot.enabled && slot.assignedHeroId) {
      return { ...slot, locked: true };
    }
    return slot;
  });

  const result = rollSquad({
    slots: workingSlots,
    profilesById,
    compMode: targetSlotIndex === null ? state.compMode : 'any',
    allowDuplicates: state.allowDuplicates
  });

  if (!result.ok) {
    showBanner(result.error, 'error');
    return;
  }

  const rolledIndices = [];
  for (const [idx, pick] of result.assignments.entries()) {
    state.slots[idx].assignedHeroId = pick.heroId;
    state.slots[idx].assignedRole = pick.role;
    rolledIndices.push(idx);
  }

  // Record history when rolling full squad
  if (targetSlotIndex === null) {
    const snapshot = state.slots
      .filter((s) => s.enabled && s.assignedHeroId)
      .map((s) => {
        const prof = profilesById[s.profileId];
        const hero = HERO_BY_ID[s.assignedHeroId];
        return {
          playerName: prof ? prof.name : `Player ${s.slotIndex + 1}`,
          heroName: hero ? hero.name : s.assignedHeroId,
          role: s.assignedRole
        };
      });

    state.history = [
      {
        id: Date.now(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        compMode: state.compMode,
        entries: snapshot
      },
      ...state.history
    ].slice(0, 10);
  }

  saveState(state);
  renderControls();
  renderRoleSummary();
  renderHistory();
  triggerRollAnimation(rolledIndices);
}

function updateSlotProfile(slotIndex, profileId) {
  const profilesById = getProfilesById();
  const profile = profilesById[profileId];
  state.slots[slotIndex].profileId = profileId;
  if (profile) {
    state.slots[slotIndex].favoritesOnly = Boolean(profile.favoritesOnly);
  }
  showBanner(null);
  persistAndRender();
}

function toggleSlotFavoritesOnly(slotIndex, checked) {
  state.slots[slotIndex].favoritesOnly = checked;
  // Also keep the assigned profile's favoritesOnly setting in sync when toggled on the slot
  const profilesById = getProfilesById();
  const prof = profilesById[state.slots[slotIndex].profileId];
  if (prof) {
    prof.favoritesOnly = checked;
    // Sync any other slot using the exact same profile
    for (const s of state.slots) {
      if (s.profileId === prof.id) s.favoritesOnly = checked;
    }
  }
  showBanner(null);
  persistAndRender();
}

function renderControls() {
  compModeSelect.value = state.compMode;
  allowDuplicatesCheckbox.checked = state.allowDuplicates;
}

function renderRoleSummary() {
  const counts = { Vanguard: 0, Duelist: 0, Strategist: 0 };
  let activeTotal = 0;
  let assignedTotal = 0;

  for (const slot of state.slots) {
    if (!slot.enabled) continue;
    activeTotal += 1;
    if (slot.assignedHeroId && slot.assignedRole) {
      assignedTotal += 1;
      counts[slot.assignedRole] = (counts[slot.assignedRole] || 0) + 1;
    }
  }

  roleSummaryBar.innerHTML = `
    <div class="summary-pill">Active Players: <strong>${activeTotal}/6</strong></div>
    <div class="summary-pill summary-pill--vanguard">Vanguard: <strong>${counts.Vanguard}</strong></div>
    <div class="summary-pill summary-pill--duelist">Duelist: <strong>${counts.Duelist}</strong></div>
    <div class="summary-pill summary-pill--strategist">Strategist: <strong>${counts.Strategist}</strong></div>
    ${assignedTotal === 0 ? '<div class="summary-hint">Hit <strong>Roll Squad</strong> to assign heroes to your 6-stack.</div>' : ''}
  `;
}

function renderSquadGrid() {
  const profilesById = getProfilesById();
  squadGrid.innerHTML = '';

  for (const slot of state.slots) {
    const profile = profilesById[slot.profileId] || null;
    const hero = slot.assignedHeroId ? HERO_BY_ID[slot.assignedHeroId] : null;
    const displayRole = hero ? slot.assignedRole || hero.roles[0] : null;
    const roleMeta = displayRole ? ROLE_META[displayRole] : null;
    const poolInfo = getEligibleHeroes(slot, profilesById);
    const favCount = profile ? profile.favorites.length : 0;

    const card = document.createElement('article');
    card.className = [
      'slot-card',
      !slot.enabled ? 'slot-card--disabled' : '',
      slot.locked ? 'slot-card--locked' : '',
      rollingAnimationSlots.has(slot.slotIndex) ? 'slot-card--rolling' : ''
    ]
      .filter(Boolean)
      .join(' ');

    if (roleMeta && slot.enabled) {
      card.style.setProperty('--role-accent', roleMeta.color);
      card.style.setProperty('--role-bg', roleMeta.bg);
      card.style.setProperty('--role-border', roleMeta.border);
    } else if (profile) {
      card.style.setProperty('--role-accent', profile.color);
    }

    card.innerHTML = `
      <div class="slot-card__header">
        <div class="slot-card__title-group">
          <span class="slot-badge" style="background:${profile ? profile.color : '#64748b'}">P${slot.slotIndex + 1}</span>
          <input
            type="text"
            class="slot-name-input"
            value="${escapeHtml(profile ? profile.name : `Player ${slot.slotIndex + 1}`)}"
            maxlength="32"
            aria-label="Player name for Slot ${slot.slotIndex + 1}"
            placeholder="Player name..."
          />
        </div>
        <div class="slot-card__top-actions">
          <button type="button" class="icon-btn ${slot.locked ? 'icon-btn--active' : ''}" data-action="lock" title="${slot.locked ? 'Unlock slot' : 'Lock hero for next roll'}" ${!hero ? 'disabled' : ''}>
            ${slot.locked ? '🔒' : '🔓'}
          </button>
          <button type="button" class="icon-btn" data-action="toggle-enabled" title="${slot.enabled ? 'Bench player' : 'Activate player'}">
            ${slot.enabled ? '✓ On' : 'Off'}
          </button>
        </div>
      </div>

      <div class="slot-card__profile-row">
        <label class="slot-profile-label" for="slot-profile-${slot.slotIndex}">Profile</label>
        <select id="slot-profile-${slot.slotIndex}" class="slot-profile-select" aria-label="Profile for Slot ${slot.slotIndex + 1}">
          ${state.profiles
            .map(
              (p) =>
                `<option value="${p.id}" ${p.id === slot.profileId ? 'selected' : ''}>${escapeHtml(p.name)} (${p.favorites.length}★)</option>`
            )
            .join('')}
        </select>
      </div>

      <div class="slot-card__hero-box">
        ${
          hero
            ? `
          ${renderHeroPortraitHtml(hero, roleMeta, 'hero-emblem')}
          <div class="hero-result-info">
            <div class="hero-result-name">${escapeHtml(hero.name)}</div>
            <div class="hero-result-meta">
              <span class="role-tag" style="color:${roleMeta.color}; border-color:${roleMeta.border}; background:${roleMeta.bg}">
                ${escapeHtml(displayRole)}
              </span>
              ${hero.role === 'Multi-Role' ? '<span class="multi-badge">Multi-Role</span>' : ''}
            </div>
          </div>
        `
            : `
          <div class="hero-empty">
            <span class="hero-empty__icon">?</span>
            <span class="hero-empty__text">${slot.enabled ? 'Ready to roll' : 'Benched'}</span>
          </div>
        `
        }
      </div>

      <div class="slot-card__filter-row">
        <label class="checkbox-label">
          <input type="checkbox" class="slot-fav-checkbox" ${slot.favoritesOnly ? 'checked' : ''} />
          <span>Favorites only</span>
        </label>
        <span class="pool-pill ${poolInfo.error ? 'pool-pill--warn' : ''}">
          ${
            slot.favoritesOnly
              ? favCount > 0
                ? `${favCount} favorite${favCount === 1 ? '' : 's'}`
                : '0 favs!'
              : `All ${HEROES.length} heroes`
          }
        </span>
      </div>

      <div class="slot-card__footer">
        <button type="button" class="btn btn--subtle btn--sm" data-action="edit-favs">
          Edit Favorites
        </button>
        <button type="button" class="btn btn--secondary btn--sm" data-action="reroll-one" ${!slot.enabled ? 'disabled' : ''}>
          ↻ Re-roll
        </button>
      </div>
    `;

    const nameInput = card.querySelector('.slot-name-input');
    nameInput.addEventListener('input', (e) => {
      if (!profile) return;
      profile.name = e.target.value.slice(0, 32) || `Player ${slot.slotIndex + 1}`;
      saveState(state);
      const opt = card.querySelector(`.slot-profile-select option[value="${profile.id}"]`);
      if (opt) opt.textContent = `${profile.name} (${profile.favorites.length}★)`;
      renderProfilesSidebar();
    });
    nameInput.addEventListener('blur', () => {
      persistAndRender();
    });

    card.querySelector('.slot-profile-select').addEventListener('change', (e) => {
      updateSlotProfile(slot.slotIndex, e.target.value);
    });

    card.querySelector('.slot-fav-checkbox').addEventListener('change', (e) => {
      toggleSlotFavoritesOnly(slot.slotIndex, e.target.checked);
    });

    card.querySelector('[data-action="lock"]').addEventListener('click', () => {
      slot.locked = !slot.locked;
      persistAndRender();
    });

    card.querySelector('[data-action="toggle-enabled"]').addEventListener('click', () => {
      slot.enabled = !slot.enabled;
      if (!slot.enabled) slot.locked = false;
      persistAndRender();
    });

    card.querySelector('[data-action="edit-favs"]').addEventListener('click', () => {
      if (slot.profileId) state.selectedProfileId = slot.profileId;
      saveState(state);
      setTab('profiles');
    });

    card.querySelector('[data-action="reroll-one"]').addEventListener('click', () => {
      handleRollSquad(slot.slotIndex);
    });

    squadGrid.appendChild(card);
  }
}

function renderHistory() {
  if (state.history.length === 0) {
    historyList.innerHTML = '<div class="empty-muted">No rolls yet. Your recent squads will show up here.</div>';
    return;
  }

  historyList.innerHTML = state.history
    .map(
      (item) => `
      <div class="history-item">
        <div class="history-item__head">
          <span>${escapeHtml(item.timestamp)}</span>
          <span class="history-comp">${item.compMode === 'balanced' ? '2-2-2' : item.compMode === 'min-support-tank' ? '1+ Tank/Supp' : 'Any Role'}</span>
        </div>
        <div class="history-chips">
          ${item.entries
            .map((e) => {
              const meta = ROLE_META[e.role] || ROLE_META['Multi-Role'];
              return `<span class="history-chip" style="border-color:${meta.border}">
                <strong>${escapeHtml(e.playerName)}:</strong> ${escapeHtml(e.heroName)}
              </span>`;
            })
            .join('')}
        </div>
      </div>
    `
    )
    .join('');
}

function getFilteredHeroes() {
  const q = heroSearch.trim().toLowerCase();
  const profile = getSelectedProfile();
  const favSet = new Set(profile ? profile.favorites : []);

  return HEROES.filter((hero) => {
    if (heroRoleFilter !== 'ALL') {
      if (heroRoleFilter === 'Multi-Role') {
        if (hero.role !== 'Multi-Role') return false;
      } else if (!hero.roles.includes(heroRoleFilter)) {
        return false;
      }
    }
    if (showOnlySelectedFavs && !favSet.has(hero.id)) {
      return false;
    }
    if (q && !hero.name.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });
}

function renderProfilesSidebar() {
  profilesListEl.innerHTML = '';

  for (const profile of state.profiles) {
    const isSelected = profile.id === state.selectedProfileId;
    const item = document.createElement('button');
    item.type = 'button';
    item.className = `profile-list-item ${isSelected ? 'profile-list-item--active' : ''}`;
    item.innerHTML = `
      <span class="profile-dot" style="background:${profile.color}"></span>
      <span class="profile-list-item__info">
        <span class="profile-list-item__name">${escapeHtml(profile.name)}</span>
        <span class="profile-list-item__meta">
          ${profile.favorites.length} fav${profile.favorites.length === 1 ? '' : 's'}
          • ${profile.favoritesOnly ? 'Favorites only' : 'Any hero'}
        </span>
      </span>
    `;
    item.addEventListener('click', () => {
      state.selectedProfileId = profile.id;
      persistAndRender();
    });
    profilesListEl.appendChild(item);
  }
}

function renderProfileEditor() {
  const profile = getSelectedProfile();
  if (!profile) return;

  if (document.activeElement !== profileNameInput) {
    profileNameInput.value = profile.name;
  }

  profileFavOnlyCheckbox.checked = Boolean(profile.favoritesOnly);
  profileFavCountBadge.textContent = `${profile.favorites.length} / ${HEROES.length} Favorited`;
  deleteProfileBtn.disabled = state.profiles.length <= 1;

  profileColorRow.innerHTML = PROFILE_COLORS.map(
    (c) => `
    <button
      type="button"
      class="color-swatch ${profile.color === c ? 'color-swatch--active' : ''}"
      style="background:${c}"
      data-color="${c}"
      aria-label="Pick profile color ${c}"
    ></button>
  `
  ).join('');

  profileColorRow.querySelectorAll('.color-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      profile.color = btn.dataset.color;
      persistAndRender();
    });
  });

  // Role filters
  const roleFilters = [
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

  roleFilterRow.innerHTML = roleFilters
    .map(
      (rf) => `
    <button type="button" class="filter-pill ${heroRoleFilter === rf.key ? 'filter-pill--active' : ''}" data-role="${rf.key}">
      ${rf.label}
    </button>
  `
    )
    .join('');

  roleFilterRow.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      heroRoleFilter = btn.dataset.role;
      renderProfileEditor();
    });
  });

  onlyFavsFilterCheckbox.checked = showOnlySelectedFavs;

  // Render hero grid
  const favSet = new Set(profile.favorites);
  const visibleHeroes = getFilteredHeroes();
  heroPickerGrid.innerHTML = '';

  if (visibleHeroes.length === 0) {
    heroPickerGrid.innerHTML = '<div class="empty-muted">No heroes match your current search/filter.</div>';
    return;
  }

  for (const hero of visibleHeroes) {
    const isFav = favSet.has(hero.id);
    const meta = ROLE_META[hero.role];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `hero-pick-card ${isFav ? 'hero-pick-card--fav' : ''}`;
    btn.style.setProperty('--hero-color', meta.color);
    btn.style.setProperty('--hero-bg', meta.bg);
    btn.style.setProperty('--hero-border', meta.border);
    btn.setAttribute('aria-pressed', String(isFav));

    btn.innerHTML = `
      <div class="hero-pick-card__top">
        ${renderHeroPortraitHtml(hero, meta, 'hero-pick-avatar')}
        <span class="hero-pick-star">${isFav ? '★' : '☆'}</span>
      </div>
      <div class="hero-pick-name">${escapeHtml(hero.name)}</div>
      <div class="hero-pick-role" style="color:${meta.color}">${escapeHtml(hero.role)}</div>
    `;

    btn.addEventListener('click', () => {
      const idx = profile.favorites.indexOf(hero.id);
      if (idx >= 0) {
        profile.favorites.splice(idx, 1);
      } else {
        profile.favorites.push(hero.id);
      }
      persistAndRender();
    });

    heroPickerGrid.appendChild(btn);
  }
}

function render() {
  renderControls();
  renderRoleSummary();
  renderSquadGrid();
  renderHistory();
  renderProfilesSidebar();
  renderProfileEditor();
  renderHeroCodexView();
  if (activeTab === 'patches') {
    renderPatchNotesView();
  }
  if (activeTab === 'ranked') {
    renderRankedDraftView();
  }
  if (activeTab === 'builder') {
    renderTeamBuilderView();
  }
  if (activeTab === 'events') {
    renderEventsStoreView();
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Event Listeners
tabSquadBtn.addEventListener('click', () => setTab('squad'));
tabProfilesBtn.addEventListener('click', () => setTab('profiles'));
tabCodexBtn?.addEventListener('click', () => setTab('codex'));
tabPatchesBtn?.addEventListener('click', () => setTab('patches'));
tabRankedBtn?.addEventListener('click', () => setTab('ranked'));
tabBuilderBtn?.addEventListener('click', () => setTab('builder'));
tabEventsBtn?.addEventListener('click', () => setTab('events'));

rollAllBtn.addEventListener('click', () => handleRollSquad(null));

clearLocksBtn.addEventListener('click', () => {
  for (const slot of state.slots) slot.locked = false;
  persistAndRender();
  showToast('Unlocked all squad slots');
});

compModeSelect.addEventListener('change', (e) => {
  state.compMode = e.target.value;
  showBanner(null);
  persistAndRender();
});

allowDuplicatesCheckbox.addEventListener('change', (e) => {
  state.allowDuplicates = e.target.checked;
  showBanner(null);
  persistAndRender();
});

copySquadBtn.addEventListener('click', async () => {
  const profilesById = getProfilesById();
  const lines = state.slots
    .filter((s) => s.enabled && s.assignedHeroId)
    .map((s) => {
      const prof = profilesById[s.profileId];
      const hero = HERO_BY_ID[s.assignedHeroId];
      return `• **${prof ? prof.name : `Player ${s.slotIndex + 1}`}**: ${hero.name} (${s.assignedRole})`;
    });

  if (lines.length === 0) {
    showToast('Roll a squad first before copying!', 'warn');
    return;
  }

  const text = `**MR Codex Squad Roll**\n${lines.join('\n')}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied squad to clipboard for Discord!', 'success');
  } catch {
    showToast('Could not access clipboard in this browser.', 'warn');
  }
});

shareLinkBtn.addEventListener('click', async () => {
  const url = encodeShareUrl(state);
  try {
    await navigator.clipboard.writeText(url);
    showToast('Copied shareable squad & profiles link!', 'success');
  } catch {
    showToast('Link ready in address bar.', 'info');
    window.history.replaceState(null, '', url);
  }
});

clearHistoryBtn.addEventListener('click', () => {
  state.history = [];
  persistAndRender();
});

// Profile management listeners
newProfileBtn.addEventListener('click', () => {
  const idx = state.profiles.length;
  const newProf = {
    id: `p_${Date.now()}`,
    name: `Friend ${idx + 1}`,
    color: PROFILE_COLORS[idx % PROFILE_COLORS.length],
    favoritesOnly: false,
    favorites: []
  };
  state.profiles.push(newProf);
  state.selectedProfileId = newProf.id;
  persistAndRender();
  profileNameInput.focus();
  profileNameInput.select();
});

profileNameInput.addEventListener('input', (e) => {
  const profile = getSelectedProfile();
  if (!profile) return;
  profile.name = e.target.value.slice(0, 32) || 'Unnamed';
  saveState(state);
  renderProfilesSidebar();
  renderSquadGrid();
});

profileFavOnlyCheckbox.addEventListener('change', (e) => {
  const profile = getSelectedProfile();
  if (!profile) return;
  profile.favoritesOnly = e.target.checked;
  for (const s of state.slots) {
    if (s.profileId === profile.id) {
      s.favoritesOnly = profile.favoritesOnly;
    }
  }
  persistAndRender();
});

deleteProfileBtn.addEventListener('click', () => {
  if (state.profiles.length <= 1) return;
  const current = getSelectedProfile();
  state.profiles = state.profiles.filter((p) => p.id !== current.id);
  const fallbackId = state.profiles[0].id;
  for (const s of state.slots) {
    if (s.profileId === current.id) {
      s.profileId = fallbackId;
      s.favoritesOnly = state.profiles[0].favoritesOnly;
    }
  }
  state.selectedProfileId = fallbackId;
  persistAndRender();
  showToast(`Deleted profile "${current.name}"`);
});

heroSearchInput.addEventListener('input', (e) => {
  heroSearch = e.target.value;
  renderProfileEditor();
});

onlyFavsFilterCheckbox.addEventListener('change', (e) => {
  showOnlySelectedFavs = e.target.checked;
  renderProfileEditor();
});

selectVisibleFavsBtn.addEventListener('click', () => {
  const profile = getSelectedProfile();
  if (!profile) return;
  const visible = getFilteredHeroes();
  const favSet = new Set(profile.favorites);
  for (const h of visible) favSet.add(h.id);
  profile.favorites = [...favSet];
  persistAndRender();
});

clearAllFavsBtn.addEventListener('click', () => {
  const profile = getSelectedProfile();
  if (!profile) return;
  profile.favorites = [];
  persistAndRender();
});

exportJsonBtn.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'mr-codex-squad-profiles.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Exported profiles & squad settings!', 'success');
});

importJsonInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      state = sanitizeState(parsed);
      persistAndRender();
      showToast('Imported squad profiles!', 'success');
    } catch {
      showToast('Invalid JSON file.', 'error');
    }
    importJsonInput.value = '';
  };
  reader.readAsText(file);
});

resetAllBtn.addEventListener('click', () => {
  state = createDefaultState();
  persistAndRender();
  showToast('Reset to default 6 profiles.');
});

// Keyboard shortcut: press R to roll when on squad tab and not typing
document.addEventListener('keydown', (e) => {
  if (activeTab !== 'squad') return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.key.toLowerCase() === 'r' && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    handleRollSquad(null);
  }
});

// Initialize additional views
initHeroCodexView({
  getProfiles: () => state.profiles,
  getSelectedProfile,
  onSelectProfile: (profileId) => {
    if (state.profiles.some((p) => p.id === profileId)) {
      state.selectedProfileId = profileId;
      persistAndRender();
    }
  },
  onToggleFavorite: (heroId) => {
    const profile = getSelectedProfile();
    const hero = HERO_BY_ID[heroId];
    if (!profile || !hero) return;
    const idx = profile.favorites.indexOf(heroId);
    if (idx >= 0) {
      profile.favorites.splice(idx, 1);
      showToast(`Removed ${hero.name} from ${profile.name}'s favorites`);
    } else {
      profile.favorites.push(heroId);
      showToast(`Added ${hero.name} to ${profile.name}'s favorites`, 'success');
    }
    persistAndRender();
  }
});

initPatchNotesView();
initRankedDraftView();
initTeamBuilderView({ onToast: showToast });
initEventsStoreView();

// Initial render
setTab('squad');
if (importedFromLink) {
  showToast('Loaded shared squad & friend profiles!', 'success');
}
