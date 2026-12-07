/* ==========================================================================
   Shared section builders: ONE rendering source for every block that
   appears in more than one place (windows, Carousel tabs, Profile drawer,
   full pages and case studies). Each builder takes a small options object
   for the variant differences instead of copy-pasting markup.
   ========================================================================== */

import { RESUME_URL, CONTACT } from '../config.js';
import {
  ABOUT_BIO,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  CERTIFICATIONS,
  SKILLS_SUMMARY,
  PROFILE_PHOTOS,
  MORE_ABOUT_ME,
  YAP_TOPICS,
  ARCHIVE_ERAS
} from '../data/profile.js';
import { ALL_PROJECTS, ALL_CASE_STUDIES } from '../data/projects.js';
import { SKILL_FILTERS } from '../data/skills.js';
import { renderProjectMiniThumb } from './logos.js';

const attr = s => String(s).replace(/"/g, '&quot;');

/* ---------- Icons --------------------------------------------------------- */

export const ICONS = {
  summit: `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="17.5" cy="6.5" r="2.6" fill="#0284c7"/>
      <path d="M2.5 19 L9.2 8.2 L13.8 14.8 L16.4 11.4 L21.5 19 Z" fill="#059669"/>
      <path d="M9.2 8.2 L7.2 11.6 L9.3 10.6 L11.1 11.7 Z" fill="#ecfdf5"/>
    </svg>`,
  cookie: `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.2" fill="#d97706"/>
      <circle cx="12" cy="12" r="7.5" fill="#f59e0b"/>
      <circle cx="9" cy="9.5" r="1.6" fill="#451a03"/>
      <circle cx="15" cy="9" r="1.4" fill="#451a03"/>
      <circle cx="14.5" cy="14.8" r="1.8" fill="#451a03"/>
      <circle cx="8.6" cy="14.6" r="1.3" fill="#451a03"/>
      <circle cx="12.2" cy="12" r="1.1" fill="#78350f"/>
      <circle cx="11.5" cy="7.3" r="0.8" fill="#fffbeb"/>
    </svg>`,
  cookieBadge: `
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.2" fill="#d97706"/>
      <circle cx="12" cy="12" r="7.5" fill="#f59e0b"/>
      <circle cx="9" cy="9.5" r="1.6" fill="#451a03"/>
      <circle cx="15" cy="9" r="1.4" fill="#451a03"/>
      <circle cx="14.5" cy="14.8" r="1.8" fill="#451a03"/>
      <circle cx="8.6" cy="14.6" r="1.3" fill="#451a03"/>
    </svg>`,
  art: `
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 3.2 C7 3.2 3.2 7 3.2 12 C3.2 17 7 20.6 11.4 20.6 C12.9 20.6 13.7 19.6 13.7 18.4 C13.7 17.7 13.4 17.1 13.4 16.6 C13.4 15.8 14 15.3 14.9 15.3 H16.8 C19.3 15.3 20.8 13.7 20.8 11.4 C20.8 6.7 16.9 3.2 12 3.2 Z" fill="#9d174d"/>
      <circle cx="8.2" cy="10.4" r="1.5" fill="#fde047"/>
      <circle cx="11.6" cy="7.6" r="1.5" fill="#38bdf8"/>
      <circle cx="15.8" cy="8.8" r="1.5" fill="#f472b6"/>
      <circle cx="8.8" cy="14.6" r="1.5" fill="#34d399"/>
    </svg>`,
  build: `
    <svg viewBox="0 0 24 24" fill="none">
      <polygon points="12 3.2 20 7.6 12 12 4 7.6" fill="#4f46e5"/>
      <polygon points="4 7.6 12 12 12 20.8 4 16.4" fill="#6366f1"/>
      <polygon points="20 7.6 12 12 12 20.8 20 16.4" fill="#312e81"/>
    </svg>`,
  expand: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>'
};

/* ---------- Generic pieces ------------------------------------------------ */

/** Floating "showcase pill" header used by every window frame. */
export function renderShowcasePill({ icon, iconStyle, title, sub, left = true }) {
  return `
    <div class="showcase-pill${left ? ' pill-left' : ''}">
      <span class="showcase-pill-icon" style="${iconStyle}">${icon}</span>
      <span>
        <span class="showcase-pill-title">${title}</span>
        <span class="showcase-pill-sub">${sub}</span>
      </span>
    </div>`;
}

/** Inline "jump to case study" button used in full-page About & Resume. */
export function renderInlineStudyButton(id, label) {
  return `<button class="res-inline-study" type="button" data-open-study="${id}">${label} &rarr;</button>`;
}

/* ---------- About: bio & experience timeline ------------------------------ */

/** @param {{ page?: boolean }} opts  page = richer full-page copy */
export function renderBioParagraphs({ page = false } = {}) {
  return ABOUT_BIO.map(b => `<p>${page && b.pageText ? b.pageText : b.text}</p>`).join('\n');
}

/**
 * About experience timeline, flattened from EXPERIENCE_DATA.
 * @param {{ detailed?: boolean }} opts  detailed = full-page copy + case-study jump buttons
 */
export function renderExperienceTimeline({ detailed = false } = {}) {
  const items = EXPERIENCE_DATA.flatMap(org => org.roles.map(role => {
    const desc = detailed && role.detail ? role.detail : role.summary;
    const studies = detailed && role.studies
      ? role.studies.map(st => ` ${renderInlineStudyButton(st.id, st.label)}`).join('')
      : '';
    return `
      <div class="exp-item">
        <div class="exp-date">${role.timelineDate}</div>
        <div class="exp-body">
          <h4>${org.shortOrg || org.org}</h4><span class="exp-role">${role.shortTitle || role.title}</span>
          <p class="exp-desc">${desc}${studies}</p>
        </div>
      </div>`;
  }));
  return `<div class="exp-list">${items.join('')}
    </div>`;
}

/* ---------- Education & certifications ------------------------------------ */

export function renderCertChips({ rowStyle = '' } = {}) {
  return `
    <div class="cert-row"${rowStyle ? ` style="${rowStyle}"` : ''}>
      ${CERTIFICATIONS.map(c => `<span class="cert-chip">${c.chip}</span>`).join('\n      ')}
    </div>`;
}

/** About education card. page = roomier full-page variant. */
export function renderEducationCard({ page = false } = {}) {
  const e = EDUCATION_DATA;
  return `
    <div class="about-edu"${page ? ' style="margin-top:0;padding:24px 28px;border-radius:26px;"' : ''}>
      <strong${page ? ' style="font-size:16px;margin-bottom:6px;"' : ''}>${e.school} · ${e.degreeShort}</strong>
      ${e.minor} · ${e.certificate}
      ${renderCertChips({ rowStyle: page ? 'margin-top:14px;' : '' })}
    </div>`;
}

/* ---------- Resume -------------------------------------------------------- */

function renderResumeBlock(org, { page }) {
  const roles = org.roles.map(role => `
      <div class="res-role-item">
        <div class="res-role-top">
          <strong>${role.title}</strong>
          <span>${role.dates}</span>
        </div>
        <ul class="res-bullets">
          ${role.bullets.map(b => {
            const text = page && b.pageText ? b.pageText : b.text;
            const link = page && b.study ? ` ${renderInlineStudyButton(b.study, 'Case study')}` : '';
            return `<li>${text}${link}</li>`;
          }).join('\n          ')}
        </ul>
      </div>`).join('\n');
  return `
    <div class="res-block">
      <div class="res-org-row">
        <span class="res-org">${org.org}</span>
        <span class="res-loc">${org.location}</span>
      </div>
${roles}
    </div>`;
}

/**
 * Resume body: Work Experience, Education and Skills & Certifications.
 * page = full Resume page (scroll-spy section ids + inline case-study links).
 */
export function renderResumeSections({ page = false } = {}) {
  const secAttrs = id => (page ? `class="res-sec study-section" id="sec-${id}"` : 'class="res-sec"');
  const e = EDUCATION_DATA;
  return `
    <section ${secAttrs('experience')}>
      <div class="res-sec-label">Work Experience</div>
      ${EXPERIENCE_DATA.map(org => renderResumeBlock(org, { page })).join('\n')}
    </section>

    <section ${secAttrs('education')}>
      <div class="res-sec-label">Education</div>
      <div class="res-block">
        <div class="res-org-row">
          <span class="res-org">${e.school}</span>
          <span class="res-loc">${e.location}</span>
        </div>
        <p style="font-size:${page ? 14 : 13}px;color:var(--text-secondary);">${e.degree} · ${e.minor} · ${e.certificate}</p>
      </div>
    </section>

    <section ${secAttrs('skills')}${page ? '' : ' style="margin-bottom:0;"'}>
      <div class="res-sec-label">Skills &amp; Certifications</div>
      <div class="res-skills-grid">
        ${SKILLS_SUMMARY.map(s => `
        <div class="res-skill-card">
          <strong>${s.title}</strong>
          <p>${s.text}</p>
        </div>`).join('')}
      </div>
    </section>`;
}

/** Full-page Resume: "Deep-Dive Case Studies" chip list. */
export function renderCaseStudyChips() {
  return `
    <div class="page-study-chips">
      ${ALL_CASE_STUDIES.map(cs => `<button class="page-study-chip" type="button" data-open-study="${cs.id}">${cs.title} &rarr;</button>`).join('')}
    </div>`;
}

/* ---------- Photos & "More about me" -------------------------------------- */

/**
 * Snapshot polaroid wall.
 * page = full About page (expands through the shared screenshot lightbox);
 * otherwise the Profile drawer's inline lightbox (data-photo-idx).
 */
export function renderPhotoWall({ page = false } = {}) {
  const cards = PROFILE_PHOTOS.map((ph, i) => `
    <div class="profile-polaroid${ph.span ? ' span-2' : ''}" ${page ? `data-zoom-src="${ph.src}" data-zoom-cap="${ph.title} · ${ph.sub}"` : `data-photo-idx="${i}"`} role="button" tabindex="0">
      <img src="${ph.src}" alt="${ph.title}" style="object-position:${ph.pos};" loading="lazy">
      <div class="profile-polaroid-cap">
        <strong>${ph.title}</strong>
        <span>${ph.sub}</span>
      </div>
    </div>
  `).join('');
  return `<div class="${page ? 'page-photo-wall' : 'profile-photo-wall'}">${cards}</div>`;
}

const FACT_RIDGE = `
  <svg class="fact-ridge-svg" viewBox="0 0 260 28" fill="none" aria-hidden="true">
    <path d="M2 24 L36 18 L66 21 L108 9 L142 15 L186 5 L224 14 L258 19 L258 27 L2 27 Z" fill="#10b981" fill-opacity="0.14"/>
    <path d="M2 24 L36 18 L66 21 L108 9 L142 15 L186 5 L224 14 L258 19" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="186" cy="5" r="3.5" fill="#0284c7" stroke="#ffffff" stroke-width="1.6"/>
  </svg>`;

function renderFactWidget(w) {
  if (w.type === 'ridge') return FACT_RIDGE;
  if (w.type === 'chips') return w.items.map(c => `<span class="fact-mini-chip">${c}</span>`).join('\n');
  return `
    <div class="fact-swatch-strip" aria-hidden="true">
      ${w.colors.map(c => `<span class="fact-swatch" style="background:${c};"></span>`).join('\n')}
    </div>
    <span class="fact-swatch-label">${w.label}</span>`;
}

/** "More about me" bento cards (Profile drawer & full About page). */
export function renderFactCards() {
  return `
    <div class="profile-facts">
      ${MORE_ABOUT_ME.map(f => `
      <div class="profile-fact-card ${f.cls}">
        <div class="fact-top-row">
          <div class="fact-title-group">
            <span class="fact-icon-box ${f.icon}" aria-hidden="true">${ICONS[f.icon]}</span>
            <strong>${f.title}</strong>
          </div>
          <span class="fact-meta-pill">${f.liveDot ? '<span class="fact-live-dot"></span>' : ''}${f.meta}</span>
        </div>
        <p>${f.desc}</p>
        <div class="fact-widget-bar">${renderFactWidget(f.widget)}</div>
      </div>
      `).join('\n')}
    </div>`;
}

/* ---------- Contact ------------------------------------------------------- */

/** Email / GitHub / LinkedIn rows. */
export function renderContactRows({ page = false } = {}) {
  const { email, github, linkedin } = CONTACT;
  return `
    <div class="contact-links"${page ? ' style="margin-top:0;"' : ''}>
      <a class="contact-row" href="mailto:${email}">
        <span class="contact-row-label">Email</span>
        <span class="contact-row-val">${email}</span>
      </a>
      <a class="contact-row" href="${github.url}" target="_blank" rel="noopener">
        <span class="contact-row-label">GitHub</span>
        <span class="contact-row-val">${github.handle}</span>
      </a>
      <a class="contact-row" href="${linkedin.url}" target="_blank" rel="noopener">
        <span class="contact-row-label">LinkedIn</span>
        <span class="contact-row-val">${linkedin.handle}</span>
      </a>
    </div>`;
}

export function renderResumeCta() {
  return `
    <a class="cv-link-inline" href="${RESUME_URL}" target="_blank" rel="noopener">
      <span>Download Resume</span>
      <span>&nearr;</span>
    </a>`;
}

function renderYapPanelBody(t) {
  if (t.changelog) {
    return `
      <div class="cookie-log">
        ${t.changelog.map(([v, note]) => `<div class="cookie-row"><span>${v}</span><span>${note}</span></div>`).join('\n')}
      </div>`;
  }
  return `
    <div class="polaroid-fan">
      ${t.polaroids.map(p => `<div class="polaroid"><img src="${p.src}" alt="${p.alt}"${p.pos ? ` style="object-position:${p.pos};"` : ''} loading="lazy"></div>`).join('\n')}
    </div>`;
}

/**
 * "Don't want to talk about AI?" accordion block.
 * page = full Contact page (flush card, first topic pre-expanded).
 */
export function renderYapBlock({ page = false } = {}) {
  const items = YAP_TOPICS.map((t, i) => {
    const open = page && i === 0;
    return `
      <div class="yap-item${open ? ' open' : ''}">
        <button class="yap-trigger" type="button" aria-expanded="${open ? 'true' : 'false'}">
          <span class="yap-badge ${t.badgeClass || t.badge}" aria-hidden="true">${ICONS[t.badge]}</span>
          <span>
            <span class="yap-title">${t.title}</span>
            <span class="yap-preview">${t.preview}</span>
          </span>
          <span class="yap-chevron">&#9662;</span>
        </button>
        <div class="yap-panel">
          <div class="yap-panel-inner">
            ${t.intro}
            ${renderYapPanelBody(t)}
          </div>
        </div>
      </div>`;
  }).join('\n');
  return `
    <div class="yap-block"${page ? ' style="margin-top:0;padding-top:0;border-top:none;"' : ''}>
      <h3>Don't want to talk about AI?</h3>
      <p class="yap-intro">I would be happy to yap about:</p>

      <div class="yap-list">${items}
      </div>
    </div>`;
}

/* ---------- Archive ------------------------------------------------------- */

export const archiveEraShortLabel = e => `${e.date} · ${e.version.split('·')[0].trim()}`;

/** Vertical archive timeline. page = full page (scroll-spy section ids). */
export function renderArchiveTimeline({ page = false } = {}) {
  return `
    <div class="archive-timeline">
      ${ARCHIVE_ERAS.map(e => `
        <section class="archive-era-item${page ? ' study-section' : ''}"${page ? ` id="sec-${e.id}"` : ''} data-era-id="${e.id}">
          <span class="archive-era-node" style="background:${e.color};" aria-hidden="true"></span>
          <div class="archive-era-top">
            <span class="archive-era-date">${e.date}</span>
            <span class="archive-era-badge${e.current ? ' current' : ''}">${e.version}</span>
          </div>
          <h3>${e.title}</h3>
          <p class="archive-era-desc">${e.desc}</p>
          <div class="archive-era-shots">
            ${e.shots.map(s => `
              <div class="archive-era-shot" data-zoom-src="${s.src}" data-zoom-cap="${e.date} (${e.title}): ${s.cap}" role="button" tabindex="0">
                <img src="${s.src}" alt="${s.cap}" loading="lazy">
                <div class="archive-era-shot-cap">
                  <span>${s.cap}</span>
                  <span style="white-space:nowrap;">Expand &nearr;</span>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="archive-era-tags">
            ${e.tags.map(t => `<span>${t}</span>`).join('')}
          </div>
        </section>
      `).join('')}
    </div>`;
}

/* ---------- Projects grid & detail panel ---------------------------------- */

/** The 22 clickable project tiles (window, Carousel tab and full page). */
export function renderProjectTiles() {
  return ALL_PROJECTS.map((p, idx) => `
    <div class="proj-tile" data-proj-idx="${idx}" data-category="${p.category}" data-featured="${p.featured ? 'true' : 'false'}" data-has-study="${p.studyId ? 'true' : 'false'}" role="button" tabindex="0">
      ${renderProjectMiniThumb(p, idx)}
      <div class="proj-tile-meta">
        <strong>${p.title}</strong>
        <span>${p.categoryLabel.split('·')[0].trim()} · ${p.year}</span>
      </div>
    </div>
  `).join('');
}

function renderProjectDetailShots(shots) {
  if (!shots || !shots.length) return '';
  return `<div class="proj-detail-shots${shots.length === 1 ? ' single' : ''}">
    ${shots.map(s => `
      <div class="proj-detail-shot" data-zoom-src="${s.src}" data-zoom-type="${s.type || 'image'}" data-zoom-cap="${attr(s.cap)}" role="button" tabindex="0">
        ${s.type === 'video'
          ? `<video src="${s.src}" poster="${s.poster || ''}" autoplay loop muted playsinline preload="metadata"></video>`
          : `<img src="${s.src}" alt="${attr(s.cap)}" loading="lazy">`}
        <div class="proj-detail-shot-cap">
          <span>${s.cap}</span>
          <span>Expand &nearr;</span>
        </div>
      </div>
    `).join('')}
  </div>`;
}

/** Inner HTML of the inline project detail panel inserted above a tile's row. */
export function renderProjectDetailHTML(p) {
  return `
    <div class="proj-detail-inner">
      <div class="proj-detail-top">
        <div>
          <span class="proj-detail-pill">${p.categoryLabel} · ${p.year}</span>
          <h3>${p.title}</h3>
        </div>
        <button class="proj-detail-close" type="button" aria-label="Close project details">&times;</button>
      </div>
      <p class="proj-detail-desc">${p.desc}</p>
      ${renderProjectDetailShots(p.shots)}
      <div class="archive-footer" style="margin-top:0;">
        <div class="archive-tags">
          ${p.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
        <div class="archive-actions">
          ${p.link ? `<a class="archive-link" href="${p.link.href}" target="_blank" rel="noopener">${p.link.label} &nearr;</a>` : ''}
          ${p.studyId ? `<button class="archive-study-btn" type="button" data-open-study="${p.studyId}">Read case study &rarr;</button>` : ''}
        </div>
      </div>
    </div>
  `;
}

/** Click-to-expand screenshot / looping video card inside a case study. */
export function renderStudyShotCard(s) {
  return `
    <div class="study-visual-box study-shot-card" data-zoom-src="${s.src}" data-zoom-type="${s.type || 'image'}" data-zoom-cap="${attr(s.cap)}" role="button" tabindex="0">
      ${s.type === 'video'
        ? `<video class="study-shot-img" src="${s.src}" poster="${s.poster || ''}" autoplay loop muted playsinline preload="metadata"></video>`
        : `<img class="study-shot-img" src="${s.src}" alt="${attr(s.cap)}" loading="lazy">`}
      <div class="study-visual-cap">
        <span>${s.cap}</span>
        <span style="white-space:nowrap;">Click to expand &nearr;</span>
      </div>
    </div>
  `;
}

/* ---------- Skills orbit stage -------------------------------------------- */

/**
 * The orbit stage markup the SkillsOrbitStage engine binds to.
 * fullStage = full-page sizing.
 */
export function renderOrbitStageHTML({ fullStage = false } = {}) {
  return `
    <div class="skills-orbit-stage${fullStage ? ' full-stage' : ''}" data-orbit-stage>
      <div class="orbit-hud-top">
        <div class="orbit-hud-filters" role="group" aria-label="Filter orbiting skills">
          ${SKILL_FILTERS.map((f, i) => `<button class="orbit-chip${i === 0 ? ' active' : ''}" type="button" data-skill-filter="${f.key}">${f.label}</button>`).join('\n')}
        </div>
        <div class="orbit-hud-actions">
          <button class="orbit-chip" type="button" data-orbit-toggle>Pause</button>
          <button class="orbit-chip" type="button" data-orbit-reset>Reset</button>
        </div>
      </div>

      <svg class="orbit-lines-svg" data-orbit-lines aria-hidden="true"></svg>
      <div class="orbit-nodes-layer" data-orbit-nodes></div>

      <span class="orbit-hint-pill">drag in 3D to orbit · scroll to zoom · touch any sphere</span>

      <div class="skill-float-overlay" data-skill-snippet aria-live="polite"></div>
    </div>`;
}
