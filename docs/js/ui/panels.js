/* ==========================================================================
   Window / Carousel-tab panels. Each panel is rendered once from the shared
   section builders so the Fidget windows, Carousel tabs and full pages all
   draw from the same data and markup source.
   ========================================================================== */

import { SITE_CONFIG, RESUME_URL, CONTACT } from '../config.js';
import { BRAND_NOTE_WORDS, PROFILE_PILLS, PROFILE_INTRO, ARCHIVE_ERAS } from '../data/profile.js';
import { ALL_PROJECTS, PROJECT_FILTERS } from '../data/projects.js';
import { SKILLS_DATA } from '../data/skills.js';
import { createSphereSVG } from '../engine/spheres.js';
import {
  renderShowcasePill,
  renderBioParagraphs,
  renderExperienceTimeline,
  renderEducationCard,
  renderPhotoWall,
  renderFactCards,
  renderContactRows,
  renderResumeCta,
  renderYapBlock,
  renderResumeSections,
  renderArchiveTimeline,
  archiveEraShortLabel,
  renderProjectTiles,
  renderOrbitStageHTML
} from './sections.js';

/** Staggered word-by-word brand hover note. */
export function renderBrandNoteHTML() {
  return BRAND_NOTE_WORDS
    .map((w, i) => `<span class="w${w.hi ? ' hi' : ''}" style="transition-delay:${Math.min(i * 18, 400)}ms">${w.t}</span>`)
    .join('');
}

/** Photo-filled personal Profile drawer (opened from the brand button). */
export function renderProfileHTML() {
  const pills = PROFILE_PILLS;
  return `
    <div class="profile-frame">
      <div class="profile-sheet">
        <div class="card-scroll">
          <div class="profile-hero-row">
            <img src="${SITE_CONFIG.avatar}" alt="${SITE_CONFIG.name}" class="profile-big-avatar">
            <div class="profile-hero-text">
              <h2>Hi, I'm ${SITE_CONFIG.firstName}</h2>
              <p>${PROFILE_INTRO}</p>
              <div class="profile-pill-strip">
                <span class="profile-pill accent">${pills.role}</span>
                <span class="profile-pill">${pills.previous}</span>
                <span class="profile-pill">${pills.location}</span>
                <span class="profile-pill">${pills.school}</span>
              </div>
            </div>
          </div>

          <div class="profile-lightbox" id="profileLightbox">
            <img id="profileLightboxImg" src="" alt="">
            <div class="profile-lightbox-bar">
              <strong id="profileLightboxTitle"></strong>
              <button class="proj-detail-close" id="profileLightboxClose" type="button" aria-label="Close photo">&times;</button>
            </div>
          </div>

          <div class="profile-sec-label">Snapshots &amp; Favorites (click any photo)</div>
          ${renderPhotoWall()}

          <div class="profile-sec-label">More about me</div>
          ${renderFactCards()}

          <div class="profile-actions">
            <button class="profile-action-btn primary" type="button" data-profile-go="projects">Explore all ${ALL_PROJECTS.length} projects &rarr;</button>
            <button class="profile-action-btn" type="button" data-profile-go="resume">View Resume</button>
            <button class="profile-action-btn" type="button" data-profile-go="contact">Say Hi</button>
            <button class="profile-action-btn" type="button" data-profile-go="home">Back to Fidget playground</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderAboutHTML() {
  return `
    <div class="about-frame">
      ${renderShowcasePill({
        icon: 'DH',
        iconStyle: 'background:#fef3c7;color:#b45309;font-size:12px;font-weight:700;',
        title: `About ${SITE_CONFIG.firstName}`,
        sub: `${PROFILE_PILLS.role} · ${PROFILE_PILLS.location}`
      })}
      <div class="about-sheet">
        <div class="card-scroll">
          <div class="about-top-row">
            <div class="about-identity">
              <img src="${SITE_CONFIG.avatar}" alt="${SITE_CONFIG.name}" class="about-avatar">
              <div>
                <strong>${SITE_CONFIG.name}</strong>
                <span>AI, Data &amp; Product Engineer</span>
              </div>
            </div>
            <span class="about-loc-pill">${SITE_CONFIG.locationShort}</span>
          </div>

          <div class="about-copy">
            ${renderBioParagraphs()}
          </div>

          <h3 class="about-section-title">Experience</h3>
          ${renderExperienceTimeline()}

          ${renderEducationCard()}
        </div>
      </div>
    </div>
  `;
}

export function renderContactHTML() {
  return `
    <div class="contact-frame">
      ${renderShowcasePill({
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
        iconStyle: 'background:#f3e8ff;color:#7e22ce;',
        title: 'Say hi',
        sub: 'AI, data products &amp; cool builds'
      })}
      <div class="contact-sheet">
        <div class="card-scroll">
          <span class="contact-eyebrow">✦ Say hi</span>
          <h2 class="contact-heading">Always open to chatting about AI, data products, and cool builds.</h2>
          <p class="contact-sub">Whether you want to compare notes on AI engineering, talk product ideas, or swap side projects, my inbox is open.</p>

          ${renderContactRows()}

          ${renderResumeCta()}

          ${renderYapBlock()}
        </div>
      </div>
    </div>
  `;
}

export function renderProjectsHTML() {
  return `
    <div class="proj-workspace">
      ${renderShowcasePill({
        icon: '✦',
        iconStyle: 'background:#ccfbf1;color:#0f766e;',
        title: "Everything I've built, researched, and shipped",
        sub: `${ALL_PROJECTS.length} projects · click any tile for details`
      })}

      <div class="proj-sheet">
        <div class="proj-toolbar">
          <div class="archive-filters" role="group" aria-label="Filter projects">
            ${PROJECT_FILTERS.map((f, i) => `<button class="filter-pill${i === 0 ? ' active' : ''}" data-filter="${f.key}">${f.label}</button>`).join('\n')}
          </div>
        </div>

        <div class="proj-grid-scroll">
          <div class="proj-visual-grid">
            <div class="proj-detail-panel" data-proj-detail aria-live="polite"></div>
            ${renderProjectTiles()}
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderResumeHTML() {
  const { email, github, linkedin } = CONTACT;
  return `
    <div class="resume-frame">
      ${renderShowcasePill({
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><polyline points="14 2 14 7 19 7"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>',
        iconStyle: 'background:#dbeafe;color:#1d4ed8;',
        title: 'Resume &amp; Experience',
        sub: 'bet365 · Quizlet · CU Denver CS'
      })}
      <div class="resume-sheet">
        <div class="card-scroll">
          <div class="resume-head">
            <div>
              <h2>${SITE_CONFIG.name}</h2>
              <div class="resume-meta-links">
                <span>${SITE_CONFIG.location}</span>
                <a href="mailto:${email}">${email}</a>
                <a href="${linkedin.url}" target="_blank" rel="noopener">${linkedin.display}</a>
                <a href="${github.url}" target="_blank" rel="noopener">${github.display}</a>
              </div>
            </div>
            <a class="resume-dl-btn" href="${RESUME_URL}" target="_blank" rel="noopener">
              <span>Download PDF</span>
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 3v10M5 9l5 5 5-5"/><path d="M3 16h14"/></svg>
            </a>
          </div>
          ${renderResumeSections()}
        </div>
      </div>
    </div>
  `;
}

export function renderArchiveHTML() {
  return `
    <div class="archive-evo-frame">
      ${renderShowcasePill({
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
        iconStyle: 'background:#fce7f3;color:#be185d;',
        title: 'Portfolio Archive',
        sub: `2025 – 2026 · ${ARCHIVE_ERAS.length} iterations`
      })}
      <div class="archive-evo-sheet">
        <div class="card-scroll">
          <div class="archive-evo-header">
            <span class="archive-evo-eyebrow">✦ Portfolio Archive · 2025 – 2026</span>
            <h2>A look back on my portfolio</h2>
            <p>Every iteration of this site from a first R and Quarto starter at CU Denver to a Colorado Digital Forest to today's interactive physics playground.</p>
            <div class="archive-era-nav">
              ${ARCHIVE_ERAS.map(e => `
                <button class="archive-era-jump" type="button" data-archive-jump="${e.id}">
                  <span class="dot" style="background:${e.color};"></span>
                  <span>${archiveEraShortLabel(e)}</span>
                </button>
              `).join('')}
            </div>
          </div>

          ${renderArchiveTimeline()}
        </div>
      </div>
    </div>
  `;
}

/** Floating skill snippet card shown when an orbit sphere is selected. */
export function renderSkillSnippetHTML(skill, uidPrefix = 'snip') {
  const studiesHTML = skill.studies && skill.studies.length
    ? skill.studies.map(st => `<button class="archive-study-btn" type="button" data-open-study="${st.id}">${st.label} &rarr;</button>`).join('')
    : '';
  return `
    <div class="skill-float-inner">
      <div class="skill-float-top">
        <div class="skill-snippet-id">
          <div class="skill-snippet-orb">${createSphereSVG(skill.spec, `${uidPrefix}-${skill.id}`)}</div>
          <div>
            <h3>${skill.name}</h3>
            <div class="skill-snippet-meta">${skill.categoryLabel}</div>
          </div>
        </div>
        <button class="skill-float-close" type="button" data-skill-close aria-label="Close skill details">&times;</button>
      </div>
      <div class="skill-snippet-cols">
        <div class="skill-snippet-box">
          <div class="skill-snippet-box-lbl">Where I learned it</div>
          <p>${skill.learned}</p>
        </div>
        <div class="skill-snippet-box">
          <div class="skill-snippet-box-lbl">Where I've used it</div>
          <p>${skill.used}</p>
        </div>
      </div>
      <div class="skill-snippet-footer">
        <div class="skill-snippet-tools">
          ${skill.tools.map(t => `<span>${t}</span>`).join('')}
        </div>
        ${studiesHTML ? `<div class="skill-snippet-links">${studiesHTML}</div>` : ''}
      </div>
    </div>
  `;
}

/** Skills window / Carousel tab. instanceKey keeps each orbit's SVG ids unique. */
export function renderSkillsHTML(instanceKey = 'win') {
  return `
    <div class="skills-frame" data-skills-root="${instanceKey}">
      ${renderShowcasePill({
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-24 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(24 12 12)"/></svg>',
        iconStyle: 'background:#e0e7ff;color:#4f46e5;',
        title: 'Skills in 3D Orbit',
        sub: `${SKILLS_DATA.length} skills · drag to rotate · touch any sphere`
      })}

      <div class="skills-sheet">
        ${renderOrbitStageHTML()}
      </div>
    </div>
  `;
}
