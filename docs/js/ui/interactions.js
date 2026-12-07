/* ==========================================================================
   Reusable DOM interaction helpers. Everything here is router-agnostic:
   navigation side effects are passed in as callbacks so this module never
   imports the router (no circular imports).
   ========================================================================== */

import { openShotLightbox } from './lightbox.js';
import { renderProjectDetailHTML } from './sections.js';
import { ALL_PROJECTS } from '../data/projects.js';

const isActivateKey = e => e.key === 'Enter' || e.key === ' ';

/** Click + Enter/Space activation for role="button" elements. */
export function bindActivate(el, handler) {
  el.addEventListener('click', () => handler());
  el.addEventListener('keydown', e => {
    if (isActivateKey(e)) { e.preventDefault(); handler(); }
  });
}

/**
 * Wire every [data-zoom-src] card under root to the screenshot lightbox.
 * @param {ParentNode} root
 * @param {{ selector?: string, shouldIgnore?: () => boolean }} [opts]
 */
export function wireZoomCards(root, { selector = '[data-zoom-src]', shouldIgnore = () => false } = {}) {
  root.querySelectorAll(selector).forEach(card => {
    bindActivate(card, () => {
      if (shouldIgnore()) return;
      openShotLightbox(card.dataset.zoomSrc, card.dataset.zoomCap, card.dataset.zoomType);
    });
  });
}

/** "Happy to yap about" accordions. */
export function wireYapAccordions(root) {
  root.querySelectorAll('.yap-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.yap-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

/** Smooth-scroll TOC links plus IntersectionObserver scroll-spy for study views. */
export function wireTocScrollSpy(root) {
  const tocLinks = root.querySelectorAll('.study-toc a[data-toc]');
  if (!tocLinks.length) return;

  tocLinks.forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById(`sec-${a.dataset.toc}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const secId = entry.target.id.replace('sec-', '');
        tocLinks.forEach(a => a.classList.toggle('active', a.dataset.toc === secId));
      }
    }
  }, { rootMargin: '-18% 0px -65% 0px' });

  root.querySelectorAll('.study-section').forEach(sec => observer.observe(sec));
}

/**
 * Projects grid: filters + click-to-inspect detail panel inserted directly
 * above the clicked tile's row. Shared by the Projects window/tab and the
 * full Projects page.
 *
 * @param {object} o
 * @param {HTMLElement} o.gridEl        Grid containing the tiles
 * @param {HTMLElement} o.detailEl      Detail panel element (moved within the grid)
 * @param {HTMLElement[]} o.tiles       .proj-tile elements
 * @param {HTMLElement[]} o.filterEls   Filter controls
 * @param {string} o.filterKeyAttr      dataset key holding the filter value
 * @param {(detailEl: HTMLElement) => void} o.scrollToDetail
 * @param {(studyId: string) => void} o.onOpenStudy
 * @param {() => boolean} [o.shouldIgnore]  e.g. suppress clicks right after a Carousel drag
 * @param {(shown: number) => void} [o.onFilter]
 */
export function wireProjectGrid({ gridEl, detailEl, tiles, filterEls, filterKeyAttr, scrollToDetail, onOpenStudy, shouldIgnore = () => false, onFilter }) {
  let openIdx = null;

  function closeDetail() {
    openIdx = null;
    detailEl.classList.remove('open');
    tiles.forEach(t => t.classList.remove('selected'));
  }

  function showDetail(idx, clickedTile) {
    if (openIdx === idx && detailEl.classList.contains('open')) {
      closeDetail();
      return;
    }
    const p = ALL_PROJECTS[idx];
    if (!p) return;
    openIdx = idx;
    tiles.forEach(t => t.classList.toggle('selected', Number(t.dataset.projIdx) === idx));

    // Insert the full-width detail panel directly above the row of the clicked tile
    const visibleTiles = tiles.filter(t => !t.classList.contains('hidden-filter'));
    const vPos = visibleTiles.indexOf(clickedTile);
    const colTracks = getComputedStyle(gridEl).gridTemplateColumns.trim().split(/\s+/).length || 3;
    const rowStartIdx = vPos >= 0 ? Math.floor(vPos / colTracks) * colTracks : 0;
    const anchorTile = visibleTiles[rowStartIdx] || gridEl.firstChild;
    gridEl.insertBefore(detailEl, anchorTile);

    const thumb = clickedTile ? clickedTile.querySelector('.proj-thumb') : null;
    const palClass = thumb ? Array.from(thumb.classList).find(c => c.startsWith('pt-')) : 'pt-indigo';
    detailEl.className = `proj-detail-panel open pal-${palClass || 'pt-indigo'}`;
    detailEl.innerHTML = renderProjectDetailHTML(p);

    requestAnimationFrame(() => scrollToDetail(detailEl));

    detailEl.querySelector('.proj-detail-close').addEventListener('click', closeDetail);
    wireZoomCards(detailEl);

    const studyBtn = detailEl.querySelector('[data-open-study]');
    if (studyBtn) {
      studyBtn.addEventListener('click', e => {
        e.preventDefault();
        onOpenStudy(studyBtn.dataset.openStudy);
      });
    }
  }

  tiles.forEach(tile => {
    bindActivate(tile, () => {
      if (shouldIgnore()) return;
      showDetail(Number(tile.dataset.projIdx), tile);
    });
  });

  function applyFilter(filterKey) {
    closeDetail();
    filterEls.forEach(el => el.classList.toggle('active', el.dataset[filterKeyAttr] === filterKey));
    let shown = 0;
    tiles.forEach(tile => {
      const match =
        filterKey === 'all' ||
        (filterKey === 'studies' && tile.dataset.hasStudy === 'true') ||
        (filterKey === 'featured' && tile.dataset.featured === 'true') ||
        tile.dataset.category === filterKey;
      tile.classList.toggle('hidden-filter', !match);
      if (match) shown++;
    });
    if (onFilter) onFilter(shown);
  }

  filterEls.forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      applyFilter(el.dataset[filterKeyAttr]);
    });
  });
}
