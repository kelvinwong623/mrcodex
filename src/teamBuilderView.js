import { HEROES, HERO_BY_ID, ROLES, ROLE_META } from '../data/heroes.js';
import { renderHeroPortraitHtml } from './avatar.js';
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

const SAVED_COMPS_KEY = 'mr_codex_saved_comps_v1';

let builderState = {
  teamIds: [],
  pickerRoleFilter: 'ALL',
  pickerSearch: '',
  recRoleFilter: 'ALL',
  savedComps: loadSavedComps()
};

let dom = null;
let onToastCallback = null;

function loadSavedComps() {
  try {
    const raw = localStorage.getItem(SAVED_COMPS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSavedComps(comps) {
  try {
    localStorage.setItem(SAVED_COMPS_KEY, JSON.stringify(comps));
  } catch {
    // Ignore storage quota errors
  }
}

function notify(msg, type = 'info') {
  if (onToastCallback) onToastCallback(msg, type);
}

function getDomRefs() {
  return {
    teamSlots: document.getElementById('builder-team-slots'),
    teamCountBadge: document.getElementById('builder-team-count'),
    clearBtn: document.getElementById('builder-clear-btn'),
    copyBtn: document.getElementById('builder-copy-btn'),
    saveNameInput: document.getElementById('builder-save-name'),
    saveBtn: document.getElementById('builder-save-btn'),
    savedList: document.getElementById('builder-saved-list'),
    diagnostics: document.getElementById('builder-diagnostics'),
    synergySummary: document.getElementById('builder-synergy-summary'),
    searchInput: document.getElementById('builder-search-input'),
    pickerRoleRow: document.getElementById('builder-picker-role-row'),
    heroPicker: document.getElementById('builder-hero-picker'),
    recRoleRow: document.getElementById('builder-rec-role-row'),
    recommendations: document.getElementById('builder-recommendations')
  };
}

function toggleHeroInComp(heroId) {
  if (!HERO_BY_ID[heroId]) return;
  const idx = builderState.teamIds.indexOf(heroId);
  if (idx >= 0) {
    builderState.teamIds.splice(idx, 1);
  } else {
    if (builderState.teamIds.length >= 6) {
      notify('Your 6-player team is full! Remove a hero to add another.', 'warn');
      return;
    }
    builderState.teamIds.push(heroId);
  }
  renderTeamBuilderView();
}

function getScoredPool(roleFilter = 'ALL') {
  const teamSet = new Set(builderState.teamIds);
  return HEROES.filter((h) => {
    if (teamSet.has(h.id)) return false;
    if (roleFilter !== 'ALL') {
      if (roleFilter === 'Multi-Role') return h.role === 'Multi-Role';
      return h.roles.includes(roleFilter);
    }
    return true;
  })
    .map((candidate) =>
      evaluateCandidate(candidate, {
        allyIds: builderState.teamIds,
        enemyIds: [],
        bannedSet: new Set()
      })
    )
    .sort((a, b) => b.score - a.score);
}

function computeCompWarnings() {
  const total = builderState.teamIds.length;
  const counts = getTeamRoleCounts(builderState.teamIds);
  const warnings = [];

  if (total === 0) {
    return {
      counts,
      warnings: [
        {
          level: 'info',
          title: 'Start Brainstorming Your Comp',
          message: 'Click any hero below to anchor your strategy—recommended Team-Ups, comp fits, and missing roles update automatically.',
          filterRole: null,
          examples: []
        }
      ]
    };
  }

  // Support / Strategist check
  if (counts.Strategist === 0) {
    const topSupports = getScoredPool('Strategist').slice(0, 3);
    warnings.push({
      level: total >= 3 ? 'danger' : 'warn',
      title: 'Support Needed (0 Strategists)',
      message:
        total >= 5
          ? 'Your lineup has no healing sustain! Add a Strategist before locking in.'
          : 'You are missing a Strategist for healing and defensive ultimates.',
      filterRole: 'Strategist',
      examples: topSupports
    });
  } else if (counts.Strategist === 1 && total >= 4) {
    const topSupports = getScoredPool('Strategist').slice(0, 3);
    warnings.push({
      level: 'warn',
      title: 'Only 1 Support (Strategist)',
      message: 'Most Marvel Rivals comps perform far more reliably with 2 Strategists for sustained healing.',
      filterRole: 'Strategist',
      examples: topSupports
    });
  }

  // Frontline / Vanguard check
  if (counts.Vanguard === 0 && total >= 2) {
    const topTanks = getScoredPool('Vanguard').slice(0, 3);
    warnings.push({
      level: total >= 4 ? 'danger' : 'warn',
      title: 'Frontline Needed (0 Vanguards)',
      message: 'No Vanguard picked yet—consider adding a frontline tank to anchor objectives and absorb pressure.',
      filterRole: 'Vanguard',
      examples: topTanks
    });
  } else if (counts.Vanguard === 1 && total >= 5) {
    const topTanks = getScoredPool('Vanguard').slice(0, 3);
    warnings.push({
      level: 'info',
      title: 'Solo Vanguard Lineup',
      message: 'Solo tank works in triple-DPS or triple-support comps, or you can pair a second Vanguard for extra stability.',
      filterRole: 'Vanguard',
      examples: topTanks
    });
  }

  // Duelist check
  if (counts.Duelist === 0 && total >= 4) {
    const topDps = getScoredPool('Duelist').slice(0, 3);
    warnings.push({
      level: 'warn',
      title: 'Damage Threat Low (0 Duelists)',
      message: 'Consider adding a Duelist to secure picks and pressure enemy backlines.',
      filterRole: 'Duelist',
      examples: topDps
    });
  } else if (counts.Duelist >= 3 && total >= 4) {
    warnings.push({
      level: 'warn',
      title: `Heavy Duelist Lineup (${counts.Duelist} Duelists)`,
      message: 'Running 3+ Duelists leaves less room for healing or frontline peels unless your squad is playing fast Dive/Pick.',
      filterRole: counts.Strategist < 2 ? 'Strategist' : 'Vanguard',
      examples: getScoredPool(counts.Strategist < 2 ? 'Strategist' : 'Vanguard').slice(0, 3)
    });
  }

  if (warnings.length === 0) {
    const teamSet = new Set(builderState.teamIds);
    const activeTUs = NORMALIZED_TEAM_UPS.filter((tu) => isTeamUpActiveForSet(tu, teamSet));
    warnings.push({
      level: 'good',
      title: total === 6 ? 'Balanced 6-Hero Comp Ready' : 'Comp Looking Balanced So Far',
      message:
        activeTUs.length > 0
          ? `Role balance is solid (${counts.Vanguard} Vanguard / ${counts.Duelist} Duelist / ${counts.Strategist} Strategist) with ${activeTUs.length} active Team-Up${activeTUs.length === 1 ? '' : 's'}.`
          : `Role spread looks healthy (${counts.Vanguard} Vanguard / ${counts.Duelist} Duelist / ${counts.Strategist} Strategist). Add another partner to unlock Team-Ups!`,
      filterRole: null,
      examples: []
    });
  }

  return { counts, warnings };
}

function renderTeamCanvas() {
  if (!dom?.teamSlots) return;
  if (dom.teamCountBadge) {
    dom.teamCountBadge.textContent = `${builderState.teamIds.length} / 6`;
  }

  const slots = Array.from({ length: 6 }, (_, i) => builderState.teamIds[i] || null);
  dom.teamSlots.innerHTML = slots
    .map((hid, idx) => {
      const hero = hid ? HERO_BY_ID[hid] : null;
      if (!hero) {
        return `
          <div class="builder-slot builder-slot--empty">
            <span class="builder-slot__num">Slot ${idx + 1}</span>
            <span class="builder-slot__hint">Pick below</span>
          </div>
        `;
      }
      const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
      const syn = getHeroSynergy(hero.id);
      return `
        <div class="builder-slot builder-slot--filled" style="--hero-color:${meta.color}; --hero-border:${meta.border}; --hero-bg:${meta.bg}">
          ${renderHeroPortraitHtml(hero, meta, 'draft-slot__badge')}
          <div class="builder-slot__info">
            <div class="builder-slot__name">${escapeHtml(hero.name)}</div>
            <div class="builder-slot__meta">
              <span style="color:${meta.color}">${escapeHtml(hero.role)}</span>
              ${syn.archetypes.length > 0 ? ` • ${escapeHtml(syn.archetypes[0])}` : ''}
            </div>
          </div>
          <button type="button" class="draft-slot__remove" data-builder-remove="${escapeHtml(hero.id)}" title="Remove ${escapeHtml(hero.name)}">×</button>
        </div>
      `;
    })
    .join('');

  dom.teamSlots.querySelectorAll('[data-builder-remove]').forEach((btn) => {
    btn.addEventListener('click', () => toggleHeroInComp(btn.dataset.builderRemove));
  });
}

function renderDiagnosticsAndSynergy() {
  const { counts, warnings } = computeCompWarnings();

  if (dom?.diagnostics) {
    dom.diagnostics.innerHTML = `
      <div class="builder-role-strip">
        <span class="summary-pill summary-pill--vanguard">Vanguard: <strong>${counts.Vanguard}</strong></span>
        <span class="summary-pill summary-pill--duelist">Duelist: <strong>${counts.Duelist}</strong></span>
        <span class="summary-pill summary-pill--strategist">Strategist: <strong>${counts.Strategist}</strong></span>
      </div>
      <div class="builder-warnings-list">
        ${warnings
          .map(
            (w) => `
          <div class="diag-card diag-card--${w.level}">
            <div class="diag-card__head">
              <strong>${w.level === 'good' ? '✓' : w.level === 'info' ? 'ℹ' : '⚠'} ${escapeHtml(w.title)}</strong>
              ${
                w.filterRole
                  ? `<button type="button" class="btn btn--subtle btn--xs" data-focus-role="${escapeHtml(w.filterRole)}">Show ${escapeHtml(w.filterRole)}s</button>`
                  : ''
              }
            </div>
            <p class="diag-card__msg">${escapeHtml(w.message)}</p>
            ${
              w.examples.length > 0
                ? `<div class="diag-examples">
                    <span class="diag-examples__label">Suggested picks:</span>
                    ${w.examples
                      .map((ex) => {
                        const meta = ROLE_META[ex.hero.role] || ROLE_META['Multi-Role'];
                        const reasonText = ex.reasons[0]?.text ? ` — ${ex.reasons[0].text}` : '';
                        return `
                          <button type="button" class="diag-example-chip" data-builder-add="${escapeHtml(ex.hero.id)}" style="border-color:${meta.border}" title="Click to add ${escapeHtml(ex.hero.name)}">
                            <strong style="color:${meta.color}">+ ${escapeHtml(ex.hero.name)}</strong>${escapeHtml(reasonText)}
                          </button>
                        `;
                      })
                      .join('')}
                  </div>`
                : ''
            }
          </div>
        `
          )
          .join('')}
      </div>
    `;

    dom.diagnostics.querySelectorAll('[data-focus-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        builderState.recRoleFilter = btn.dataset.focusRole;
        renderRecommendationsPanel();
      });
    });

    dom.diagnostics.querySelectorAll('[data-builder-add]').forEach((btn) => {
      btn.addEventListener('click', () => toggleHeroInComp(btn.dataset.builderAdd));
    });
  }

  if (dom?.synergySummary) {
    const teamSet = new Set(builderState.teamIds);
    const activeTUs = NORMALIZED_TEAM_UPS.filter((tu) => isTeamUpActiveForSet(tu, teamSet));
    const archMap = getTeamArchetypeCounts(builderState.teamIds);
    const topArchs = [...archMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);

    dom.synergySummary.innerHTML = `
      <div class="builder-synergy-cols">
        <div>
          <span class="control-label">Active Team-Ups (${activeTUs.length})</span>
          <div class="ranked-active-teamups">
            ${
              activeTUs.length > 0
                ? activeTUs
                    .map((tu) => {
                      const members = tu.allHeroIds
                        .filter((id) => teamSet.has(id))
                        .map((id) => HERO_BY_ID[id]?.name || id);
                      return `<div class="active-tu-pill" title="${escapeHtml(tu.effect)}"><strong>⚡ ${escapeHtml(tu.name)}</strong> <span>(${escapeHtml(members.join(' + '))})</span></div>`;
                    })
                    .join('')
                : '<span class="empty-muted">Select compatible heroes to unlock Team-Ups.</span>'
            }
          </div>
        </div>
        <div>
          <span class="control-label">Comp Archetype Identity</span>
          <div class="ranked-active-teamups">
            ${
              topArchs.length > 0
                ? topArchs
                    .map(([arch, count]) => `<span class="archetype-pill">${escapeHtml(arch)} (${count})</span>`)
                    .join('')
                : '<span class="empty-muted">No comp archetype yet.</span>'
            }
          </div>
        </div>
      </div>
    `;
  }
}

function renderHeroPicker() {
  if (dom?.pickerRoleRow) {
    const roles = [
      { key: 'ALL', label: `All (${HEROES.length})` },
      ...ROLES.map((r) => ({ key: r, label: r })),
      { key: 'Multi-Role', label: 'Flex' }
    ];
    dom.pickerRoleRow.innerHTML = roles
      .map(
        (r) => `
        <button type="button" class="filter-pill ${builderState.pickerRoleFilter === r.key ? 'filter-pill--active' : ''}" data-bp-role="${escapeHtml(r.key)}">
          ${escapeHtml(r.label)}
        </button>
      `
      )
      .join('');
    dom.pickerRoleRow.querySelectorAll('[data-bp-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        builderState.pickerRoleFilter = btn.dataset.bpRole;
        renderHeroPicker();
      });
    });
  }

  if (!dom?.heroPicker) return;
  const q = builderState.pickerSearch.trim().toLowerCase();
  const teamSet = new Set(builderState.teamIds);

  const visible = HEROES.filter((hero) => {
    if (builderState.pickerRoleFilter !== 'ALL') {
      if (builderState.pickerRoleFilter === 'Multi-Role') {
        if (hero.role !== 'Multi-Role') return false;
      } else if (!hero.roles.includes(builderState.pickerRoleFilter)) {
        return false;
      }
    }
    if (q && !hero.name.toLowerCase().includes(q)) return false;
    return true;
  });

  if (visible.length === 0) {
    dom.heroPicker.innerHTML = '<div class="empty-muted">No heroes match your search/role filter.</div>';
    return;
  }

  dom.heroPicker.innerHTML = '';
  for (const hero of visible) {
    const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
    const inTeam = teamSet.has(hero.id);
    const tuCount = (TEAM_UPS_BY_HERO.get(hero.id) || []).length;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ranked-hero-tile ${inTeam ? 'ranked-hero-tile--ally' : ''}`;
    btn.style.setProperty('--hero-color', meta.color);
    btn.style.setProperty('--hero-border', meta.border);
    btn.style.setProperty('--hero-bg', meta.bg);

    btn.innerHTML = `
      <div class="ranked-hero-tile__top">
        ${renderHeroPortraitHtml(hero, meta, 'ranked-hero-tile__avatar')}
        ${inTeam ? '<span class="tile-tag tile-tag--ally">IN COMP</span>' : `<span class="tile-tag">${tuCount} TU</span>`}
      </div>
      <div class="ranked-hero-tile__name">${escapeHtml(hero.name)}</div>
    `;
    btn.addEventListener('click', () => toggleHeroInComp(hero.id));
    dom.heroPicker.appendChild(btn);
  }
}

function renderRecommendationsPanel() {
  if (dom?.recRoleRow) {
    const filters = [
      { key: 'ALL', label: 'All Roles' },
      ...ROLES.map((r) => ({ key: r, label: r }))
    ];
    dom.recRoleRow.innerHTML = filters
      .map(
        (f) => `
        <button type="button" class="filter-pill ${builderState.recRoleFilter === f.key ? 'filter-pill--active' : ''}" data-rec-role="${escapeHtml(f.key)}">
          ${escapeHtml(f.label)}
        </button>
      `
      )
      .join('');
    dom.recRoleRow.querySelectorAll('[data-rec-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        builderState.recRoleFilter = btn.dataset.recRole;
        renderRecommendationsPanel();
      });
    });
  }

  if (!dom?.recommendations) return;
  if (builderState.teamIds.length >= 6) {
    dom.recommendations.innerHTML =
      '<div class="empty-muted">Your 6-hero lineup is full! Remove any slot above to explore alternatives.</div>';
    return;
  }

  const candidates = getScoredPool(builderState.recRoleFilter).slice(0, 12);
  if (candidates.length === 0) {
    dom.recommendations.innerHTML = '<div class="empty-muted">No matching heroes left to add.</div>';
    return;
  }

  dom.recommendations.innerHTML = candidates
    .map((item, idx) => {
      const meta = ROLE_META[item.hero.role] || ROLE_META['Multi-Role'];
      return `
        <button
          type="button"
          class="rec-card ${item.isChainPick ? 'rec-card--chain' : ''}"
          data-builder-rec="${escapeHtml(item.hero.id)}"
          style="--hero-color:${meta.color}; --hero-border:${meta.border}; --hero-bg:${meta.bg}"
        >
          <div class="rec-card__rank">#${idx + 1}</div>
          <div class="rec-card__body">
            <div class="rec-card__head">
              <div class="rec-card__title">
                ${renderHeroPortraitHtml(item.hero, meta, 'chain-emblem')}
                <strong>${escapeHtml(item.hero.name)}</strong>
                <span class="role-tag role-tag--xs" style="color:${meta.color}; border-color:${meta.border}; background:${meta.bg}">${escapeHtml(item.hero.role)}</span>
              </div>
              <span class="rec-score-pill">Fit ${item.score}</span>
            </div>
            <div class="rec-card__reasons">
              ${
                item.reasons.length > 0
                  ? item.reasons
                      .map((r) => `<span class="reason-chip reason-chip--${r.kind}">${escapeHtml(r.text)}</span>`)
                      .join('')
                  : '<span class="reason-chip">Flexible lineup addition</span>'
              }
            </div>
          </div>
          <span class="rec-card__cta">+ Add</span>
        </button>
      `;
    })
    .join('');

  dom.recommendations.querySelectorAll('[data-builder-rec]').forEach((btn) => {
    btn.addEventListener('click', () => toggleHeroInComp(btn.dataset.builderRec));
  });
}

function renderSavedComps() {
  if (!dom?.savedList) return;
  if (builderState.savedComps.length === 0) {
    dom.savedList.innerHTML = '<span class="empty-muted">No saved comps yet. Build a lineup and save it!</span>';
    return;
  }

  dom.savedList.innerHTML = builderState.savedComps
    .map((c) => {
      const names = c.heroIds.map((id) => HERO_BY_ID[id]?.name || id).join(', ');
      return `
        <div class="saved-comp-pill">
          <button type="button" class="saved-comp-pill__load" data-load-comp="${escapeHtml(c.id)}" title="${escapeHtml(names)}">
            <strong>${escapeHtml(c.name)}</strong>
            <span>(${c.heroIds.length}/6)</span>
          </button>
          <button type="button" class="saved-comp-pill__del" data-del-comp="${escapeHtml(c.id)}" title="Delete saved comp">×</button>
        </div>
      `;
    })
    .join('');

  dom.savedList.querySelectorAll('[data-load-comp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const comp = builderState.savedComps.find((c) => c.id === btn.dataset.loadComp);
      if (!comp) return;
      builderState.teamIds = comp.heroIds.filter((id) => Boolean(HERO_BY_ID[id])).slice(0, 6);
      renderTeamBuilderView();
      notify(`Loaded comp "${comp.name}"`, 'success');
    });
  });

  dom.savedList.querySelectorAll('[data-del-comp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      builderState.savedComps = builderState.savedComps.filter((c) => c.id !== btn.dataset.delComp);
      saveSavedComps(builderState.savedComps);
      renderSavedComps();
    });
  });
}

export function initTeamBuilderView(options = {}) {
  onToastCallback = options.onToast || null;
  dom = getDomRefs();

  dom.clearBtn?.addEventListener('click', () => {
    builderState.teamIds = [];
    renderTeamBuilderView();
  });

  dom.copyBtn?.addEventListener('click', async () => {
    if (builderState.teamIds.length === 0) {
      notify('Add at least one hero to copy this comp!', 'warn');
      return;
    }
    const lines = builderState.teamIds.map((id, i) => {
      const h = HERO_BY_ID[id];
      return `${i + 1}. ${h.name} (${h.role})`;
    });
    const text = `**MR Codex Team Comp (${builderState.teamIds.length}/6)**\n${lines.join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      notify('Copied team comp to clipboard!', 'success');
    } catch {
      notify('Could not access clipboard.', 'warn');
    }
  });

  dom.saveBtn?.addEventListener('click', () => {
    if (builderState.teamIds.length === 0) {
      notify('Pick at least one hero before saving a comp.', 'warn');
      return;
    }
    const rawName = dom.saveNameInput?.value?.trim();
    const name = rawName || `Comp #${builderState.savedComps.length + 1}`;
    builderState.savedComps = [
      { id: `comp_${Date.now()}`, name: name.slice(0, 36), heroIds: [...builderState.teamIds] },
      ...builderState.savedComps
    ].slice(0, 12);
    saveSavedComps(builderState.savedComps);
    if (dom.saveNameInput) dom.saveNameInput.value = '';
    renderSavedComps();
    notify(`Saved "${name}"!`, 'success');
  });

  dom.searchInput?.addEventListener('input', (e) => {
    builderState.pickerSearch = e.target.value;
    renderHeroPicker();
  });

  renderTeamBuilderView();
}

export function renderTeamBuilderView() {
  if (!dom) dom = getDomRefs();
  renderTeamCanvas();
  renderSavedComps();
  renderDiagnosticsAndSynergy();
  renderHeroPicker();
  renderRecommendationsPanel();
}
