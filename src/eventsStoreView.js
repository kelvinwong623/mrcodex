import { LIVE_GAME_INFO } from '../data/liveEventsStore.js';
import { escapeHtml } from './synergyEngine.js';

let eventsState = {
  eventStatusFilter: 'ALL',
  storeCategoryFilter: 'ALL',
  storeSearch: ''
};

let dom = null;

function getDomRefs() {
  return {
    banner: document.getElementById('events-season-banner'),
    trackerRow: document.getElementById('events-tracker-row'),
    statusFilterRow: document.getElementById('events-status-filter-row'),
    eventsList: document.getElementById('events-cards-list'),
    storeSearchInput: document.getElementById('store-search-input'),
    storeCatRow: document.getElementById('store-category-filter-row'),
    storeGrid: document.getElementById('store-items-grid')
  };
}

function renderBannerAndTrackers() {
  const info = LIVE_GAME_INFO || {};
  if (dom?.banner) {
    dom.banner.innerHTML = `
      <div class="events-banner__content">
        <span class="patch-live-pill">LIVE INTEL</span>
        <h2 class="events-banner__title">${escapeHtml(info.seasonHeadline || 'Season Events & Store Rotation')}</h2>
      </div>
      <span class="pool-pill">Updated ${escapeHtml(info.lastUpdated || '2026-12-14')}</span>
    `;
  }

  if (dom?.trackerRow) {
    const links = [
      ...(Array.isArray(info.trackerLinks) ? info.trackerLinks : []),
      { label: 'RivalsVision (Win Rates & Meta)', url: 'https://rivalsvision.com' }
    ];
    dom.trackerRow.innerHTML = links
      .map(
        (lnk) => `
        <a
          href="${escapeHtml(lnk.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="tracker-link-chip"
        >
          <span>↗</span>
          <span>${escapeHtml(lnk.label)}</span>
        </a>
      `
      )
      .join('');
  }
}

function renderEventsSection() {
  const events = Array.isArray(LIVE_GAME_INFO?.events) ? LIVE_GAME_INFO.events : [];
  if (dom?.statusFilterRow) {
    const statuses = ['ALL', 'Active', 'Upcoming', 'Seasonal'];
    dom.statusFilterRow.innerHTML = statuses
      .map((s) => {
        const count = s === 'ALL' ? events.length : events.filter((e) => e.status === s).length;
        return `
          <button
            type="button"
            class="filter-pill ${eventsState.eventStatusFilter === s ? 'filter-pill--active' : ''}"
            data-event-status="${escapeHtml(s)}"
          >
            ${s === 'ALL' ? 'All Events' : escapeHtml(s)} (${count})
          </button>
        `;
      })
      .join('');

    dom.statusFilterRow.querySelectorAll('[data-event-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        eventsState.eventStatusFilter = btn.dataset.eventStatus;
        renderEventsSection();
      });
    });
  }

  if (!dom?.eventsList) return;
  const filtered = events.filter(
    (ev) => eventsState.eventStatusFilter === 'ALL' || ev.status === eventsState.eventStatusFilter
  );

  if (filtered.length === 0) {
    dom.eventsList.innerHTML = '<div class="empty-muted">No events match this status filter.</div>';
    return;
  }

  dom.eventsList.innerHTML = filtered
    .map((ev) => {
      const statusSlug = String(ev.status || 'Seasonal').toLowerCase();
      return `
        <article class="event-card">
          <div class="event-card__head">
            <div>
              <h3 class="event-card__title">${escapeHtml(ev.title)}</h3>
              <span class="event-card__dates">${escapeHtml(ev.dates)}</span>
            </div>
            <span class="event-status-badge event-status-badge--${escapeHtml(statusSlug)}">${escapeHtml(ev.status)}</span>
          </div>
          <p class="event-card__summary">${escapeHtml(ev.summary)}</p>
          ${
            ev.rewards
              ? `<div class="event-card__rewards"><strong>Rewards:</strong> ${escapeHtml(ev.rewards)}</div>`
              : ''
          }
          ${
            ev.sourceUrl
              ? `<div class="event-card__footer">
                  <a href="${escapeHtml(ev.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--subtle btn--xs">
                    Source Details ↗
                  </a>
                </div>`
              : ''
          }
        </article>
      `;
    })
    .join('');
}

function renderStoreSection() {
  const items = Array.isArray(LIVE_GAME_INFO?.storeItems) ? LIVE_GAME_INFO.storeItems : [];
  if (dom?.storeCatRow) {
    const cats = ['ALL', 'Bundle', 'Costume', 'Battle Pass', 'Sale'];
    dom.storeCatRow.innerHTML = cats
      .map((c) => {
        const count = c === 'ALL' ? items.length : items.filter((it) => it.category === c).length;
        return `
          <button
            type="button"
            class="filter-pill ${eventsState.storeCategoryFilter === c ? 'filter-pill--active' : ''}"
            data-store-cat="${escapeHtml(c)}"
          >
            ${c === 'ALL' ? 'All Store' : escapeHtml(c)} (${count})
          </button>
        `;
      })
      .join('');

    dom.storeCatRow.querySelectorAll('[data-store-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        eventsState.storeCategoryFilter = btn.dataset.storeCat;
        renderStoreSection();
      });
    });
  }

  if (!dom?.storeGrid) return;
  const q = eventsState.storeSearch.trim().toLowerCase();
  const filtered = items.filter((it) => {
    if (eventsState.storeCategoryFilter !== 'ALL' && it.category !== eventsState.storeCategoryFilter) {
      return false;
    }
    if (q) {
      const hay = `${it.name} ${it.heroName} ${it.category} ${it.availability}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    dom.storeGrid.innerHTML = '<div class="empty-muted">No store bundles or sales match your filter.</div>';
    return;
  }

  dom.storeGrid.innerHTML = filtered
    .map(
      (it) => `
      <article class="store-card ${it.discount ? 'store-card--sale' : ''}">
        <div class="store-card__top">
          <span class="store-cat-pill">${escapeHtml(it.category)}</span>
          ${it.discount ? `<span class="store-discount-pill">${escapeHtml(it.discount)}</span>` : ''}
        </div>
        <h3 class="store-card__name">${escapeHtml(it.name)}</h3>
        <div class="store-card__hero">${escapeHtml(it.heroName)}</div>
        <div class="store-card__price-row">
          <span class="store-price-tag">${escapeHtml(it.price)}</span>
          ${
            it.sourceUrl
              ? `<a href="${escapeHtml(it.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--subtle btn--xs">Check Shop ↗</a>`
              : ''
          }
        </div>
        <div class="store-card__avail">${escapeHtml(it.availability)}</div>
      </article>
    `
    )
    .join('');
}

export function initEventsStoreView() {
  dom = getDomRefs();

  dom.storeSearchInput?.addEventListener('input', (e) => {
    eventsState.storeSearch = e.target.value;
    renderStoreSection();
  });

  renderEventsStoreView();
}

export function renderEventsStoreView() {
  if (!dom) dom = getDomRefs();
  renderBannerAndTrackers();
  renderEventsSection();
  renderStoreSection();
}
