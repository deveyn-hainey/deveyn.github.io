/* ==========================================================================
   Full-page and case-study templates. Every page shares one study rail and
   one 3D hero shell, and its body is assembled from ui/sections.js so the
   full pages never duplicate window markup.
   ========================================================================== */

import { SITE_CONFIG, RESUME_URL, CONTACT } from '../config.js';
import { PROFILE_PILLS, ABOUT_TAGLINE, ARCHIVE_ERAS } from '../data/profile.js';
import { ALL_PROJECTS, ALL_CASE_STUDIES, PROJECT_FILTERS } from '../data/projects.js';
import { SKILL_FILTERS } from '../data/skills.js';
import { renderHero3DSculpture } from '../engine/hero3d.js';
import { renderArtboard } from './artboards.js';
import {
  renderBioParagraphs,
  renderExperienceTimeline,
  renderEducationCard,
  renderPhotoWall,
  renderFactCards,
  renderContactRows,
  renderResumeCta,
  renderYapBlock,
  renderResumeSections,
  renderCaseStudyChips,
  renderArchiveTimeline,
  archiveEraShortLabel,
  renderProjectTiles,
  renderStudyShotCard,
  renderOrbitStageHTML
} from './sections.js';

/** Back-button labels when a case study was opened from a full page. */
export const BACK_LABELS = {
  projects: '&larr; Back to Projects',
  skills: '&larr; Back to Skills',
  about: '&larr; Back to About',
  resume: '&larr; Back to Resume',
  archive: '&larr; Back to Archive',
  contact: '&larr; Back to Contact'
};
export const DEFAULT_BACK_LABEL = '&larr; Back';

/** Hero gradients for the full pages. */
const PAGE_HERO_BG = {
  projects: 'linear-gradient(145deg, #0f766e 0%, #0284c7 52%, #4f46e5 100%)',
  about: 'linear-gradient(145deg, #d97706 0%, #f59e0b 48%, #ec4899 100%)',
  resume: 'linear-gradient(145deg, #1d4ed8 0%, #3b82f6 52%, #6366f1 100%)',
  archive: 'linear-gradient(145deg, #4f46e5 0%, #9333ea 52%, #ec4899 100%)',
  contact: 'linear-gradient(145deg, #6366f1 0%, #a855f7 52%, #ec4899 100%)'
};

/* ---------- Shared shell -------------------------------------------------- */

const tocLink = (s, i) => `<a href="#sec-${s.id}" class="${i === 0 ? 'active' : ''}" data-toc="${s.id}">${s.label}</a>`;

/** Left rail: back button, TOC, optional CTA and the tossable rail friends. */
function renderStudyRail({ backLabel = DEFAULT_BACK_LABEL, tocLabel, tocHTML, ctaHTML = '' }) {
  return `
    <aside class="study-rail">
      <button class="study-back" id="studyBackBtn" type="button">${backLabel}</button>
      <nav class="study-toc" aria-label="${tocLabel}">
        ${tocHTML}
      </nav>
      ${ctaHTML}
      <div class="study-rail-friends-wrap">
        <div class="study-rail-friends" id="studyRailFriends" aria-hidden="true"></div>
        <span class="study-rail-hint">tap or toss friends</span>
      </div>
    </aside>`;
}

/** Tilting 3D hero with sculpture + hero friends layer. */
function renderStudyHero({ bg, fg = '#ffffff', sculptureKey, contentHTML, contentStyle = '' }) {
  return `
    <div class="study-hero-wrap">
      <header class="study-hero" id="studyHero3D" style="background:${bg};color:${fg};">
        <div class="hero-3d-grid" aria-hidden="true"></div>
        <div class="hero-3d-orb o1" aria-hidden="true"></div>
        <div class="hero-3d-orb o2" aria-hidden="true"></div>
        ${renderHero3DSculpture(sculptureKey)}
        <div class="hero-friends-layer" id="heroFriendsLayer" aria-hidden="true"></div>
        <div class="study-hero-content"${contentStyle ? ` style="${contentStyle}"` : ''}>
          ${contentHTML}
        </div>
        <span class="hero-friends-hint">move cursor · grab or tap a friend</span>
      </header>
    </div>`;
}

function renderShell({ shellClass = '', shellAttrs = '', rail, mainHTML }) {
  return `
    <div class="study-shell${shellClass ? ` ${shellClass}` : ''}"${shellAttrs}>
      ${renderStudyRail(rail)}
      <div class="study-main">
        ${mainHTML}
      </div>
    </div>
  `;
}

/* ---------- Full pages ---------------------------------------------------- */

function renderProjectsPage() {
  const total = ALL_PROJECTS.length;
  return renderShell({
    shellClass: 'study-shell-wide',
    rail: {
      tocLabel: 'Filter projects',
      tocHTML: PROJECT_FILTERS.map((f, i) => `<a href="#projects" class="${i === 0 ? 'active' : ''}" data-page-filter="${f.key}">${f.label}</a>`).join('')
    },
    mainHTML: `
      ${renderStudyHero({
        bg: PAGE_HERO_BG.projects,
        sculptureKey: 'page-projects',
        contentHTML: `
          <span class="study-hero-tag">Portfolio Index · 2020 – 2026</span>
          <h1>Everything I've built, researched, and shipped</h1>
          <p class="study-hero-sub">${total} projects across production ML, computer vision, 3D interactive worlds, zero-knowledge security, and applied research, including ${ALL_CASE_STUDIES.length} full case studies.</p>`
      })}

      <div class="page-projects-bar">
        <div class="archive-filters" role="group" aria-label="Filter projects">
          ${PROJECT_FILTERS.map((f, i) => `<button class="filter-pill${i === 0 ? ' active' : ''}" type="button" data-page-filter="${f.key}">${f.label}</button>`).join('')}
        </div>
        <span class="page-projects-count" id="pageProjectsCount">Showing ${total} of ${total}</span>
      </div>

      <div class="page-projects-grid" id="pageProjectsGrid">
        <div class="proj-detail-panel" id="pageProjDetail" aria-live="polite"></div>
        ${renderProjectTiles()}
      </div>`
  });
}

function renderSkillsPage() {
  return renderShell({
    shellClass: 'study-shell-wide',
    shellAttrs: ' data-skills-page-root',
    rail: {
      tocLabel: 'Filter orbiting skills',
      tocHTML: SKILL_FILTERS.map((f, i) => `<a href="#skills" class="${i === 0 ? 'active' : ''}" data-skill-filter="${f.key}">${f.label}</a>`).join('')
    },
    mainHTML: renderOrbitStageHTML({ fullStage: true })
  });
}

function renderAboutPage() {
  const toc = [
    { id: 'story', label: 'My Story' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education & Certs' },
    { id: 'snapshots', label: 'Snapshots' },
    { id: 'more', label: 'More About Me' }
  ];
  const pills = PROFILE_PILLS;
  return renderShell({
    shellClass: 'study-shell-page',
    rail: { tocLabel: 'About sections', tocHTML: toc.map(tocLink).join('') },
    mainHTML: `
      ${renderStudyHero({
        bg: PAGE_HERO_BG.about,
        sculptureKey: 'page-about',
        contentStyle: 'max-width:640px;',
        contentHTML: `
          <div class="page-about-hero-row">
            <img src="${SITE_CONFIG.avatar}" alt="${SITE_CONFIG.name}" class="page-about-avatar">
            <div>
              <span class="study-hero-tag">About · ${SITE_CONFIG.location}</span>
              <h1 style="margin-bottom:8px;">Hi, I'm ${SITE_CONFIG.firstName}</h1>
              <p class="study-hero-sub" style="margin-bottom:0;">${ABOUT_TAGLINE}</p>
            </div>
          </div>
          <div class="page-about-pills">
            ${[pills.role, pills.previous, pills.school, pills.location].map(t => `<span class="page-about-pill">${t}</span>`).join('\n')}
          </div>`
      })}

      <section class="study-section" id="sec-story">
        <h2>My Story</h2>
        <div class="page-surface-card page-about-copy">
          ${renderBioParagraphs({ page: true })}
          <div class="page-quick-links">
            <button class="profile-action-btn primary" type="button" data-open-page="projects">Explore all ${ALL_PROJECTS.length} projects &rarr;</button>
            <button class="profile-action-btn" type="button" data-open-page="resume">View full Resume &rarr;</button>
            <button class="profile-action-btn" type="button" id="aboutSayHiBtn">Say Hi</button>
          </div>
        </div>
      </section>

      <section class="study-section" id="sec-experience">
        <h2>Experience</h2>
        <div class="page-surface-card">
          ${renderExperienceTimeline({ detailed: true })}
        </div>
      </section>

      <section class="study-section" id="sec-education">
        <h2>Education &amp; Certifications</h2>
        ${renderEducationCard({ page: true })}
      </section>

      <section class="study-section" id="sec-snapshots">
        <h2>Snapshots &amp; Favorites</h2>
        <p>A few moments from Colorado trails, coastal trips, CU Denver graduation, and presenting research. Click any photo to expand.</p>
        ${renderPhotoWall({ page: true })}
      </section>

      <section class="study-section" id="sec-more">
        <h2>More About Me</h2>
        ${renderFactCards()}
      </section>`
  });
}

function renderResumePage() {
  const { email, github, linkedin } = CONTACT;
  const toc = [
    { id: 'experience', label: 'Work Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills & Certs' },
    { id: 'studies', label: 'Case Studies' }
  ];
  return renderShell({
    shellClass: 'study-shell-page',
    rail: {
      tocLabel: 'Resume sections',
      tocHTML: toc.map(tocLink).join(''),
      ctaHTML: `<a class="study-rail-cta" href="${RESUME_URL}" target="_blank" rel="noopener">Download PDF &nearr;</a>`
    },
    mainHTML: `
      ${renderStudyHero({
        bg: PAGE_HERO_BG.resume,
        sculptureKey: 'page-resume',
        contentHTML: `
          <span class="study-hero-tag">Resume · Updated 2026</span>
          <h1>${SITE_CONFIG.name}</h1>
          <p class="study-hero-sub">AI, Data &amp; Product Engineer · ${SITE_CONFIG.location} · AI Engineer at bet365, previously Quizlet &amp; CU Denver CS.</p>
          <div class="study-hero-actions">
            <a class="study-action-btn" href="${RESUME_URL}" target="_blank" rel="noopener">Download PDF &nearr;</a>
            <a class="study-action-btn ghost" href="mailto:${email}">Email</a>
            <a class="study-action-btn ghost" href="${linkedin.url}" target="_blank" rel="noopener">LinkedIn &nearr;</a>
            <a class="study-action-btn ghost" href="${github.url}" target="_blank" rel="noopener">GitHub &nearr;</a>
          </div>`
      })}

      <div class="page-resume-sheet">
        ${renderResumeSections({ page: true })}

        <section class="res-sec study-section" id="sec-studies" style="margin-bottom:0;">
          <div class="res-sec-label">Deep-Dive Case Studies (${ALL_CASE_STUDIES.length})</div>
          <p style="font-size:14px;color:var(--text-secondary);margin-bottom:6px;">Jump straight into detailed write-ups, architecture breakdowns, and live visuals.</p>
          ${renderCaseStudyChips()}
        </section>
      </div>`
  });
}

function renderArchivePage() {
  return renderShell({
    shellClass: 'study-shell-page',
    rail: {
      tocLabel: 'Archive eras',
      tocHTML: ARCHIVE_ERAS.map((e, i) => tocLink({ id: e.id, label: archiveEraShortLabel(e) }, i)).join('')
    },
    mainHTML: `
      ${renderStudyHero({
        bg: PAGE_HERO_BG.archive,
        sculptureKey: 'page-archive',
        contentHTML: `
          <span class="study-hero-tag">Portfolio Archive · 2025 – 2026</span>
          <h1>A look back on my portfolio</h1>
          <p class="study-hero-sub">Every iteration of this site from a first R and Quarto starter at CU Denver to a Colorado Digital Forest to today's interactive physics playground.</p>`
      })}

      <div class="page-surface-card">
        ${renderArchiveTimeline({ page: true })}
      </div>`
  });
}

function renderContactPage() {
  const toc = [
    { id: 'reach', label: 'Get in Touch' },
    { id: 'yap', label: 'Happy to Yap About' }
  ];
  return renderShell({
    shellClass: 'study-shell-page',
    rail: { tocLabel: 'Contact sections', tocHTML: toc.map(tocLink).join('') },
    mainHTML: `
      ${renderStudyHero({
        bg: PAGE_HERO_BG.contact,
        sculptureKey: 'page-contact',
        contentHTML: `
          <span class="study-hero-tag">Say Hi · ${SITE_CONFIG.location}</span>
          <h1>Always open to chatting about AI, data products, and cool builds.</h1>
          <p class="study-hero-sub">Whether you want to compare notes on AI engineering, talk product ideas, or swap side projects, my inbox is open.</p>`
      })}

      <section class="study-section" id="sec-reach">
        <div class="page-surface-card">
          ${renderContactRows({ page: true })}
          ${renderResumeCta()}
        </div>
      </section>

      <section class="study-section" id="sec-yap">
        <div class="page-surface-card">
          ${renderYapBlock({ page: true })}
        </div>
      </section>`
  });
}

const PAGE_RENDERERS = {
  projects: renderProjectsPage,
  skills: renderSkillsPage,
  about: renderAboutPage,
  resume: renderResumePage,
  archive: renderArchivePage,
  contact: renderContactPage
};

/** Full-page markup for one of FULL_PAGES. */
export function renderPageHTML(pageId) {
  const render = PAGE_RENDERERS[pageId];
  return render ? render() : '';
}

/* ---------- Case studies -------------------------------------------------- */

function renderStudySectionMedia(p, sIdx) {
  const shots = p.shots || [];
  const shotGroup = list => (list.length === 1
    ? renderStudyShotCard(list[0])
    : `<div class="study-shot-grid">${list.map(renderStudyShotCard).join('')}</div>`);

  if (sIdx === 0) {
    if (shots.length > 0) return renderStudyShotCard(shots[0]);
    return `
      <div class="study-visual-box">
        <div class="study-visual-frame">${renderArtboard(p)}</div>
        <div class="study-visual-cap"><span>${p.title} · ${p.subtitle}</span></div>
      </div>`;
  }
  if (sIdx === 1 && shots.length > 1) return shotGroup(shots.length >= 4 ? shots.slice(1, 3) : shots.slice(1));
  if (sIdx === 2 && shots.length >= 4) return shotGroup(shots.slice(3));
  return '';
}

/**
 * Editorial case-study markup.
 * @param {object} p          Case study from ALL_CASE_STUDIES
 * @param {object} next       The following case study ("Next project")
 * @param {string} backLabel  Back-button label (depends on where it was opened from)
 */
export function renderCaseStudyHTML(p, next, backLabel = DEFAULT_BACK_LABEL) {
  const linksHTML = p.links.length
    ? `<div class="study-hero-actions">${p.links.map(l => `
        <a class="study-action-btn ${l.primary ? '' : 'ghost'}" href="${l.href}" target="_blank" rel="noopener">${l.label} &nearr;</a>
      `).join('')}</div>`
    : '';

  const metricsHTML = p.metrics.length
    ? `<div class="study-metrics">${p.metrics.map(m => `
        <div class="study-metric"><span class="study-metric-val">${m.val}</span><span class="study-metric-lbl">${m.lbl}</span></div>
      `).join('')}</div>`
    : '';

  const sectionsHTML = p.sections.map((s, sIdx) => `
      <section class="study-section" id="sec-${s.id}">
        <h2>${s.heading}</h2>
        ${s.paragraphs.map(par => `<p>${par}</p>`).join('')}
        ${renderStudySectionMedia(p, sIdx)}
        ${s.bullets ? `<ul class="study-bullets">${s.bullets.map(b => `<li>${b}</li>`).join('')}</ul>` : ''}
      </section>
    `).join('');

  return renderShell({
    rail: {
      backLabel,
      tocLabel: 'Case study sections',
      tocHTML: p.sections.map((s, i) => tocLink({ id: s.id, label: s.toc }, i)).join('')
    },
    mainHTML: `
      ${renderStudyHero({
        bg: p.heroBg,
        fg: p.heroFg,
        sculptureKey: p.id,
        contentHTML: `
          <span class="study-hero-tag">${p.heroTag}</span>
          <h1>${p.heroHeadline}</h1>
          <p class="study-hero-sub">${p.heroSub}</p>
          ${linksHTML}`
      })}
      <div class="study-meta-grid">
        ${p.meta.map(([k, v]) => `<div class="study-meta-key">${k}</div><div class="study-meta-val">${v}</div>`).join('')}
      </div>
      ${metricsHTML}
      ${sectionsHTML}
      <div class="study-next" id="studyNextBtn" role="button" tabindex="0">
        <div><span>Next project</span><strong>${next.title}</strong></div>
        <span style="font-size:20px;">&rarr;</span>
      </div>`
  });
}
