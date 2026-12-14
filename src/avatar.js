import { HERO_PORTRAITS } from '../data/heroPortraits.js';

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Returns HTML for a hero's verified portrait image with an automatic fallback
 * to the styled initials badge if the image cannot load.
 */
export function renderHeroPortraitHtml(hero, roleMeta, className = 'hero-emblem') {
  const url = hero ? HERO_PORTRAITS[hero.id] : null;
  const initials = escapeAttr(hero?.initials || '?');
  const name = escapeAttr(hero?.name || 'Hero');
  const color = roleMeta?.color || '#38bdf8';
  const border = roleMeta?.border || 'rgba(56, 189, 248, 0.45)';
  const bg = roleMeta?.bg || 'rgba(56, 189, 248, 0.14)';

  if (!url) {
    return `<div class="${className}" style="color:${color}; border-color:${border}; background:${bg}">${initials}</div>`;
  }

  return `
    <div class="${className} ${className}--has-img" style="color:${color}; border-color:${border}; background:${bg}">
      <img
        src="${escapeAttr(url)}"
        alt="${name}"
        class="hero-portrait-img"
        loading="lazy"
        onerror="this.style.display='none'; if (this.nextElementSibling) this.nextElementSibling.style.display='flex';"
      />
      <span class="hero-portrait-fallback" style="display:none">${initials}</span>
    </div>
  `;
}
