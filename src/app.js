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

const VALID_PLAYSTYLES = new Set(['any', 'Brawl', 'Dive', 'Poke', 'Anti-Dive', 'Sustain']);
const VALID_ROLE_MODES = new Set(['off', 'min', 'fixed']);
const ROLE_PRESETS = {
  '2-2-2': { Vanguard: 2, Duelist: 2, Strategist: 2, defaultMode: 'fixed' },
  '1-3-2': { Vanguard: 1, Duelist: 3, Strategist: 2, defaultMode: 'fixed' },
  '1-1-1': { Vanguard: 1, Duelist: 1, Strategist: 1, defaultMode: 'min' }
};

function clampRoleCount(val) {
  const num = Number.parseInt(val, 10);
  if (Number.isNaN(num)) return 0;
  return Math.max(0, Math.min(6, num));
}

function normalizeSquadState(rawState) {
  if (!VALID_PLAYSTYLES.has(rawState.playstyle)) {
    rawState.playstyle = 'any';
  }
  const rr = rawState.roleRule;
  if (!rr || typeof rr !== 'object') {
    if (rawState.compMode === 'balanced') {
      rawState.roleRule = { mode: 'fixed', Vanguard: 2, Duelist: 2, Strategist: 2 };
    } else if (rawState.compMode === 'min-support-tank') {
      rawState.roleRule = { mode: 'min', Vanguard: 1, Duelist: 0, Strategist: 1 };
    } else {
      rawState.roleRule = { mode: 'off', Vanguard: 2, Duelist: 2, Strategist: 2 };
    }
  } else {
    rawState.roleRule = {
      mode: VALID_ROLE_MODES.has(rr.mode) ? rr.mode : 'off',
      Vanguard: clampRoleCount(rr.Vanguard ?? 2),
      Duelist: clampRoleCount(rr.Duelist ?? 2),
      Strategist: clampRoleCount(rr.Strategist ?? 2)
    };
  }
  return rawState;
}

const { state: initialState, importedFromLink } = loadState();

let state = normalizeSquadState(initialState);
let activeTab = 'squad'; // 'squad' | 'profiles' | 'codex' | 'updates' | 'ranked' | 'builder'
let activeUpdatesSubtab = 'patches'; // 'patches' | 'events'
let heroSearch = '';
let heroRoleFilter = 'ALL';
let showOnlySelectedFavs = false;
let rollingAnimationSlots = new Set();
let editingSlotIndex = null;
let toastTimeout = null;

// DOM Refs
const tabSquadBtn = document.getElementById('tab-squad-btn');
const tabProfilesBtn = document.getElementById('tab-profiles-btn');
const tabCodexBtn = document.getElementById('tab-codex-btn');
const tabUpdatesBtn = document.getElementById('tab-updates-btn');
const tabRankedBtn = document.getElementById('tab-ranked-btn');
const tabBuilderBtn = document.getElementById('tab-builder-btn');
const subtabPatchesBtn = document.getElementById('subtab-patches-btn');
const subtabEventsBtn = document.getElementById('subtab-events-btn');

const squadView = document.getElementById('squad-view');
const profilesView = document.getElementById('profiles-view');
const codexView = document.getElementById('codex-view');
const updatesView = document.getElementById('updates-view');
const patchesView = document.getElementById('patches-view');
const rankedView = document.getElementById('ranked-view');
const builderView = document.getElementById('builder-view');
const eventsView = document.getElementById('events-view');

const rollAllBtn = document.getElementById('roll-all-btn');
const clearLocksBtn = document.getElementById('clear-locks-btn');
const copySquadBtn = document.getElementById('copy-squad-btn');
const shareLinkBtn = document.getElementById('share-link-btn');
const playstyleSelect = document.getElementById('playstyle-select');
const allowDuplicatesCheckbox = document.getElementById('allow-duplicates-checkbox');

const roleLimitsPanel = document.getElementById('role-limits-panel');
const roleLimitsCounters = document.getElementById('role-limits-counters');
const roleLimitInputs = {
  Vanguard: document.getElementById('role-limit-vanguard-input'),
  Duelist: document.getElementById('role-limit-duelist-input'),
  Strategist: document.getElementById('role-limit-strategist-input')
};
const roleLimitsTotalHint = document.getElementById('role-limits-total-hint');

const squadGrid = document.getElementById('squad-grid');
const statusBanner = document.getElementById('status-banner');
const roleSummaryBar = document.getElementById('role-summary-bar');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history-btn');

// Slot Edit Modal DOM Refs
const slotEditModal = document.getElementById('slot-edit-modal');
const modalSlotBadge = document.getElementById('modal-slot-badge');
const modalSlotTitle = document.getElementById('slot-edit-modal-title');
const slotEditCloseBtn = document.getElementById('slot-edit-close-btn');
const slotEditDoneBtn = document.getElementById('slot-edit-done-btn');
const modalSlotNameInput = document.getElementById('modal-slot-name-input');
const modalSlotProfileSelect = document.getElementById('modal-slot-profile-select');
const modalSlotPinSelect = document.getElementById('modal-slot-pin-select');
const modalSlotPinnedRoleWrap = document.getElementById('modal-slot-pinned-role-wrap');
const modalSlotPinnedRoleSelect = document.getElementById('modal-slot-pinned-role-select');
const modalSlotFavLabel = document.getElementById('modal-slot-fav-label');
const modalSlotFavOnlyCheckbox = document.getElementById('modal-slot-fav-only-checkbox');
const modalSlotPoolPill = document.getElementById('modal-slot-pool-pill');
const modalSlotEnabledBtn = document.getElementById('modal-slot-enabled-btn');
const modalSlotEditFavsBtn = document.getElementById('modal-slot-edit-favs-btn');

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

function syncUpdatesSubtabs() {
  const subtabs = [
    ['patches', subtabPatchesBtn, patchesView],
    ['events', subtabEventsBtn, eventsView]
  ];
  for (const [key, btn, view] of subtabs) {
    const isActive = activeUpdatesSubtab === key;
    if (btn) {
      btn.classList.toggle('subtab-btn--active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    }
    if (view) {
      view.classList.toggle('hidden', !isActive);
    }
  }
}

function setUpdatesSubtab(subtab) {
  activeUpdatesSubtab = subtab === 'events' ? 'events' : 'patches';
  syncUpdatesSubtabs();
  render();
}

function setTab(tab) {
  if (tab === 'patches' || tab === 'events') {
    activeUpdatesSubtab = tab;
    activeTab = 'updates';
  } else {
    activeTab = tab;
  }

  const tabs = [
    ['squad', tabSquadBtn, squadView],
    ['profiles', tabProfilesBtn, profilesView],
    ['codex', tabCodexBtn, codexView],
    ['updates', tabUpdatesBtn, updatesView],
    ['ranked', tabRankedBtn, rankedView],
    ['builder', tabBuilderBtn, builderView]
  ];
  for (const [key, btn, view] of tabs) {
    const isActive = activeTab === key;
    if (btn) {
      btn.classList.toggle('nav-tab--active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    }
    if (view) {
      view.classList.toggle('hidden', !isActive);
    }
  }
  syncUpdatesSubtabs();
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
    playstyle: state.playstyle,
    roleRule:
      targetSlotIndex === null
        ? state.roleRule
        : {
            mode: 'off',
            Vanguard: state.roleRule.Vanguard,
            Duelist: state.roleRule.Duelist,
            Strategist: state.roleRule.Strategist
          },
    allowDuplicates: state.allowDuplicates
  });

  if (!result.ok) {
    showBanner(result.error, 'error');
    return;
  }

  if (Array.isArray(result.warnings) && result.warnings.length > 0) {
    showBanner(result.warnings.join(' • '), 'warn');
  } else if (typeof result.warnings === 'string' && result.warnings.trim()) {
    showBanner(result.warnings, 'warn');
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
        playstyle: state.playstyle,
        roleRule: { ...state.roleRule },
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
  if (playstyleSelect) {
    playstyleSelect.value = state.playstyle || 'any';
  }
  if (allowDuplicatesCheckbox) {
    allowDuplicatesCheckbox.checked = state.allowDuplicates;
  }

  const rr = state.roleRule || { mode: 'off', Vanguard: 2, Duelist: 2, Strategist: 2 };
  const isOff = rr.mode === 'off';

  roleLimitsPanel?.querySelectorAll('[data-role-mode]').forEach((btn) => {
    const active = btn.dataset.roleMode === rr.mode;
    btn.classList.toggle('segmented-btn--active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (roleLimitsCounters) {
    roleLimitsCounters.classList.toggle('role-limits__counters--disabled', isOff);
  }

  for (const role of ROLES) {
    const input = roleLimitInputs[role];
    if (input) {
      input.value = String(rr[role] ?? 0);
      input.disabled = isOff;
    }
  }

  roleLimitsPanel?.querySelectorAll('[data-role-step]').forEach((btn) => {
    btn.disabled = isOff;
  });

  roleLimitsPanel?.querySelectorAll('[data-role-preset]').forEach((btn) => {
    const preset = ROLE_PRESETS[btn.dataset.rolePreset];
    const matches =
      !isOff &&
      preset &&
      rr.Vanguard === preset.Vanguard &&
      rr.Duelist === preset.Duelist &&
      rr.Strategist === preset.Strategist;
    btn.classList.toggle('btn--active-mode', Boolean(matches));
  });

  if (roleLimitsTotalHint) {
    const activePlayers = state.slots.filter((s) => s.enabled).length;
    const sum = (rr.Vanguard || 0) + (rr.Duelist || 0) + (rr.Strategist || 0);
    if (isOff) {
      roleLimitsTotalHint.textContent = 'No role caps';
      roleLimitsTotalHint.className = 'role-limits__hint';
    } else if (rr.mode === 'fixed') {
      roleLimitsTotalHint.textContent = `Fixed: ${sum} / ${activePlayers} active`;
      roleLimitsTotalHint.className = `role-limits__hint ${sum !== activePlayers ? 'role-limits__hint--warn' : ''}`;
    } else {
      roleLimitsTotalHint.textContent = `Min total: ${sum} / ${activePlayers} active`;
      roleLimitsTotalHint.className = `role-limits__hint ${sum > activePlayers ? 'role-limits__hint--warn' : ''}`;
    }
  }
}

const PIN_ROLE_GROUPS = ['Vanguard', 'Duelist', 'Strategist', 'Multi-Role'];

function buildPinHeroOptionsHtml(selectedHeroId) {
  const randomOpt = `<option value="" ${!selectedHeroId ? 'selected' : ''}>🎲 Random Roll</option>`;
  const groupsHtml = PIN_ROLE_GROUPS.map((groupRole) => {
    const heroesInGroup = HEROES.filter((h) => h.role === groupRole);
    if (heroesInGroup.length === 0) return '';
    return `
      <optgroup label="${escapeHtml(groupRole)}">
        ${heroesInGroup
          .map(
            (h) =>
              `<option value="${escapeHtml(h.id)}" ${h.id === selectedHeroId ? 'selected' : ''}>${escapeHtml(h.name)}</option>`
          )
          .join('')}
      </optgroup>
    `;
  }).join('');
  return randomOpt + groupsHtml;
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
    const isPinned = Boolean(slot.locked && hero);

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

    const favChipHtml =
      !isPinned && slot.enabled && slot.favoritesOnly
        ? `<span class="slot-stage-chip ${poolInfo.error ? 'slot-stage-chip--warn' : 'slot-stage-chip--fav'}" title="Rolling from Favorites Only pool">★ ${favCount} Fav${favCount === 1 ? '' : 's'}</span>`
        : '';

    const statusChipHtml = !slot.enabled
      ? '<span class="slot-stage-chip slot-stage-chip--muted">Benched</span>'
      : isPinned
        ? '<span class="pinned-badge slot-stage-chip--pin">📌 PINNED</span>'
        : '';

    card.innerHTML = `
      <div class="slot-card__header">
        <div class="slot-card__title-group">
          <span class="slot-badge" style="background:${profile ? profile.color : '#64748b'}">P${slot.slotIndex + 1}</span>
          <select
            id="slot-profile-${slot.slotIndex}"
            class="slot-profile-select slot-profile-select--header"
            aria-label="Player profile for Slot ${slot.slotIndex + 1}"
            title="Switch friend profile"
          >
            ${state.profiles
              .map(
                (p) =>
                  `<option value="${p.id}" ${p.id === slot.profileId ? 'selected' : ''}>${escapeHtml(p.name)}</option>`
              )
              .join('')}
          </select>
        </div>
        <div class="slot-card__top-actions">
          <button
            type="button"
            class="icon-btn ${slot.locked ? 'icon-btn--active' : ''}"
            data-action="lock"
            title="${slot.locked ? 'Unlock hero for random roll' : 'Lock / pin current hero'}"
            ${!hero || !slot.enabled ? 'disabled' : ''}
          >
            ${slot.locked ? '🔒' : '🔓'}
          </button>
          <button
            type="button"
            class="btn btn--subtle btn--xs slot-edit-btn"
            data-action="edit-slot"
            data-slot-index="${slot.slotIndex}"
            aria-label="Edit Slot ${slot.slotIndex + 1} settings"
          >
            ✎ Edit
          </button>
        </div>
      </div>

      <div class="slot-card__portrait-stage">
        ${statusChipHtml || favChipHtml ? `<div class="slot-stage-badges">${statusChipHtml}${favChipHtml}</div>` : ''}
        ${
          hero
            ? `
          <div class="slot-portrait-focus">
            ${renderHeroPortraitHtml(hero, roleMeta, 'hero-emblem hero-emblem--lg')}
          </div>
          <div class="hero-result-info hero-result-info--centered">
            <div class="hero-result-name hero-result-name--lg">${escapeHtml(hero.name)}</div>
            <div class="hero-result-meta hero-result-meta--centered">
              <span class="role-tag" style="color:${roleMeta.color}; border-color:${roleMeta.border}; background:${roleMeta.bg}">
                ${escapeHtml(displayRole)}
              </span>
              ${hero.role === 'Multi-Role' ? '<span class="multi-badge">Flex</span>' : ''}
            </div>
          </div>
        `
            : `
          <div class="hero-empty hero-empty--lg">
            <span class="hero-empty__icon hero-empty__icon--lg">?</span>
            <span class="hero-empty__text">${slot.enabled ? 'Ready to roll' : 'Benched'}</span>
          </div>
        `
        }
      </div>

      <div class="slot-card__footer slot-card__footer--single">
        <button
          type="button"
          class="btn btn--secondary btn--sm slot-reroll-btn"
          data-action="reroll-one"
          ${!slot.enabled || isPinned ? 'disabled' : ''}
        >
          ↻ Re-roll
        </button>
      </div>
    `;

    card.querySelector('.slot-profile-select').addEventListener('change', (e) => {
      updateSlotProfile(slot.slotIndex, e.target.value);
    });

    card.querySelector('[data-action="lock"]').addEventListener('click', () => {
      slot.locked = !slot.locked;
      showBanner(null);
      persistAndRender();
    });

    card.querySelector('[data-action="edit-slot"]').addEventListener('click', () => {
      openSlotEditModal(slot.slotIndex);
    });

    card.querySelector('[data-action="reroll-one"]').addEventListener('click', () => {
      handleRollSquad(slot.slotIndex);
    });

    squadGrid.appendChild(card);
  }
}

function renderSlotEditModal() {
  if (!slotEditModal) return;
  if (editingSlotIndex === null || !state.slots[editingSlotIndex]) {
    slotEditModal.classList.add('hidden');
    return;
  }

  const slot = state.slots[editingSlotIndex];
  const profilesById = getProfilesById();
  const profile = profilesById[slot.profileId] || null;
  const hero = slot.assignedHeroId ? HERO_BY_ID[slot.assignedHeroId] : null;
  const isPinned = Boolean(slot.locked && hero);
  const displayRole = hero ? slot.assignedRole || hero.roles[0] : null;
  const poolInfo = getEligibleHeroes(slot, profilesById);
  const favCount = profile ? profile.favorites.length : 0;

  slotEditModal.classList.remove('hidden');

  if (modalSlotBadge) {
    modalSlotBadge.textContent = `P${slot.slotIndex + 1}`;
    modalSlotBadge.style.background = profile ? profile.color : '#64748b';
  }
  if (modalSlotTitle) {
    modalSlotTitle.textContent = `Edit Slot ${slot.slotIndex + 1}`;
  }

  if (modalSlotNameInput && document.activeElement !== modalSlotNameInput) {
    modalSlotNameInput.value = profile ? profile.name : `Player ${slot.slotIndex + 1}`;
    modalSlotNameInput.disabled = !profile;
  }

  if (modalSlotProfileSelect) {
    modalSlotProfileSelect.innerHTML = state.profiles
      .map(
        (p) =>
          `<option value="${p.id}" ${p.id === slot.profileId ? 'selected' : ''}>${escapeHtml(p.name)} (${p.favorites.length}★)</option>`
      )
      .join('');
  }

  if (modalSlotPinSelect) {
    modalSlotPinSelect.disabled = !slot.enabled;
    modalSlotPinSelect.innerHTML = buildPinHeroOptionsHtml(isPinned ? hero.id : '');
  }

  if (modalSlotPinnedRoleWrap && modalSlotPinnedRoleSelect) {
    if (isPinned && hero && hero.roles.length > 1) {
      modalSlotPinnedRoleWrap.classList.remove('hidden');
      modalSlotPinnedRoleSelect.innerHTML = hero.roles
        .map(
          (r) =>
            `<option value="${escapeHtml(r)}" ${r === displayRole ? 'selected' : ''}>${escapeHtml(r)}</option>`
        )
        .join('');
    } else {
      modalSlotPinnedRoleWrap.classList.add('hidden');
      modalSlotPinnedRoleSelect.innerHTML = '';
    }
  }

  if (modalSlotFavOnlyCheckbox && modalSlotFavLabel) {
    modalSlotFavOnlyCheckbox.checked = Boolean(slot.favoritesOnly);
    modalSlotFavOnlyCheckbox.disabled = isPinned;
    modalSlotFavLabel.classList.toggle('checkbox-label--disabled', isPinned);
  }

  if (modalSlotPoolPill) {
    if (!slot.enabled) {
      modalSlotPoolPill.textContent = 'Slot Benched';
      modalSlotPoolPill.className = 'pool-pill';
    } else if (isPinned) {
      modalSlotPoolPill.textContent = `Pinned: ${hero.name}`;
      modalSlotPoolPill.className = 'pool-pill pool-pill--pinned';
    } else if (slot.favoritesOnly) {
      modalSlotPoolPill.textContent = favCount > 0 ? `${favCount} favorite${favCount === 1 ? '' : 's'}` : '0 favorites!';
      modalSlotPoolPill.className = `pool-pill ${poolInfo.error ? 'pool-pill--warn' : ''}`;
    } else {
      modalSlotPoolPill.textContent = `All ${HEROES.length} heroes`;
      modalSlotPoolPill.className = 'pool-pill';
    }
  }

  if (modalSlotEnabledBtn) {
    modalSlotEnabledBtn.textContent = slot.enabled ? '✓ Active in Squad' : '⏸ Benched (Click to Activate)';
    modalSlotEnabledBtn.classList.toggle('btn--active-mode', slot.enabled);
  }
}

function openSlotEditModal(slotIndex) {
  if (!state.slots[slotIndex]) return;
  editingSlotIndex = slotIndex;
  renderSlotEditModal();
  modalSlotPinSelect?.focus();
}

function closeSlotEditModal() {
  if (editingSlotIndex === null) return;
  editingSlotIndex = null;
  renderSlotEditModal();
}

function formatHistoryBadge(item) {
  if (item.playstyle !== undefined || item.roleRule !== undefined) {
    const styleLabel = !item.playstyle || item.playstyle === 'any' ? 'Any Playstyle' : item.playstyle;
    const rr = item.roleRule;
    if (rr && rr.mode && rr.mode !== 'off') {
      const modeLabel = rr.mode === 'fixed' ? 'Fixed' : 'Min';
      return `${styleLabel} • ${modeLabel} ${rr.Vanguard ?? 0}-${rr.Duelist ?? 0}-${rr.Strategist ?? 0}`;
    }
    return styleLabel;
  }
  if (item.compMode === 'balanced') return '2-2-2';
  if (item.compMode === 'min-support-tank') return '1+ Tank/Supp';
  return 'Any Role';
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
          <span class="history-comp">${escapeHtml(formatHistoryBadge(item))}</span>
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
  renderSlotEditModal();
  renderHistory();
  renderProfilesSidebar();
  renderProfileEditor();
  renderHeroCodexView();
  if (activeTab === 'updates') {
    if (activeUpdatesSubtab === 'patches') {
      renderPatchNotesView();
    } else {
      renderEventsStoreView();
    }
  }
  if (activeTab === 'ranked') {
    renderRankedDraftView();
  }
  if (activeTab === 'builder') {
    renderTeamBuilderView();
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
tabUpdatesBtn?.addEventListener('click', () => setTab('updates'));
tabRankedBtn?.addEventListener('click', () => setTab('ranked'));
tabBuilderBtn?.addEventListener('click', () => setTab('builder'));
subtabPatchesBtn?.addEventListener('click', () => setUpdatesSubtab('patches'));
subtabEventsBtn?.addEventListener('click', () => setUpdatesSubtab('events'));

rollAllBtn.addEventListener('click', () => handleRollSquad(null));

clearLocksBtn.addEventListener('click', () => {
  for (const slot of state.slots) slot.locked = false;
  showBanner(null);
  persistAndRender();
  showToast('Unlocked all squad slots');
});

playstyleSelect?.addEventListener('change', (e) => {
  state.playstyle = e.target.value;
  showBanner(null);
  persistAndRender();
});

roleLimitsPanel?.querySelectorAll('[data-role-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.roleRule.mode = btn.dataset.roleMode;
    showBanner(null);
    persistAndRender();
  });
});

roleLimitsPanel?.querySelectorAll('[data-role-step]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (state.roleRule.mode === 'off') return;
    const role = btn.dataset.roleStep;
    const delta = Number(btn.dataset.delta) || 0;
    state.roleRule[role] = clampRoleCount((state.roleRule[role] ?? 0) + delta);
    showBanner(null);
    persistAndRender();
  });
});

for (const role of ROLES) {
  roleLimitInputs[role]?.addEventListener('change', (e) => {
    state.roleRule[role] = clampRoleCount(e.target.value);
    showBanner(null);
    persistAndRender();
  });
}

roleLimitsPanel?.querySelectorAll('[data-role-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const preset = ROLE_PRESETS[btn.dataset.rolePreset];
    if (!preset) return;
    if (state.roleRule.mode === 'off') {
      state.roleRule.mode = preset.defaultMode;
    }
    state.roleRule.Vanguard = preset.Vanguard;
    state.roleRule.Duelist = preset.Duelist;
    state.roleRule.Strategist = preset.Strategist;
    showBanner(null);
    persistAndRender();
  });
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

  const text = `**Rivalry Squad Roll**\n${lines.join('\n')}`;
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
  a.download = 'rivalry-squad-profiles.json';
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
      state = normalizeSquadState(sanitizeState(parsed));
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
  state = normalizeSquadState(createDefaultState());
  persistAndRender();
  showToast('Reset to default 6 profiles.');
});

// Slot Edit Modal Event Listeners
slotEditCloseBtn?.addEventListener('click', closeSlotEditModal);
slotEditDoneBtn?.addEventListener('click', closeSlotEditModal);
slotEditModal?.addEventListener('click', (e) => {
  if (e.target === slotEditModal) closeSlotEditModal();
});

modalSlotNameInput?.addEventListener('input', (e) => {
  if (editingSlotIndex === null) return;
  const slot = state.slots[editingSlotIndex];
  const prof = slot ? getProfilesById()[slot.profileId] : null;
  if (!prof) return;
  prof.name = e.target.value.slice(0, 32) || `Player ${slot.slotIndex + 1}`;
  saveState(state);
  renderSquadGrid();
  renderProfilesSidebar();
  renderHeroCodexView();
  if (modalSlotProfileSelect) {
    const opt = modalSlotProfileSelect.querySelector(`option[value="${prof.id}"]`);
    if (opt) opt.textContent = `${prof.name} (${prof.favorites.length}★)`;
  }
});

modalSlotNameInput?.addEventListener('blur', () => {
  if (editingSlotIndex !== null) persistAndRender();
});

modalSlotProfileSelect?.addEventListener('change', (e) => {
  if (editingSlotIndex === null) return;
  updateSlotProfile(editingSlotIndex, e.target.value);
});

modalSlotPinSelect?.addEventListener('change', (e) => {
  if (editingSlotIndex === null) return;
  const slot = state.slots[editingSlotIndex];
  if (!slot) return;
  const heroId = e.target.value;
  if (!heroId) {
    slot.locked = false;
    slot.assignedHeroId = null;
    slot.assignedRole = null;
  } else {
    const chosen = HERO_BY_ID[heroId];
    if (!chosen) return;
    slot.enabled = true;
    slot.assignedHeroId = chosen.id;
    slot.assignedRole = chosen.roles[0];
    slot.locked = true;
  }
  showBanner(null);
  persistAndRender();
});

modalSlotPinnedRoleSelect?.addEventListener('change', (e) => {
  if (editingSlotIndex === null) return;
  const slot = state.slots[editingSlotIndex];
  if (!slot) return;
  slot.assignedRole = e.target.value;
  showBanner(null);
  persistAndRender();
});

modalSlotFavOnlyCheckbox?.addEventListener('change', (e) => {
  if (editingSlotIndex === null) return;
  toggleSlotFavoritesOnly(editingSlotIndex, e.target.checked);
});

modalSlotEnabledBtn?.addEventListener('click', () => {
  if (editingSlotIndex === null) return;
  const slot = state.slots[editingSlotIndex];
  if (!slot) return;
  slot.enabled = !slot.enabled;
  if (!slot.enabled) slot.locked = false;
  persistAndRender();
});

modalSlotEditFavsBtn?.addEventListener('click', () => {
  if (editingSlotIndex === null) return;
  const slot = state.slots[editingSlotIndex];
  if (slot?.profileId) state.selectedProfileId = slot.profileId;
  closeSlotEditModal();
  saveState(state);
  setTab('profiles');
});

// Keyboard shortcut: Escape closes slot editor; press R to roll when on squad tab and not typing
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && editingSlotIndex !== null) {
    closeSlotEditModal();
    return;
  }
  if (activeTab !== 'squad' || editingSlotIndex !== null) return;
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
initRankedDraftView({
  getProfiles: () => state.profiles,
  onToast: showToast
});
initTeamBuilderView({ onToast: showToast });
initEventsStoreView();

// Initial render
setTab('squad');
if (importedFromLink) {
  showToast('Loaded shared squad & friend profiles!', 'success');
}
