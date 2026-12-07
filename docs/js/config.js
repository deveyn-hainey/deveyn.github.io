/* ==========================================================================
   Global site configuration: the single source of truth for identity,
   contact links, routing constants, storage keys and interaction tuning.
   ========================================================================== */

export const SITE_CONFIG = Object.freeze({
  name: 'Deveyn Hainey',
  firstName: 'Deveyn',
  role: 'AI, Data & Product Engineer',
  currentRole: 'AI Engineer',
  currentCompany: 'bet365',
  location: 'Denver, Colorado',
  locationShort: 'Denver, CO',
  avatar: 'assets/photo-grad.jpg',
  resumeUrl: 'https://drive.google.com/file/d/1IuWEKcTT-8KJ2VXFDJ4lZQZTuBIoD7Cp/view?usp=sharing',
  contact: Object.freeze({
    email: 'deveynnhainey@gmail.com',
    github: Object.freeze({
      url: 'https://github.com/deveyn-hainey',
      handle: '@deveyn-hainey',
      display: 'github.com/deveyn-hainey'
    }),
    linkedin: Object.freeze({
      url: 'https://linkedin.com/in/deveyn-hainey',
      handle: '/deveyn-hainey',
      display: 'linkedin.com/in/deveyn-hainey'
    })
  })
});

export const RESUME_URL = SITE_CONFIG.resumeUrl;
export const CONTACT = SITE_CONFIG.contact;

/** Pages that can be opened as a full-bleed page (via "Full page" buttons or a direct #hash). */
export const FULL_PAGES = new Set(['projects', 'skills', 'about', 'resume', 'archive', 'contact']);

/** Hash prefix used for case-study deep links, e.g. #work/quizlet-ai. */
export const STUDY_HASH_PREFIX = '#work/';

export const STORAGE_KEYS = Object.freeze({
  theme: 'deveyn-theme'
});

export const THEME = Object.freeze({
  defaultTheme: 'light',
  metaColor: Object.freeze({ light: '#fafafa', dark: '#111114' })
});

/** Fidget-mode playground physics (tuned feel: do not change casually). */
export const FIDGET_PHYSICS = Object.freeze({
  gravity: 1180,
  restitution: 0.56,
  substeps: 2,
  maxThrowSpeed: 1400
});

/** Scroll, wheel and drag tuning for the Carousel track and Fidget tile rail. */
export const SCROLL = Object.freeze({
  carouselArrowStep: 620,
  carouselWheelFactor: 1.35,
  carouselCardInset: 28,
  fidgetArrowStep: 340,
  fidgetWheelFactor: 1.3,
  dragThreshold: 8,
  dragReleaseDelay: 40
});

/** Selectors whose own vertical scroll wins over the Carousel's wheel-to-horizontal mapping. */
export const CAROUSEL_INNER_SCROLLERS = '.card-scroll, .proj-grid-scroll, .skills-scroll, .skill-float-inner, .ab-qz-rows, .ab-fw-tiles';

/** Elements that never start a Carousel click-and-drag. */
export const CAROUSEL_DRAG_IGNORE = 'button, a, .yap-trigger, .skills-orbit-stage';
