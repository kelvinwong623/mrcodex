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

let draftState = {
  bannedIds: [],
  allyIds: [],
  enemyIds: [],
  inspectedHeroId: HERO_BY_ID['deadpool'] ? 'deadpool' : HEROES[0]?.id || null,
  clickMode: 'inspect', // 'inspect' | 'ally' | 'enemy' | 'ban'
  search: '',
  roleFilter: 'ALL'
};

let dom = null;

function getDomRefs() {
  return {
    boardSummary: document.getElementById('ranked-board-summary'),
    bansList: document.getElementById('ranked-bans-list'),
    clearBansBtn: document.getElementById('ranked-clear-bans-btn'),
    allySlots: document.getElementById('ranked-ally-slots'),
    clearAllyBtn: document.getElementById('ranked-clear-ally-btn'),
    enemySlots: document.getElementById('ranked-enemy-slots'),
    clearEnemyBtn: document.getElementById('ranked-clear-enemy-btn'),
    activeTeamUpsBar: document.getElementById('ranked-active-teamups'),
    modeRow: document.getElementById('ranked-click-mode-row'),
    searchInput: document.getElementById('ranked-search-input'),
    roleFilterRow: document.getElementById('ranked-role-filter-row'),
    heroPicker: document.getElementById('ranked-hero-picker'),
    inspectorPanel: document.getElementById('ranked-inspector-panel'),
    recommendationsList: document.getElementById('ranked-recommendations-list')
  };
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

  dom.boardSummary.innerHTML = `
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
          <span class="draft-slot__badge" style="color:${meta.color}; border-color:${meta.border}; background:${meta.bg}">${escapeHtml(hero.initials)}</span>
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

  const visible = HEROES.filter((hero) => {
    if (draftState.roleFilter !== 'ALL') {
      if (draftState.roleFilter === 'Multi-Role') {
        if (hero.role !== 'Multi-Role') return false;
      } else if (!hero.roles.includes(draftState.roleFilter)) {
        return false;
      }
    }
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
    const isInspected = draftState.inspectedHeroId === hero.id;
    const tuCount = (TEAM_UPS_BY_HERO.get(hero.id) || []).length;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = [
      'ranked-hero-tile',
      isInspected ? 'ranked-hero-tile--inspected' : '',
      isBanned ? 'ranked-hero-tile--banned' : '',
      isAlly ? 'ranked-hero-tile--ally' : '',
      isEnemy ? 'ranked-hero-tile--enemy' : ''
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
    dom.inspectorPanel.innerHTML = '<div class="empty-muted">Click any hero to inspect Team-Ups and chain synergies.</div>';
    return;
  }

  const meta = ROLE_META[hero.role] || ROLE_META['Multi-Role'];
  const syn = getHeroSynergy(hero.id);
  const heroTeamUps = TEAM_UPS_BY_HERO.get(hero.id) || [];
  const bannedSet = new Set(draftState.bannedIds);
  const allySet = new Set(draftState.allyIds);
  const enemySet = new Set(draftState.enemyIds);

  const isAlly = allySet.has(hero.id);
  const isEnemy = enemySet.has(hero.id);
  const isBanned = bannedSet.has(hero.id);

  // Compute immediate chain synergy partners for this hero + current allies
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
      </div>
    </div>

    ${syn.summary ? `<p class="inspector-summary">${escapeHtml(syn.summary)}</p>` : ''}

    <div class="inspector-section">
      <h4 class="inspector-section__title">Team-Ups (${heroTeamUps.length})</h4>
      <div class="synergy-tu-list">${teamUpsHtml}</div>
    </div>

    <div class="inspector-section">
      <h4 class="inspector-section__title">Chain Synergy & Best Follow-Up Picks</h4>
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
  const bannedSet = new Set(draftState.bannedIds);
  const allySet = new Set(draftState.allyIds);
  const enemySet = new Set(draftState.enemyIds);

  if (draftState.allyIds.length >= 6) {
    dom.recommendationsList.innerHTML =
      '<div class="empty-muted">Your 6-player team is full! Remove a pick to see next recommendations.</div>';
    return;
  }

  const candidates = HEROES.filter(
    (h) => !bannedSet.has(h.id) && !allySet.has(h.id) && !enemySet.has(h.id)
  )
    .map((candidate) =>
      evaluateCandidate(candidate, {
        allyIds: draftState.allyIds,
        enemyIds: draftState.enemyIds,
        bannedSet
      })
    )
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  if (candidates.length === 0) {
    dom.recommendationsList.innerHTML = '<div class="empty-muted">No eligible heroes remaining.</div>';
    return;
  }

  dom.recommendationsList.innerHTML = candidates
    .map((item, idx) => {
      const meta = ROLE_META[item.hero.role] || ROLE_META['Multi-Role'];
      return `
        <button
          type="button"
          class="rec-card ${item.isChainPick ? 'rec-card--chain' : ''}"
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
              </div>
              <span class="rec-score-pill">Score ${item.score}</span>
            </div>
            <div class="rec-card__reasons">
              ${
                item.reasons.length > 0
                  ? item.reasons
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

export function initRankedDraftView() {
  dom = getDomRefs();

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

  renderRankedDraftView();
}

export function renderRankedDraftView() {
  if (!dom) dom = getDomRefs();
  renderBoardSummary();
  renderBansBoard();
  renderTeamSlots(dom.allySlots, draftState.allyIds, 'ally');
  renderTeamSlots(dom.enemySlots, draftState.enemyIds, 'enemy');
  renderActiveTeamUpsBar();
  renderControlsAndPicker();
  renderInspector();
  renderRecommendations();
}
