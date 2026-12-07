/* ==========================================================================
   Router: centralized app state + view controller.

   Navigation rules (keep these intact):
   - Top nav NEVER opens a full page directly. In Fidget mode it toggles the
     framed window (drawer); in Carousel mode it scrolls to the tab. Case-study
     nav items open their case study.
   - Full pages open only through "Full page" buttons, in-page links, or a
     direct #hash URL (#about, #projects, ...).
   - A case study opened from a full page shows "Back to <Page>" and returns
     there (button or Escape).

   Owns the lifecycle of every animated engine: the Fidget playground, the
   hero / rail friends of the active study view, and the three Skills orbits.
   ========================================================================== */

import { FULL_PAGES, STUDY_HASH_PREFIX, SCROLL } from './config.js';
import { ALL_PROJECTS, ALL_CASE_STUDIES } from './data/projects.js';
import { PhysicsPlayground } from './engine/physics.js?v=51';
import { Hero3DStage, RailFriendsStage } from './engine/hero3d.js?v=51';
import { SkillsOrbitStage } from './engine/skills3d.js?v=53';
import { renderPageHTML, renderCaseStudyHTML, BACK_LABELS, DEFAULT_BACK_LABEL } from './ui/pages.js';
import { bindActivate, wireZoomCards, wireYapAccordions, wireTocScrollSpy, wireProjectGrid } from './ui/interactions.js';

/** Mutable app state (read anywhere, written only by the router and main.js drag logic). */
export const state = {
  currentMode: 'fidget', // Main landing page is Fidget mode!
  openDrawerId: null,
  activeStudyId: null,
  activePageId: null,
  returnToPageId: null,
  didDragCarousel: false
};

/** Live engine instances (created by mountEngines / study views). */
const engines = {
  playground: null,
  activeHero3D: null,
  activeRailFriends: null,
  carouselSkillsOrbit: null,
  drawerSkillsOrbit: null,
  activePageSkillsOrbit: null
};

const els = {};
let DRAWERS = {};

export const isStudyOpen = () => !!(state.activeStudyId || state.activePageId);
export const isCaseStudyId = id => ALL_CASE_STUDIES.some(p => p.id === id);
export const hasDrawer = id => !!DRAWERS[id];

/** Cache static DOM references. Call once before anything else in the router. */
export function initRouter() {
  els.stageShell = document.getElementById('stageShell');
  els.fidgetStage = document.getElementById('fidgetStage');
  els.carouselStage = document.getElementById('carouselStage');
  els.carouselTrack = document.getElementById('carouselTrack');
  els.studyView = document.getElementById('studyView');
  els.drawerBackdrop = document.getElementById('drawerBackdrop');

  DRAWERS = {
    profile: document.getElementById('profileDrawer'),
    about: document.getElementById('aboutDrawer'),
    projects: document.getElementById('projectsDrawer'),
    skills: document.getElementById('skillsDrawer'),
    resume: document.getElementById('resumeDrawer'),
    archive: document.getElementById('archiveDrawer'),
    contact: document.getElementById('contactDrawer')
  };
}

/** Case-study links inside a Skills orbit snippet close any window first. */
const openStudyFromOrbit = id => {
  closeDrawers();
  openCaseStudy(id, true);
};

/** Create the long-lived engines once the UI markup is mounted. */
export function mountEngines({ physicsLayerEl, fidgetTilesEl }) {
  const carouselSkillsRoot = els.carouselTrack.querySelector('[data-skills-root="carousel"]');
  if (carouselSkillsRoot) {
    engines.carouselSkillsOrbit = new SkillsOrbitStage(carouselSkillsRoot, 'carousel', { onOpenStudy: openStudyFromOrbit });
  }
  const drawerSkillsRoot = document.querySelector('#skillsDrawer [data-skills-root="drawer"]');
  if (drawerSkillsRoot) {
    engines.drawerSkillsOrbit = new SkillsOrbitStage(drawerSkillsRoot, 'drawer', { onOpenStudy: openStudyFromOrbit });
  }
  engines.playground = new PhysicsPlayground(physicsLayerEl, fidgetTilesEl);
}

/** Re-measure playground obstacles (Fidget rail scrolled). */
export function syncPlaygroundObstacles() {
  if (engines.playground && state.currentMode === 'fidget') engines.playground.measureObstacles();
}

/* ---------- Modes, nav & drawers ------------------------------------------ */

export function setMode(mode) {
  if (isStudyOpen()) closeCaseStudy(true);
  closeDrawers();
  state.currentMode = mode;

  document.body.classList.toggle('view-fidget', mode === 'fidget');
  document.body.classList.toggle('view-carousel', mode === 'carousel');

  els.fidgetStage.classList.toggle('hidden', mode !== 'fidget');
  els.carouselStage.classList.toggle('active', mode === 'carousel');

  document.querySelectorAll('.mode-btn').forEach(btn => {
    const isActive = btn.dataset.mode === mode;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  if (mode === 'fidget') {
    if (engines.playground) engines.playground.start();
    if (engines.carouselSkillsOrbit) engines.carouselSkillsOrbit.stop();
    setActiveNav(null);
  } else {
    if (engines.playground) engines.playground.stop();
    if (engines.carouselSkillsOrbit) engines.carouselSkillsOrbit.start();
    updateCarouselActiveNav();
  }
}

export function setActiveNav(key) {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.nav === key);
  });
}

/** Open (or toggle closed) a framed Fidget-mode window. */
export function openDrawer(id) {
  if (state.openDrawerId === id) { closeDrawers(); return; }
  closeDrawers();
  const drawer = DRAWERS[id];
  if (!drawer) return;
  state.openDrawerId = id;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  els.drawerBackdrop.classList.add('open');
  setActiveNav(id);
  if (id === 'skills' && engines.drawerSkillsOrbit) {
    requestAnimationFrame(() => engines.drawerSkillsOrbit.start());
  }
}

export function closeDrawers() {
  Object.values(DRAWERS).forEach(d => {
    d.classList.remove('open');
    d.setAttribute('aria-hidden', 'true');
  });
  els.drawerBackdrop.classList.remove('open');
  if (engines.drawerSkillsOrbit) engines.drawerSkillsOrbit.stop();
  state.openDrawerId = null;
  if (isStudyOpen()) setActiveNav(state.activeStudyId || state.activePageId);
  else if (state.currentMode === 'fidget') setActiveNav(null);
}

export function scrollCarouselTo(id) {
  const card = els.carouselTrack.querySelector(`[data-deck-id="${id}"]`);
  if (!card) return;
  els.carouselTrack.scrollTo({ left: card.offsetLeft - SCROLL.carouselCardInset, behavior: 'smooth' });
  setActiveNav(id);
}

export function updateCarouselActiveNav() {
  if (state.currentMode !== 'carousel' || isStudyOpen()) return;
  const track = els.carouselTrack;
  const cards = Array.from(track.querySelectorAll('[data-deck-id]'));
  const anchor = track.scrollLeft + track.clientWidth * 0.25;
  let closest = cards[0];
  let minDiff = Infinity;
  for (const c of cards) {
    const diff = Math.abs(c.offsetLeft - anchor);
    if (diff < minDiff) { minDiff = diff; closest = c; }
  }
  if (closest) setActiveNav(closest.dataset.deckId);
}

/**
 * Top-nav rule: always open the preview window over the current page (or
 * scroll to the tab in Carousel mode when on the stage), never jump directly
 * to a full page.
 */
export function navigateTo(target) {
  if (isStudyOpen()) {
    if (DRAWERS[target]) { openDrawer(target); return; }
    if (isCaseStudyId(target)) { openCaseStudy(target, true); return; }
    closeCaseStudy(true);
  }
  if (state.currentMode === 'carousel') {
    scrollCarouselTo(target);
  } else if (DRAWERS[target]) {
    openDrawer(target);
  } else if (isCaseStudyId(target)) {
    openCaseStudy(target, true);
  }
}

/* ---------- Study view lifecycle (full pages + case studies) -------------- */

function destroyStudyEngines() {
  if (engines.activeHero3D) { engines.activeHero3D.destroy(); engines.activeHero3D = null; }
  if (engines.activeRailFriends) { engines.activeRailFriends.destroy(); engines.activeRailFriends = null; }
  if (engines.activePageSkillsOrbit) { engines.activePageSkillsOrbit.destroy(); engines.activePageSkillsOrbit = null; }
}

/** Shared teardown before rendering any page or case study. */
function leaveStage() {
  destroyStudyEngines();
  if (engines.carouselSkillsOrbit) engines.carouselSkillsOrbit.stop();
  closeDrawers();
}

function showStudyView(navKey) {
  if (engines.playground) engines.playground.stop();
  document.body.classList.remove('mode-stage');
  document.body.classList.add('mode-study');
  els.stageShell.classList.add('hidden');
  els.studyView.classList.add('active');
  setActiveNav(navKey);
}

/** Mount the hero friends + (desktop) rail friends for the current study view. */
function mountStudyFriends(stageKey) {
  const heroEl = document.getElementById('studyHero3D');
  const friendsEl = document.getElementById('heroFriendsLayer');
  if (heroEl && friendsEl) {
    engines.activeHero3D = new Hero3DStage(heroEl, friendsEl, stageKey);
  }
  const railFriendsEl = document.getElementById('studyRailFriends');
  if (railFriendsEl && window.innerWidth > 1024) {
    engines.activeRailFriends = new RailFriendsStage(railFriendsEl, stageKey);
  }
}

/** Back button / Escape: return to the originating full page, else close. */
export function goBack() {
  if (state.returnToPageId && FULL_PAGES.has(state.returnToPageId)) {
    openPage(state.returnToPageId, true);
  } else {
    closeCaseStudy(true);
  }
}

function wirePageSpecifics(pageId, view) {
  if (pageId === 'projects') {
    const gridEl = document.getElementById('pageProjectsGrid');
    const countEl = document.getElementById('pageProjectsCount');
    wireProjectGrid({
      gridEl,
      detailEl: document.getElementById('pageProjDetail'),
      tiles: Array.from(gridEl.querySelectorAll('.proj-tile')),
      filterEls: Array.from(view.querySelectorAll('[data-page-filter]')),
      filterKeyAttr: 'pageFilter',
      scrollToDetail: detailEl => {
        const rect = detailEl.getBoundingClientRect();
        const targetY = Math.max(0, window.scrollY + rect.top - 84);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      },
      onOpenStudy: id => openCaseStudy(id, true),
      onFilter: shown => {
        if (countEl) countEl.textContent = `Showing ${shown} of ${ALL_PROJECTS.length}`;
      }
    });
  } else if (pageId === 'skills') {
    const skillsPageRoot = view.querySelector('[data-skills-page-root]');
    if (skillsPageRoot) {
      engines.activePageSkillsOrbit = new SkillsOrbitStage(skillsPageRoot, 'fullpage', { onOpenStudy: openStudyFromOrbit });
      requestAnimationFrame(() => {
        if (engines.activePageSkillsOrbit) engines.activePageSkillsOrbit.start();
      });
    }
  } else if (pageId === 'about') {
    const sayHiBtn = document.getElementById('aboutSayHiBtn');
    if (sayHiBtn) sayHiBtn.addEventListener('click', () => openPage('contact', true));
  }
}

/** Open a full page (only from "Full page" buttons, in-page links or a #hash). */
export function openPage(pageId, pushHash = true) {
  if (!FULL_PAGES.has(pageId)) return;

  leaveStage();
  state.activeStudyId = null;
  state.activePageId = pageId;
  state.returnToPageId = null;
  showStudyView(pageId);

  const view = els.studyView;
  const stageKey = `page-${pageId}`;
  view.innerHTML = renderPageHTML(pageId);
  wirePageSpecifics(pageId, view);
  wireYapAccordions(view);

  window.scrollTo({ top: 0, behavior: 'instant' });
  if (pushHash) history.pushState({ page: pageId }, '', `#${pageId}`);

  mountStudyFriends(stageKey);
  document.getElementById('studyBackBtn').addEventListener('click', goBack);
  wireZoomCards(view);

  view.querySelectorAll('[data-open-study]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      openCaseStudy(el.dataset.openStudy, true);
    });
  });
  view.querySelectorAll('[data-open-page]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      openPage(el.dataset.openPage, true);
    });
  });

  wireTocScrollSpy(view);
}

/** Open an editorial case study (#work/<id>). */
export function openCaseStudy(id, pushHash = true) {
  const idx = ALL_CASE_STUDIES.findIndex(p => p.id === id);
  if (idx === -1) return;
  const p = ALL_CASE_STUDIES[idx];
  const next = ALL_CASE_STUDIES[(idx + 1) % ALL_CASE_STUDIES.length];

  if (state.activePageId && FULL_PAGES.has(state.activePageId)) {
    state.returnToPageId = state.activePageId;
  } else if (!state.activeStudyId) {
    state.returnToPageId = null;
  }

  leaveStage();
  state.activePageId = null;
  state.activeStudyId = id;
  showStudyView(id);

  const backLabel = BACK_LABELS[state.returnToPageId] || DEFAULT_BACK_LABEL;
  const view = els.studyView;
  view.innerHTML = renderCaseStudyHTML(p, next, backLabel);

  window.scrollTo({ top: 0, behavior: 'instant' });
  if (pushHash) history.pushState({ study: id }, '', `${STUDY_HASH_PREFIX}${id}`);

  mountStudyFriends(p.id);
  document.getElementById('studyBackBtn').addEventListener('click', goBack);
  wireZoomCards(view);
  bindActivate(document.getElementById('studyNextBtn'), () => openCaseStudy(next.id, true));
  wireTocScrollSpy(view);
}

/** Leave any full page / case study and return to the active mode's stage. */
export function closeCaseStudy(updateHash = true) {
  if (!isStudyOpen()) return;
  destroyStudyEngines();
  state.activeStudyId = null;
  state.activePageId = null;
  state.returnToPageId = null;
  els.studyView.classList.remove('active');
  els.studyView.innerHTML = '';
  els.stageShell.classList.remove('hidden');
  document.body.classList.remove('mode-study');
  document.body.classList.add('mode-stage');
  if (updateHash && (location.hash.startsWith(STUDY_HASH_PREFIX) || FULL_PAGES.has(location.hash.slice(1)))) {
    history.pushState({}, '', location.pathname);
  }
  if (state.currentMode === 'fidget') {
    if (engines.playground) engines.playground.start();
    setActiveNav(null);
  } else {
    if (engines.carouselSkillsOrbit) engines.carouselSkillsOrbit.start();
    updateCarouselActiveNav();
  }
}

/* ---------- Hash routing -------------------------------------------------- */

export function handleHash() {
  const hash = location.hash;
  if (FULL_PAGES.has(hash.slice(1))) {
    openPage(hash.slice(1), false);
    return;
  }
  if (hash.startsWith(STUDY_HASH_PREFIX)) {
    const id = hash.slice(STUDY_HASH_PREFIX.length);
    if (isCaseStudyId(id)) { openCaseStudy(id, false); return; }
  }
  if (isStudyOpen()) closeCaseStudy(false);
}

/** Listen for hash changes and route the initial URL (landing in Fidget mode). */
export function startRouting() {
  window.addEventListener('hashchange', handleHash);
  setMode('fidget');
  const hash = location.hash;
  if (hash.startsWith(STUDY_HASH_PREFIX) || FULL_PAGES.has(hash.slice(1))) handleHash();
}
