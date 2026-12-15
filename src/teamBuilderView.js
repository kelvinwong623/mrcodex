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
const PLAYSTYLE_TARGETS = ['any', 'Brawl', 'Dive', 'Poke', 'Anti-Dive', 'Sustain'];

let builderState = {
  teamIds: [],
  pickerRoleFilter: 'ALL',
  pickerSearch: '',
  recRoleFilter: 'ALL',
  targetPlaystyle: 'any',
  roleTarget: {
    mode: 'min', // 'min' | 'fixed'
    Vanguard: 1,
    Duelist: 1,
    Strategist: 2
  },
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
    playstyleRow: document.getElementById('builder-playstyle-row'),
    roleTargetControls: document.getElementById('builder-role-target-controls'),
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
  const counts = getTeamRoleCounts(builderState.teamIds);
  const rt = builderState.roleTarget;
  const targetStyle = builderState.targetPlaystyle;

  return HEROES.filter((h) => {
    if (teamSet.has(h.id)) return false;
    if (roleFilter !== 'ALL') {
      if (roleFilter === 'Multi-Role') return h.role === 'Multi-Role';
      return h.roles.includes(roleFilter);
    }
    return true;
  })
    .map((candidate) => {
      const base = evaluateCandidate(candidate, {
        allyIds: builderState.teamIds,
        enemyIds: [],
        bannedSet: new Set()
      });

      let score = base.score;
      const reasons = base.reasons.filter((r) => r.kind !== 'role');
      const matchesPlaystyle = targetStyle !== 'any' && base.archetypes.includes(targetStyle);

      if (targetStyle !== 'any') {
        if (matchesPlaystyle) {
          score += 28;
          reasons.unshift({
            kind: 'archetype',
            text: `Fits ${targetStyle} target`
          });
        } else {
          score -= 14;
        }
      }

      if (candidate.role === 'Multi-Role') {
        const hasMissing = ROLES.some((r) => (counts[r] || 0) < (rt[r] ?? 0));
        if (hasMissing) {
          score += 18;
          reasons.push({ kind: 'role', text: 'Flex fills missing role target' });
        } else {
          score += 6;
          reasons.push({ kind: 'role', text: 'Flex all roles' });
        }
      } else {
        const current = counts[candidate.role] || 0;
        const target = rt[candidate.role] ?? 0;
        const modeLabel = rt.mode === 'fixed' ? 'fixed' : 'min';

        if (current < target) {
          score += current === 0 ? 22 : 16;
          reasons.push({
            kind: 'role',
            text: `Needs ${candidate.role} (${current}/${target} ${modeLabel})`
          });
        } else if (rt.mode === 'fixed' && current >= target) {
          score -= 36;
          reasons.push({
            kind: 'counter',
            text: `${candidate.role} target full (${current}/${target})`
          });
        } else {
          const otherNeeds = ROLES.some((r) => r !== candidate.role && (counts[r] || 0) < (rt[r] ?? 0));
          if (otherNeeds && builderState.teamIds.length < 6) {
            score -= 8;
          }
        }
      }

      return {
        ...base,
        score: Math.round(score),
        reasons,
        matchesPlaystyle
      };
    })
    .sort((a, b) => b.score - a.score);
}

function computeCompWarnings() {
  const total = builderState.teamIds.length;
  const counts = getTeamRoleCounts(builderState.teamIds);
  const rt = builderState.roleTarget;
  const targetStyle = builderState.targetPlaystyle;
  const modeLabel = rt.mode === 'fixed' ? 'Fixed' : 'Min';
  const targetSummary = `${modeLabel} ${rt.Vanguard}-${rt.Duelist}-${rt.Strategist}`;
  const warnings = [];

  if (rt.mode === 'fixed') {
    const sum = rt.Vanguard + rt.Duelist + rt.Strategist;
    if (sum !== 6) {
      warnings.push({
        level: 'info',
        title: `Fixed Role Total is ${sum} / 6`,
        message: 'Adjust Fixed role counts to sum to 6 for a full stack, or switch Role Target Mode to Min.',
        filterRole: null,
        examples: []
      });
    }
  }

  if (total === 0) {
    warnings.push({
      level: 'info',
      title: `Ready to Build (${targetSummary}${targetStyle !== 'any' ? ` • ${targetStyle}` : ''})`,
      message: 'Pick heroes below to see live missing-role alerts, Team-Up unlocks, and playstyle-scored recommendations.',
      filterRole: null,
      examples: []
    });
    return { counts, warnings };
  }

  const remainingSlots = Math.max(0, 6 - total);

  for (const role of ['Strategist', 'Vanguard', 'Duelist']) {
    const current = counts[role] || 0;
    const target = rt[role] ?? 0;

    if (rt.mode === 'fixed' && current > target) {
      const excess = current - target;
      warnings.push({
        level: 'danger',
        title: `Too Many ${role}s (${current} / Fixed ${target})`,
        message: `Remove ${excess} ${role}${excess > 1 ? 's' : ''} or switch Role Target Mode to Min.`,
        filterRole: null,
        examples: []
      });
      continue;
    }

    if (current < target) {
      const missing = target - current;
      const impossible = missing > remainingSlots;
      const level =
        impossible || (role === 'Strategist' && current === 0 && total >= 3) || total >= 4
          ? 'danger'
          : 'warn';
      warnings.push({
        level,
        title: `${role}s Needed (${current} / ${modeLabel} ${target})`,
        message: impossible
          ? `Only ${remainingSlots} slot${remainingSlots === 1 ? '' : 's'} left, but you still need ${missing} ${role}${missing > 1 ? 's' : ''}. Remove an off-target hero or adjust limits.`
          : `Add ${missing} more ${role}${missing > 1 ? 's' : ''} to satisfy your ${modeLabel.toLowerCase()} target of ${target}.`,
        filterRole: role,
        examples: getScoredPool(role).slice(0, 3)
      });
    }
  }

  if (targetStyle !== 'any') {
    const offStyle = [];
    let matchCount = 0;
    for (const id of builderState.teamIds) {
      const syn = getHeroSynergy(id);
      if (syn.archetypes.includes(targetStyle)) {
        matchCount += 1;
      } else {
        const hero = HERO_BY_ID[id];
        if (hero) offStyle.push(hero);
      }
    }
    if (offStyle.length > 0) {
      const styleExamples = getScoredPool('ALL')
        .filter((item) => item.matchesPlaystyle)
        .slice(0, 3);
      warnings.push({
        level: matchCount < Math.ceil(total / 2) ? 'warn' : 'info',
        title: `${targetStyle} Playstyle Fit (${matchCount}/${total} on-theme)`,
        message: `${offStyle.map((h) => h.name).join(', ')} lean outside ${targetStyle}. Consider ${targetStyle} teammates or switch target playstyle.`,
        filterRole: null,
        examples: styleExamples
      });
    }
  }

  const hasIssue = warnings.some((w) => w.level === 'danger' || w.level === 'warn');
  if (!hasIssue) {
    const teamSet = new Set(builderState.teamIds);
    const activeTUs = NORMALIZED_TEAM_UPS.filter((tu) => isTeamUpActiveForSet(tu, teamSet));
    warnings.unshift({
      level: 'good',
      title:
        total === 6
          ? `${targetStyle !== 'any' ? `${targetStyle} ` : ''}6-Hero Comp Target Met`
          : `On Track for ${targetSummary}`,
      message:
        activeTUs.length > 0
          ? `Role targets satisfied (${counts.Vanguard}-${counts.Duelist}-${counts.Strategist}) with ${activeTUs.length} active Team-Up${activeTUs.length === 1 ? '' : 's'}.`
          : `Role spread (${counts.Vanguard}-${counts.Duelist}-${counts.Strategist}) matches your ${targetSummary} target. Pair a partner to unlock Team-Ups!`,
      filterRole: null,
      examples: []
    });
  }

  return { counts, warnings };
}

function renderTargetsBar() {
  if (dom?.playstyleRow) {
    dom.playstyleRow.innerHTML = PLAYSTYLE_TARGETS.map((style) => {
      const label = style === 'any' ? 'Any' : style;
      const isActive = builderState.targetPlaystyle === style;
      return `
        <button
          type="button"
          class="filter-pill ${isActive ? 'filter-pill--active' : ''}"
          data-builder-playstyle="${escapeHtml(style)}"
        >
          ${escapeHtml(label)}
        </button>
      `;
    }).join('');

    dom.playstyleRow.querySelectorAll('[data-builder-playstyle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        builderState.targetPlaystyle = btn.dataset.builderPlaystyle;
        renderTeamBuilderView();
      });
    });
  }

  if (dom?.roleTargetControls) {
    const rt = builderState.roleTarget;
    const roleChips = ROLES.map((role) => {
      const val = rt[role] ?? 0;
      const slug = role.toLowerCase();
      return `
        <div class="role-counter role-counter--${slug}">
          <span class="role-counter__label">${escapeHtml(role)}</span>
          <div class="stepper">
            <button type="button" class="stepper__btn" data-bt-step="${escapeHtml(role)}" data-delta="-1" aria-label="Decrease ${escapeHtml(role)} target">−</button>
            <input type="number" class="stepper__input" data-bt-input="${escapeHtml(role)}" min="0" max="6" value="${val}" aria-label="${escapeHtml(role)} target count" />
            <button type="button" class="stepper__btn" data-bt-step="${escapeHtml(role)}" data-delta="1" aria-label="Increase ${escapeHtml(role)} target">+</button>
          </div>
        </div>
      `;
    }).join('');

    dom.roleTargetControls.innerHTML = `
      <div class="segmented-group" role="group" aria-label="Team Builder role mode">
        <button type="button" class="segmented-btn ${rt.mode === 'min' ? 'segmented-btn--active' : ''}" data-bt-mode="min">Min</button>
        <button type="button" class="segmented-btn ${rt.mode === 'fixed' ? 'segmented-btn--active' : ''}" data-bt-mode="fixed">Fixed</button>
      </div>
      <div class="builder-role-counters">${roleChips}</div>
      <div class="builder-role-presets">
        <button type="button" class="btn btn--subtle btn--xs" data-bt-preset="2-2-2">2-2-2</button>
        <button type="button" class="btn btn--subtle btn--xs" data-bt-preset="1-3-2">1-3-2</button>
        <button type="button" class="btn btn--subtle btn--xs" data-bt-preset="1-1-2">1-1-2</button>
      </div>
    `;

    dom.roleTargetControls.querySelectorAll('[data-bt-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        builderState.roleTarget.mode = btn.dataset.btMode;
        renderTeamBuilderView();
      });
    });

    dom.roleTargetControls.querySelectorAll('[data-bt-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const role = btn.dataset.btStep;
        const delta = Number(btn.dataset.delta) || 0;
        const next = Math.max(0, Math.min(6, (builderState.roleTarget[role] ?? 0) + delta));
        builderState.roleTarget[role] = next;
        renderTeamBuilderView();
      });
    });

    dom.roleTargetControls.querySelectorAll('[data-bt-input]').forEach((input) => {
      input.addEventListener('change', () => {
        const role = input.dataset.btInput;
        const parsed = Number.parseInt(input.value, 10);
        builderState.roleTarget[role] = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(6, parsed));
        renderTeamBuilderView();
      });
    });

    dom.roleTargetControls.querySelectorAll('[data-bt-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [v, d, s] = btn.dataset.btPreset.split('-').map(Number);
        builderState.roleTarget.Vanguard = v;
        builderState.roleTarget.Duelist = d;
        builderState.roleTarget.Strategist = s;
        renderTeamBuilderView();
      });
    });
  }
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
  const rt = builderState.roleTarget;
  const modeTag = rt.mode === 'fixed' ? 'fixed' : 'min';

  if (dom?.diagnostics) {
    dom.diagnostics.innerHTML = `
      <div class="builder-role-strip">
        <span class="summary-pill summary-pill--vanguard">Vanguard: <strong>${counts.Vanguard} / ${rt.Vanguard}</strong> <span class="summary-mode-tag">${modeTag}</span></span>
        <span class="summary-pill summary-pill--duelist">Duelist: <strong>${counts.Duelist} / ${rt.Duelist}</strong> <span class="summary-mode-tag">${modeTag}</span></span>
        <span class="summary-pill summary-pill--strategist">Strategist: <strong>${counts.Strategist} / ${rt.Strategist}</strong> <span class="summary-mode-tag">${modeTag}</span></span>
        ${counts.Flex > 0 ? `<span class="summary-pill summary-pill--gold">Flex: <strong>${counts.Flex}</strong></span>` : ''}
        ${builderState.targetPlaystyle !== 'any' ? `<span class="summary-pill summary-pill--gold">Target: <strong>${escapeHtml(builderState.targetPlaystyle)}</strong></span>` : ''}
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
    const syn = getHeroSynergy(hero.id);
    const fitsTarget =
      builderState.targetPlaystyle !== 'any' && syn.archetypes.includes(builderState.targetPlaystyle);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = [
      'ranked-hero-tile',
      inTeam ? 'ranked-hero-tile--ally' : '',
      fitsTarget && !inTeam ? 'ranked-hero-tile--style-match' : ''
    ]
      .filter(Boolean)
      .join(' ');
    btn.style.setProperty('--hero-color', meta.color);
    btn.style.setProperty('--hero-border', meta.border);
    btn.style.setProperty('--hero-bg', meta.bg);

    btn.innerHTML = `
      <div class="ranked-hero-tile__top">
        ${renderHeroPortraitHtml(hero, meta, 'ranked-hero-tile__avatar')}
        ${
          inTeam
            ? '<span class="tile-tag tile-tag--ally">IN COMP</span>'
            : fitsTarget
              ? `<span class="tile-tag tile-tag--style">${escapeHtml(builderState.targetPlaystyle)}</span>`
              : `<span class="tile-tag">${tuCount} TU</span>`
        }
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
    const text = `**Rivalry Team Comp (${builderState.teamIds.length}/6)**\n${lines.join('\n')}`;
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
  renderTargetsBar();
  renderDiagnosticsAndSynergy();
  renderHeroPicker();
  renderRecommendationsPanel();
}
