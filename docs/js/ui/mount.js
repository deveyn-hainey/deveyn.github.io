/* ==========================================================================
   UI mount: populates the Carousel big tabs, the Fidget tile rail and the
   Fidget-mode windows (drawers) from the shared panel renderers.
   ========================================================================== */

import { FEATURED_PROJECTS, ALL_PROJECTS } from '../data/projects.js';
import { renderArtboard } from './artboards.js';
import { renderMoneyVaultLogo, renderSignalMapLogo } from './logos.js';
import { ICONS } from './sections.js';
import {
  renderBrandNoteHTML,
  renderProfileHTML,
  renderAboutHTML,
  renderContactHTML,
  renderProjectsHTML,
  renderSkillsHTML,
  renderResumeHTML,
  renderArchiveHTML
} from './panels.js';

/** Order of the 4 highlighted projects on the Fidget rail. */
const FIDGET_HIGHLIGHT_ORDER = ['agent-office', 'coach-rules', 'quizlet-ai', 'fieldwork'];

/** Window body element id -> renderer (rendered once, in this order). */
const DRAWER_BODIES = [
  ['profileDrawerBody', renderProfileHTML],
  ['aboutDrawerBody', renderAboutHTML],
  ['projectsDrawerBody', renderProjectsHTML],
  ['skillsDrawerBody', () => renderSkillsHTML('drawer')],
  ['resumeDrawerBody', renderResumeHTML],
  ['archiveDrawerBody', renderArchiveHTML],
  ['contactDrawerBody', renderContactHTML]
];

const carouselExpandBtn = (pageId, label) => `
  <button class="drawer-expand-btn drawer-expand-light carousel-expand-btn" data-open-page="${pageId}" type="button" aria-label="Expand to full ${label} page">
    <span>Full page</span>
    ${ICONS.expand}
  </button>
`;

const carouselTab = (deckId, label, ariaLabel, bodyHTML) => `
  <section class="big-tab tab-${deckId}" data-deck-id="${deckId}" aria-label="${ariaLabel}">
    ${carouselExpandBtn(deckId, label)}
    ${bodyHTML}
  </section>`;

/** Carousel: About -> 4 full-bleed showcase tabs -> Projects -> Skills -> Resume -> Archive -> Contact. */
function renderCarouselHTML() {
  const showcaseTabsHTML = FEATURED_PROJECTS.map(p => `
    <section class="big-tab tab-showcase" data-deck-id="${p.id}" data-project="${p.id}" role="button" tabindex="0" aria-label="Open ${p.title} case study">
      ${renderArtboard(p)}
    </section>
  `).join('');

  return [
    carouselTab('about', 'About', 'About Deveyn Hainey', renderAboutHTML()),
    showcaseTabsHTML,
    carouselTab('projects', 'Projects', 'All Projects Summary', renderProjectsHTML()),
    carouselTab('skills', 'Skills', 'Skills Orbit', renderSkillsHTML('carousel')),
    carouselTab('resume', 'Resume', 'Deveyn Hainey Resume', renderResumeHTML()),
    carouselTab('archive', 'Archive', 'Portfolio Evolution Archive', renderArchiveHTML()),
    carouselTab('contact', 'Contact', 'Contact Deveyn Hainey', renderContactHTML())
  ].join('');
}

const tileBadge = (title, sub) => `
  <div class="fidget-tile-badge">
    <div>
      <strong>${title}</strong>
      <span>${sub}</span>
    </div>
    <span class="fidget-tile-arrow" aria-hidden="true">&nearr;</span>
  </div>`;

/** Fidget rail: 4 highlighted projects + 2 peekable builds + "Explore all" launcher. */
function renderFidgetTilesHTML() {
  const total = ALL_PROJECTS.length;
  const highlightedTilesHTML = FIDGET_HIGHLIGHT_ORDER
    .map(id => FEATURED_PROJECTS.find(p => p.id === id))
    .map(p => `
      <div class="fidget-tile" data-project="${p.id}" role="button" tabindex="0" aria-label="Open ${p.title} case study">
        ${renderArtboard(p)}
        ${tileBadge(p.title, p.subtitle)}
      </div>
    `).join('');

  const extraTilesHTML = `
    <div class="fidget-tile" data-fidget-extra="money" data-project="money-vault" role="button" tabindex="0" aria-label="Open Money Vault case study">
      <div class="fidget-extra-frame fe-money">
        <div class="fidget-extra-sheet">
          <span style="font-size:11px;font-weight:600;color:#059669;">AES-256-GCM · Cloudflare D1</span>
          <div class="fe-emblem-wrap">${renderMoneyVaultLogo()}</div>
          <div class="fe-pill-row">
            <span class="fe-pill mint">Zero-Knowledge</span>
            <span class="fe-pill mint">600k PBKDF2</span>
          </div>
        </div>
      </div>
      ${tileBadge('Money Vault', 'Zero-knowledge finance tracker')}
    </div>

    <div class="fidget-tile" data-fidget-extra="signal" data-project="signalmap" role="button" tabindex="0" aria-label="Open SignalMap case study">
      <div class="fidget-extra-frame fe-signal">
        <div class="fidget-extra-sheet">
          <span style="font-size:11px;font-weight:600;color:#7c3aed;">User Signals · Provenance</span>
          <div class="fe-emblem-wrap">${renderSignalMapLogo()}</div>
          <div class="fe-pill-row">
            <span class="fe-pill violet">Theme Clusters</span>
            <span class="fe-pill violet">Audit Trail</span>
          </div>
        </div>
      </div>
      ${tileBadge('SignalMap', 'Brand signal &amp; theme tracker')}
    </div>

    <div class="fidget-tile fidget-tile-all" data-fidget-extra="all" data-open-all-projects="true" role="button" tabindex="0" aria-label="Explore all ${total} projects">
      <div class="fidget-all-frame">
        <div class="fidget-all-sheet">
          <div class="fidget-all-top">
            <span class="fidget-all-dots" aria-hidden="true">
              <i style="background:#818cf8;"></i>
              <i style="background:#34d399;"></i>
              <i style="background:#fbbf24;"></i>
              <i style="background:#f472b6;"></i>
            </span>
            <span class="fidget-all-count">${total} total</span>
          </div>
          <div class="fidget-all-main">
            <strong>Explore all<br>${total} projects</strong>
            <span class="fidget-all-arrow" aria-hidden="true">&rarr;</span>
          </div>
        </div>
      </div>
    </div>
  `;

  return highlightedTilesHTML + extraTilesHTML;
}

/**
 * Render every static view once. Order matters only for the unique SVG
 * gradient ids handed out by the logo renderers.
 */
export function mountUI({ brandNoteEl, carouselTrackEl, fidgetTilesEl }) {
  if (brandNoteEl) brandNoteEl.innerHTML = renderBrandNoteHTML();
  carouselTrackEl.innerHTML = renderCarouselHTML();
  fidgetTilesEl.innerHTML = renderFidgetTilesHTML();
  for (const [id, render] of DRAWER_BODIES) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = render();
  }
}
