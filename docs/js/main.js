/* ==========================================================================
   Deveyn Hainey · Portfolio bootstrapper
   Theme -> lightbox -> router -> UI mount -> interaction wiring ->
   engines -> hash routing. Native ES modules, zero build step.
   ========================================================================== */

import { STORAGE_KEYS, THEME, SCROLL, CAROUSEL_INNER_SCROLLERS, CAROUSEL_DRAG_IGNORE } from './config.js?v=53';
import { ALL_PROJECTS } from './data/projects.js';
import { initLightbox, closeShotLightbox, isShotLightboxOpen } from './ui/lightbox.js';
import { mountUI } from './ui/mount.js';
import { bindActivate, wireZoomCards, wireYapAccordions, wireProjectGrid } from './ui/interactions.js';
import {
  state,
  initRouter,
  mountEngines,
  startRouting,
  setMode,
  openDrawer,
  closeDrawers,
  scrollCarouselTo,
  updateCarouselActiveNav,
  navigateTo,
  openPage,
  openCaseStudy,
  closeCaseStudy,
  goBack,
  isStudyOpen,
  syncPlaygroundObstacles
} from './router.js?v=53';

const carouselTrackEl = document.getElementById('carouselTrack');
const fidgetTilesEl = document.getElementById('fidgetTiles');
const isActivateKey = e => e.key === 'Enter' || e.key === ' ';
const draggedCarousel = () => state.didDragCarousel;

/* ---------- Theme ---------------------------------------------------------- */

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? THEME.metaColor.dark : THEME.metaColor.light);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function initTheme() {
  applyTheme(localStorage.getItem(STORAGE_KEYS.theme) || THEME.defaultTheme);
  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
}

/* ---------- Interactions inside mounted windows / tabs --------------------- */

function wireProfileLightbox(root) {
  const lb = root.querySelector('#profileLightbox');
  const lbImg = root.querySelector('#profileLightboxImg');
  const lbTitle = root.querySelector('#profileLightboxTitle');
  const lbClose = root.querySelector('#profileLightboxClose');
  if (!(lb && lbImg && lbTitle && lbClose)) return;

  root.querySelectorAll('.profile-polaroid').forEach(card => {
    bindActivate(card, () => {
      const img = card.querySelector('img');
      const title = card.querySelector('strong');
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbTitle.textContent = title ? title.textContent : '';
      lb.classList.add('open');
      lb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
  lbClose.addEventListener('click', () => lb.classList.remove('open'));
}

function wireProjectWorkspaces(root) {
  root.querySelectorAll('.proj-workspace').forEach(ws => {
    const scrollEl = ws.querySelector('.proj-grid-scroll');
    wireProjectGrid({
      gridEl: ws.querySelector('.proj-visual-grid'),
      detailEl: ws.querySelector('[data-proj-detail]'),
      tiles: Array.from(ws.querySelectorAll('.proj-tile')),
      filterEls: Array.from(ws.querySelectorAll('.filter-pill')),
      filterKeyAttr: 'filter',
      shouldIgnore: draggedCarousel,
      scrollToDetail: detailEl => {
        const delta = detailEl.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top;
        const targetTop = Math.max(0, scrollEl.scrollTop + delta - 18);
        scrollEl.scrollTo({ top: targetTop, behavior: 'smooth' });
      },
      onOpenStudy: id => {
        closeDrawers();
        openCaseStudy(id);
      }
    });
  });
}

function wireDynamicInteractions(root) {
  // Open case study from showcase tabs & fidget tiles
  root.querySelectorAll('[data-project]').forEach(el => {
    bindActivate(el, () => {
      if (draggedCarousel()) return;
      openCaseStudy(el.dataset.project);
    });
  });

  // Inline study links inside About / Projects / Resume
  root.querySelectorAll('[data-open-study]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      closeDrawers();
      openCaseStudy(el.dataset.openStudy);
    });
  });

  // "Full page" expand buttons: the ONLY way (besides a direct #hash) to open a full page
  root.querySelectorAll('[data-open-page]').forEach(el => {
    const openPg = e => {
      if (draggedCarousel()) return;
      e.preventDefault();
      e.stopPropagation();
      closeDrawers();
      openPage(el.dataset.openPage, true);
    };
    el.addEventListener('click', openPg);
    el.addEventListener('keydown', e => {
      if (isActivateKey(e)) openPg(e);
    });
  });

  // "Explore all projects" rail tile -> Projects window (expandable to full page)
  root.querySelectorAll('[data-open-all-projects]').forEach(el => {
    bindActivate(el, () => {
      if (draggedCarousel()) return;
      openDrawer('projects');
    });
  });

  root.querySelectorAll('[data-open-proj-title]').forEach(el => {
    bindActivate(el, () => {
      const title = el.dataset.openProjTitle;
      openDrawer('projects');
      const idx = ALL_PROJECTS.findIndex(p => p.title === title);
      if (idx >= 0) {
        setTimeout(() => {
          const tile = document.querySelector(`#projectsDrawer .proj-tile[data-proj-idx="${idx}"]`);
          if (tile) tile.click();
        }, 180);
      }
    });
  });

  // Profile photo lightbox + quick navigation buttons
  wireProfileLightbox(root);
  root.querySelectorAll('[data-profile-go]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dest = btn.dataset.profileGo;
      closeDrawers();
      if (dest === 'home') setMode('fidget');
      else if (isStudyOpen() || state.currentMode !== 'carousel') openDrawer(dest);
      else scrollCarouselTo(dest);
    });
  });

  // Contact "Happy to yap about" accordions
  wireYapAccordions(root);

  // Portfolio Archive era jump buttons + click-to-expand screenshots
  root.querySelectorAll('[data-archive-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sheet = btn.closest('.archive-evo-sheet');
      if (!sheet) return;
      const target = sheet.querySelector(`[data-era-id="${btn.dataset.archiveJump}"]`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  wireZoomCards(root, { selector: '.archive-era-shot[data-zoom-src]', shouldIgnore: draggedCarousel });

  // Projects workspace filters & tile click-to-inspect
  wireProjectWorkspaces(root);
}

/* ---------- Global chrome: nav, modes, keyboard, wheel & drag -------------- */

function wireChrome() {
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  // Clicking "Deveyn Hainey" opens the photo-filled Personal Profile preview right over the current page
  document.getElementById('brandBtn').addEventListener('click', () => {
    openDrawer('profile');
  });

  // Top nav: windows in Fidget mode, tab scrolling in Carousel mode (never full pages)
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => navigateTo(item.dataset.nav));
  });

  // Fidget banner: Projects window + highlighted tile rail scrolling
  document.getElementById('fidgetSeeAllBtn').addEventListener('click', () => openDrawer('projects'));
  document.getElementById('fidgetScrollLeft').addEventListener('click', () => {
    fidgetTilesEl.scrollBy({ left: -SCROLL.fidgetArrowStep, behavior: 'smooth' });
  });
  document.getElementById('fidgetScrollRight').addEventListener('click', () => {
    fidgetTilesEl.scrollBy({ left: SCROLL.fidgetArrowStep, behavior: 'smooth' });
  });

  // Keep physics collisions in sync while the Fidget tile rail scrolls
  fidgetTilesEl.addEventListener('scroll', syncPlaygroundObstacles, { passive: true });

  // Mouse wheel / trackpad anywhere on the Fidget stage scrolls the highlighted project rail
  const fidgetStageEl = document.getElementById('fidgetStage');
  fidgetStageEl.addEventListener('wheel', e => {
    if (state.currentMode !== 'fidget' || state.openDrawerId || isStudyOpen()) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      fidgetTilesEl.scrollLeft += e.deltaY * SCROLL.fidgetWheelFactor;
    } else if (!e.target.closest('#fidgetTiles') && Math.abs(e.deltaX) > 0) {
      e.preventDefault();
      fidgetTilesEl.scrollLeft += e.deltaX;
    }
  }, { passive: false });

  // Mouse click-and-drag horizontal scroll on the Fidget tile rail (touch uses native momentum)
  let fidgetDragging = false;
  let fidgetStartX = 0;
  let fidgetStartScroll = 0;

  fidgetTilesEl.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    fidgetDragging = true;
    state.didDragCarousel = false;
    fidgetStartX = e.clientX;
    fidgetStartScroll = fidgetTilesEl.scrollLeft;
    fidgetTilesEl.classList.add('dragging');
  });

  window.addEventListener('pointermove', e => {
    if (!fidgetDragging) return;
    const delta = e.clientX - fidgetStartX;
    if (Math.abs(delta) > SCROLL.dragThreshold) state.didDragCarousel = true;
    fidgetTilesEl.scrollLeft = fidgetStartScroll - delta;
  });

  const endFidgetDrag = () => {
    if (!fidgetDragging) return;
    fidgetDragging = false;
    fidgetTilesEl.classList.remove('dragging');
    setTimeout(() => { state.didDragCarousel = false; }, SCROLL.dragReleaseDelay);
  };
  window.addEventListener('pointerup', endFidgetDrag);
  window.addEventListener('pointercancel', endFidgetDrag);

  // Windows close on backdrop / close buttons
  document.getElementById('drawerBackdrop').addEventListener('click', closeDrawers);
  document.querySelectorAll('[data-close-drawer]').forEach(btn => btn.addEventListener('click', closeDrawers));

  // Escape: lightbox -> window -> back to originating page -> close study view
  window.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (isShotLightboxOpen()) closeShotLightbox();
    else if (state.openDrawerId) closeDrawers();
    else if (isStudyOpen()) goBack();
  });

  // Carousel prev/next arrows
  document.getElementById('carouselPrev').addEventListener('click', () => {
    carouselTrackEl.scrollBy({ left: -SCROLL.carouselArrowStep, behavior: 'smooth' });
  });
  document.getElementById('carouselNext').addEventListener('click', () => {
    carouselTrackEl.scrollBy({ left: SCROLL.carouselArrowStep, behavior: 'smooth' });
  });

  // Carousel vertical wheel -> horizontal scroll (tall cards keep their own scroll)
  carouselTrackEl.addEventListener('wheel', e => {
    if (state.currentMode !== 'carousel') return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const scrollBox = e.target.closest(CAROUSEL_INNER_SCROLLERS);
    if (scrollBox) {
      const canDown = scrollBox.scrollTop + scrollBox.clientHeight < scrollBox.scrollHeight - 2;
      const canUp = scrollBox.scrollTop > 2;
      if ((e.deltaY > 0 && canDown) || (e.deltaY < 0 && canUp)) return;
    }
    e.preventDefault();
    carouselTrackEl.scrollLeft += e.deltaY * SCROLL.carouselWheelFactor;
  }, { passive: false });

  // Carousel click-and-drag horizontal scroll for mouse only (touch uses native iOS momentum)
  let isDragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;

  carouselTrackEl.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (e.target.closest(CAROUSEL_DRAG_IGNORE)) return;
    isDragging = true;
    state.didDragCarousel = false;
    dragStartX = e.clientX;
    dragStartScroll = carouselTrackEl.scrollLeft;
    carouselTrackEl.classList.add('dragging');
  });

  window.addEventListener('pointermove', e => {
    if (!isDragging) return;
    const delta = e.clientX - dragStartX;
    if (Math.abs(delta) > SCROLL.dragThreshold) state.didDragCarousel = true;
    carouselTrackEl.scrollLeft = dragStartScroll - delta;
  });

  const endCarouselDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    carouselTrackEl.classList.remove('dragging');
    setTimeout(() => { state.didDragCarousel = false; }, SCROLL.dragReleaseDelay);
  };
  window.addEventListener('pointerup', endCarouselDrag);
  window.addEventListener('pointercancel', endCarouselDrag);

  carouselTrackEl.addEventListener('scroll', updateCarouselActiveNav, { passive: true });
}

/* ---------- Boot ----------------------------------------------------------- */

initTheme();
initLightbox();
initRouter();
mountUI({ brandNoteEl: document.getElementById('brandNote'), carouselTrackEl, fidgetTilesEl });
wireDynamicInteractions(document);
wireChrome();
mountEngines({ physicsLayerEl: document.getElementById('physicsLayer'), fidgetTilesEl });
startRouting();
