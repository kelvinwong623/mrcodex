import { HEROES, HERO_BY_ID, ROLES, ROLE_META } from '../data/heroes.js';
import { PATCH_NOTES } from '../data/patchNotes.js';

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

function normalizeChangeType(rawType) {
  const t = String(rawType || '').trim().toLowerCase();
  if (t.includes('buff')) return 'buff';
  if (t.includes('nerf')) return 'nerf';
  return 'adjustment';
}

function resolveHero(heroId, heroName, roleFallback) {
  const byId = heroId ? HERO_BY_ID[heroId] || HERO_BY_ID[slugify(heroId)] : null;
  if (byId) return byId;
  if (heroName) {
    const bySlug = HERO_BY_ID[slugify(heroName)];
    if (bySlug) return bySlug;
    const lower = heroName.toLowerCase();
    const byName = HEROES.find((h) => h.name.toLowerCase() === lower);
    if (byName) return byName;
  }
  const name = heroName || heroId || 'Unknown Hero';
  const role = ROLE_META[roleFallback] ? roleFallback : 'Duelist';
  return {
    id: slugify(name),
    name,
    role,
    roles: [role],
    initials: name.slice(0, 2).toUpperCase()
  };
}

function normalizeDiffItem(rawDiff, fallbackType) {
  if (!rawDiff || typeof rawDiff !== 'object') {
    return {
      ability: '',
      stat: 'Update',
      type: fallbackType || 'adjustment',
      previous: '—',
      next: String(rawDiff ?? '—'),
      note: ''
    };
  }
  const type = normalizeChangeType(rawDiff.type ?? rawDiff.changeType ?? rawDiff.category ?? fallbackType);
  const rawPrev =
    rawDiff.previousValue ??
    rawDiff.previous ??
    rawDiff.prev ??
    rawDiff.old ??
    rawDiff.before ??
    rawDiff.from;
  const rawNext =
    rawDiff.newValue ??
    rawDiff.new ??
    rawDiff.next ??
    rawDiff.current ??
    rawDiff.after ??
    rawDiff.to;

  const previous = rawPrev === null || rawPrev === undefined || rawPrev === '' ? 'Baseline / N/A' : String(rawPrev);
  const next = rawNext === null || rawNext === undefined || rawNext === '' ? '—' : String(rawNext);

  return {
    ability: String(rawDiff.ability ?? rawDiff.skill ?? rawDiff.section ?? ''),
    stat: String(rawDiff.stat ?? rawDiff.attribute ?? rawDiff.field ?? rawDiff.label ?? 'Balance Change'),
    type,
    previous,
    next,
    note: String(rawDiff.note ?? rawDiff.reason ?? rawDiff.description ?? rawDiff.details ?? rawDiff.summary ?? '')
  };
}

function normalizeHeroChanges(rawChanges) {
  if (!Array.isArray(rawChanges)) return [];
  const grouped = new Map();

  for (const entry of rawChanges) {
    if (!entry || typeof entry !== 'object') continue;
    const hero = resolveHero(entry.heroId ?? entry.id, entry.heroName ?? entry.hero ?? entry.name, entry.role);
    const entryType = normalizeChangeType(entry.changeType ?? entry.type ?? entry.status);

    let diffs = [];
    const rawDiffList = entry.diffs ?? entry.changes ?? entry.details ?? entry.updates;
    const hasDirectDiff =
      entry.previousValue !== undefined ||
      entry.newValue !== undefined ||
      entry.previous !== undefined ||
      entry.prev !== undefined ||
      entry.old !== undefined ||
      entry.before !== undefined ||
      entry.new !== undefined ||
      entry.next !== undefined ||
      entry.after !== undefined;

    if (Array.isArray(rawDiffList) && rawDiffList.length > 0) {
      diffs = rawDiffList.map((d) => normalizeDiffItem(d, entryType));
    } else if (hasDirectDiff) {
      diffs = [normalizeDiffItem(entry, entryType)];
    } else if (entry.summary || entry.description || entry.note) {
      diffs = [
        {
          ability: String(entry.ability ?? ''),
          stat: 'Summary',
          type: entryType,
          previous: 'Previous Patch',
          next: String(entry.summary ?? entry.description ?? entry.note),
          note: ''
        }
      ];
    }

    if (!grouped.has(hero.id)) {
      grouped.set(hero.id, {
        hero,
        summary: hasDirectDiff ? '' : String(entry.summary ?? entry.overview ?? ''),
        changeTypes: new Set(),
        diffs: []
      });
    }

    const bucket = grouped.get(hero.id);
    if (!hasDirectDiff && !bucket.summary && entry.summary) {
      bucket.summary = String(entry.summary);
    }
    for (const d of diffs) {
      bucket.changeTypes.add(d.type);
      bucket.diffs.push(d);
    }
    if (diffs.length === 0) {
      bucket.changeTypes.add(entryType);
    }
  }

  return Array.from(grouped.values()).map((item) => {
    const types = [...item.changeTypes];
    const primaryType = types.length === 1 ? types[0] : 'adjustment';
    return {
      hero: item.hero,
      summary: item.summary,
      types,
      primaryType,
      diffs: item.diffs
    };
  });
}

function normalizePatches(rawSource) {
  let rawList = [];
  let explicitCurrentVersion = null;

  if (Array.isArray(rawSource)) {
    rawList = rawSource;
  } else if (rawSource && typeof rawSource === 'object') {
    explicitCurrentVersion = rawSource.currentVersion ?? rawSource.currentId ?? null;
    if (Array.isArray(rawSource.patches)) {
      rawList = rawSource.patches;
    } else if (Array.isArray(rawSource.history)) {
      rawList = rawSource.history;
    } else if (rawSource.current) {
      rawList = [rawSource.current, ...(Array.isArray(rawSource.previous) ? rawSource.previous : [])];
    }
  }

  const patches = rawList
    .filter((p) => p && typeof p === 'object')
    .map((p, idx) => {
      const version = String(p.version ?? p.id ?? `Patch ${idx + 1}`);
      const id = String(p.id ?? slugify(version) ?? `patch-${idx}`);
      const heroChanges = normalizeHeroChanges(
        p.heroChanges ?? p.changes ?? p.updates ?? p.entries ?? p.diffs ?? []
      );
      const highlights = Array.isArray(p.highlights)
        ? p.highlights.map(String)
        : Array.isArray(p.summary)
          ? p.summary.map(String)
          : p.summary
            ? [String(p.summary)]
            : [];

      return {
        id,
        version,
        title: String(p.title ?? p.name ?? version),
        date: String(p.date ?? p.releaseDate ?? ''),
        isCurrent: Boolean(
          p.isCurrent ??
            p.current ??
            (explicitCurrentVersion && (id === explicitCurrentVersion || version === explicitCurrentVersion))
        ),
        highlights,
        heroChanges
      };
    });

  if (patches.length > 0 && !patches.some((p) => p.isCurrent)) {
    patches[0].isCurrent = true;
  }

  return patches;
}

const NORMALIZED_PATCHES = normalizePatches(PATCH_NOTES);
const CURRENT_PATCH = NORMALIZED_PATCHES.find((p) => p.isCurrent) || NORMALIZED_PATCHES[0] || null;

let patchState = {
  mode: 'current', // 'current' | 'all'
  selectedPatchId: 'ALL_VERSIONS', // 'ALL_VERSIONS' or specific patch id when in 'all' mode
  typeFilter: 'ALL', // 'ALL' | 'buff' | 'nerf' | 'adjustment'
  roleFilter: 'ALL', // 'ALL' | 'Vanguard' | 'Duelist' | 'Strategist' | 'Multi-Role'
  search: ''
};

let dom = null;

function getDomRefs() {
  return {
    modeCurrentBtn: document.getElementById('patch-mode-current-btn'),
    modeAllBtn: document.getElementById('patch-mode-all-btn'),
    versionList: document.getElementById('patch-version-list'),
    typeFilterRow: document.getElementById('patch-type-filter-row'),
    roleFilterRow: document.getElementById('patch-role-filter-row'),
    searchInput: document.getElementById('patch-search-input'),
    notesList: document.getElementById('patch-notes-list'),
    statsBanner: document.getElementById('patch-stats-summary')
  };
}

function getTypeLabel(type) {
  if (type === 'buff') return 'Buff';
  if (type === 'nerf') return 'Nerf';
  return 'Adjustment';
}

function getTypeBadgeClass(type) {
  if (type === 'buff') return 'diff-badge--buff';
  if (type === 'nerf') return 'diff-badge--nerf';
  return 'diff-badge--adjust';
}

function filterPatchChanges(heroChanges) {
  const q = patchState.search.trim().toLowerCase();

  return heroChanges
    .map((hc) => {
      if (patchState.roleFilter !== 'ALL') {
        if (patchState.roleFilter === 'Multi-Role') {
          if (hc.hero.role !== 'Multi-Role') return null;
        } else if (!hc.hero.roles.includes(patchState.roleFilter)) {
          return null;
        }
      }

      if (q) {
        const diffText = hc.diffs
          .map((d) => `${d.ability} ${d.stat} ${d.previous} ${d.next} ${d.note}`)
          .join(' ')
          .toLowerCase();
        if (!hc.hero.name.toLowerCase().includes(q) && !diffText.includes(q)) {
          return null;
        }
      }

      const filteredDiffs =
        patchState.typeFilter === 'ALL'
          ? hc.diffs
          : hc.diffs.filter((d) => d.type === patchState.typeFilter);

      if (patchState.typeFilter !== 'ALL' && filteredDiffs.length === 0) {
        return null;
      }

      return {
        ...hc,
        diffs: filteredDiffs
      };
    })
    .filter(Boolean);
}

function renderModeToggle() {
  if (dom.modeCurrentBtn) {
    dom.modeCurrentBtn.classList.toggle('btn--active-mode', patchState.mode === 'current');
    dom.modeCurrentBtn.setAttribute('aria-pressed', String(patchState.mode === 'current'));
  }
  if (dom.modeAllBtn) {
    dom.modeAllBtn.classList.toggle('btn--active-mode', patchState.mode === 'all');
    dom.modeAllBtn.setAttribute('aria-pressed', String(patchState.mode === 'all'));
  }
}

function renderVersionSelector() {
  if (!dom.versionList) return;
  if (NORMALIZED_PATCHES.length === 0) {
    dom.versionList.innerHTML = '<div class="empty-muted">No patch versions available.</div>';
    return;
  }

  if (patchState.mode === 'current' && CURRENT_PATCH) {
    dom.versionList.innerHTML = `
      <button type="button" class="patch-version-pill patch-version-pill--active" data-patch-id="${escapeHtml(CURRENT_PATCH.id)}">
        <span class="patch-version-pill__tag">LIVE</span>
        <span>${escapeHtml(CURRENT_PATCH.version)}</span>
        ${CURRENT_PATCH.date ? `<span class="patch-version-pill__date">${escapeHtml(CURRENT_PATCH.date)}</span>` : ''}
      </button>
    `;
    return;
  }

  const pills = [
    {
      id: 'ALL_VERSIONS',
      label: `All Patches (${NORMALIZED_PATCHES.length})`,
      date: '',
      isCurrent: false
    },
    ...NORMALIZED_PATCHES.map((p) => ({
      id: p.id,
      label: p.version,
      date: p.date,
      isCurrent: p.isCurrent
    }))
  ];

  dom.versionList.innerHTML = pills
    .map(
      (pill) => `
      <button
        type="button"
        class="patch-version-pill ${patchState.selectedPatchId === pill.id ? 'patch-version-pill--active' : ''}"
        data-patch-id="${escapeHtml(pill.id)}"
      >
        ${pill.isCurrent ? '<span class="patch-version-pill__tag">LIVE</span>' : ''}
        <span>${escapeHtml(pill.label)}</span>
        ${pill.date ? `<span class="patch-version-pill__date">${escapeHtml(pill.date)}</span>` : ''}
      </button>
    `
    )
    .join('');

  dom.versionList.querySelectorAll('[data-patch-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      patchState.selectedPatchId = btn.dataset.patchId;
      renderPatchNotesView();
    });
  });
}

function renderFilterBars() {
  if (dom.typeFilterRow) {
    const types = [
      { key: 'ALL', label: 'All Changes' },
      { key: 'buff', label: '▲ Buffs' },
      { key: 'nerf', label: '▼ Nerfs' },
      { key: 'adjustment', label: '◆ Adjustments' }
    ];
    dom.typeFilterRow.innerHTML = types
      .map(
        (t) => `
        <button
          type="button"
          class="filter-pill ${patchState.typeFilter === t.key ? 'filter-pill--active' : ''} ${t.key !== 'ALL' ? `filter-pill--${t.key}` : ''}"
          data-patch-type="${t.key}"
        >
          ${escapeHtml(t.label)}
        </button>
      `
      )
      .join('');

    dom.typeFilterRow.querySelectorAll('[data-patch-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        patchState.typeFilter = btn.dataset.patchType;
        renderPatchNotesView();
      });
    });
  }

  if (dom.roleFilterRow) {
    const roles = [
      { key: 'ALL', label: 'All Roles' },
      ...ROLES.map((r) => ({ key: r, label: r })),
      { key: 'Multi-Role', label: 'Multi-Role' }
    ];
    dom.roleFilterRow.innerHTML = roles
      .map(
        (r) => `
        <button
          type="button"
          class="filter-pill ${patchState.roleFilter === r.key ? 'filter-pill--active' : ''}"
          data-patch-role="${escapeHtml(r.key)}"
        >
          ${escapeHtml(r.label)}
        </button>
      `
      )
      .join('');

    dom.roleFilterRow.querySelectorAll('[data-patch-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        patchState.roleFilter = btn.dataset.patchRole;
        renderPatchNotesView();
      });
    });
  }
}

function renderPatchCards() {
  if (!dom.notesList) return;

  if (NORMALIZED_PATCHES.length === 0) {
    dom.notesList.innerHTML = `
      <div class="codex-fallback-box">
        <strong>No patch notes loaded yet</strong>
        <p>Patch notes data will appear here once <code>data/patchNotes.js</code> is populated.</p>
      </div>
    `;
    if (dom.statsBanner) dom.statsBanner.innerHTML = '';
    return;
  }

  const targetPatches =
    patchState.mode === 'current'
      ? CURRENT_PATCH
        ? [CURRENT_PATCH]
        : []
      : patchState.selectedPatchId === 'ALL_VERSIONS'
        ? NORMALIZED_PATCHES
        : NORMALIZED_PATCHES.filter((p) => p.id === patchState.selectedPatchId);

  let totalBuffs = 0;
  let totalNerfs = 0;
  let totalAdjusts = 0;
  let totalHeroCards = 0;

  const patchSectionsHtml = targetPatches
    .map((patch) => {
      const filteredHeroes = filterPatchChanges(patch.heroChanges);
      totalHeroCards += filteredHeroes.length;

      let patchBuffs = 0;
      let patchNerfs = 0;
      let patchAdjusts = 0;

      for (const hc of filteredHeroes) {
        for (const d of hc.diffs) {
          if (d.type === 'buff') patchBuffs += 1;
          else if (d.type === 'nerf') patchNerfs += 1;
          else patchAdjusts += 1;
        }
      }

      totalBuffs += patchBuffs;
      totalNerfs += patchNerfs;
      totalAdjusts += patchAdjusts;

      const heroCardsHtml =
        filteredHeroes.length > 0
          ? filteredHeroes
              .map((hc) => {
                const meta = ROLE_META[hc.hero.role] || ROLE_META['Multi-Role'];
                const uniqueTypes = [...new Set(hc.diffs.map((d) => d.type))];

                return `
                  <article class="patch-hero-card" style="--hero-color:${meta.color}; --hero-border:${meta.border}; --hero-bg:${meta.bg}">
                    <div class="patch-hero-card__head">
                      <div class="patch-hero-card__identity">
                        <span class="patch-hero-emblem" style="color:${meta.color}; border-color:${meta.border}; background:${meta.bg}">
                          ${escapeHtml(hc.hero.initials)}
                        </span>
                        <div>
                          <div class="patch-hero-card__title-row">
                            <h4 class="patch-hero-card__name">${escapeHtml(hc.hero.name)}</h4>
                            <span class="role-tag" style="color:${meta.color}; border-color:${meta.border}; background:${meta.bg}">
                              ${escapeHtml(hc.hero.role)}
                            </span>
                          </div>
                          ${hc.summary ? `<p class="patch-hero-card__summary">${escapeHtml(hc.summary)}</p>` : ''}
                        </div>
                      </div>
                      <div class="patch-hero-card__badges">
                        ${uniqueTypes
                          .map(
                            (t) =>
                              `<span class="diff-badge ${getTypeBadgeClass(t)}">${escapeHtml(getTypeLabel(t))}</span>`
                          )
                          .join('')}
                      </div>
                    </div>

                    <div class="patch-diff-list">
                      ${hc.diffs
                        .map(
                          (diff) => `
                          <div class="patch-diff-row">
                            <div class="patch-diff-row__meta">
                              <span class="diff-badge diff-badge--sm ${getTypeBadgeClass(diff.type)}">${escapeHtml(getTypeLabel(diff.type))}</span>
                              ${diff.ability ? `<span class="patch-diff-ability">${escapeHtml(diff.ability)}</span>` : ''}
                              <span class="patch-diff-stat">${escapeHtml(diff.stat)}</span>
                            </div>
                            <div class="patch-diff-values">
                              <div class="diff-box diff-box--prev">
                                <span class="diff-box__label">Previous</span>
                                <span class="diff-box__val">${escapeHtml(diff.previous)}</span>
                              </div>
                              <span class="diff-arrow" aria-hidden="true">→</span>
                              <div class="diff-box diff-box--new diff-box--${diff.type}">
                                <span class="diff-box__label">New</span>
                                <span class="diff-box__val">${escapeHtml(diff.next)}</span>
                              </div>
                            </div>
                            ${diff.note ? `<div class="patch-diff-note">${escapeHtml(diff.note)}</div>` : ''}
                          </div>
                        `
                        )
                        .join('')}
                    </div>
                  </article>
                `;
              })
              .join('')
          : '<div class="empty-muted">No hero changes in this patch match your active filters.</div>';

      return `
        <section class="patch-release-section">
          <div class="patch-release-header">
            <div>
              <div class="patch-release-title-row">
                <span class="patch-version-chip">${escapeHtml(patch.version)}</span>
                ${patch.isCurrent ? '<span class="patch-live-chip">Current Patch</span>' : ''}
                ${patch.date ? `<span class="patch-date-text">${escapeHtml(patch.date)}</span>` : ''}
              </div>
              <h3 class="patch-release-title">${escapeHtml(patch.title)}</h3>
              ${
                patch.highlights.length > 0
                  ? `<ul class="patch-highlights">${patch.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
                  : ''
              }
            </div>
            <div class="patch-release-counts">
              <span class="diff-badge diff-badge--buff">▲ ${patchBuffs} Buffs</span>
              <span class="diff-badge diff-badge--nerf">▼ ${patchNerfs} Nerfs</span>
              <span class="diff-badge diff-badge--adjust">◆ ${patchAdjusts} Adjust</span>
            </div>
          </div>
          <div class="patch-hero-grid">
            ${heroCardsHtml}
          </div>
        </section>
      `;
    })
    .join('');

  if (dom.statsBanner) {
    dom.statsBanner.innerHTML = `
      <span class="summary-pill">Hero Updates Shown: <strong>${totalHeroCards}</strong></span>
      <span class="summary-pill summary-pill--strategist">Buffs: <strong>${totalBuffs}</strong></span>
      <span class="summary-pill summary-pill--duelist">Nerfs: <strong>${totalNerfs}</strong></span>
      <span class="summary-pill summary-pill--vanguard">Adjustments: <strong>${totalAdjusts}</strong></span>
    `;
  }

  dom.notesList.innerHTML =
    patchSectionsHtml || '<div class="empty-muted">No patch notes match the current filters.</div>';
}

export function initPatchNotesView() {
  dom = getDomRefs();

  if (dom.modeCurrentBtn) {
    dom.modeCurrentBtn.addEventListener('click', () => {
      patchState.mode = 'current';
      renderPatchNotesView();
    });
  }

  if (dom.modeAllBtn) {
    dom.modeAllBtn.addEventListener('click', () => {
      patchState.mode = 'all';
      renderPatchNotesView();
    });
  }

  if (dom.searchInput) {
    dom.searchInput.addEventListener('input', (e) => {
      patchState.search = e.target.value;
      renderPatchNotesView();
    });
  }

  renderPatchNotesView();
}

export function renderPatchNotesView() {
  if (!dom) dom = getDomRefs();
  renderModeToggle();
  renderVersionSelector();
  renderFilterBars();
  renderPatchCards();
}
