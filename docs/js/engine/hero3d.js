/* ==========================================================================
   Study hero 3D: tilting hero sculptures, hero "friends" and rail friends
   used by case studies and full pages
   ========================================================================== */

import { SPHERE_SPECS, createSphereSVG } from './spheres.js';

export function renderHero3DSculpture(id) {
  if (id === 'agent-office' || id === 'quizlet-diagrams-latency') {
    return `
      <div class="hero-3d-sculpture" aria-hidden="true">
        <div class="sculp-floors">
          <div class="sculp-slab s1"></div>
          <div class="sculp-slab s2"></div>
          <div class="sculp-slab s3"></div>
          <div class="sculp-pillar"></div>
        </div>
      </div>`;
  }
  if (id === 'coach-rules' || id === 'game-explainer') {
    return `
      <div class="hero-3d-sculpture" aria-hidden="true">
        <div class="sculp-pitch">
          <div class="sculp-pitch-plane"></div>
          <div class="sculp-ring"></div>
          <div class="sculp-ring r2"></div>
        </div>
      </div>`;
  }
  const cardBadges = {
    'quizlet-ai':      { badge: '&#10003; κ 0.58',    sub: '68ms p95 · 60M+' },
    'money-vault':     { badge: 'AES-256-GCM',        sub: '600k PBKDF2 · 4 KiB' },
    'phishsense':      { badge: '&#10003; EUReCA',    sub: 'Vertex AI · Gmail' },
    'quizlet-quality': { badge: '&#10003; +228M/mo',  sub: '5,200+ evals' },
    'page-projects':   { badge: '22 Shipped',         sub: '11 Case Studies' },
    'page-skills':     { badge: '12 Core Skills',     sub: '3D Orbit · Interactive' },
    'page-resume':     { badge: 'AI Engineer',        sub: 'bet365 · Quizlet' },
    'page-archive':    { badge: 'v1 → v3',            sub: '2025 – 2026' },
    'page-contact':    { badge: 'Say Hi',             sub: 'Denver, CO' }
  };
  if (cardBadges[id]) {
    const cb = cardBadges[id];
    return `
      <div class="hero-3d-sculpture" aria-hidden="true">
        <div class="sculp-cards">
          <div class="sculp-fcard c1"></div>
          <div class="sculp-fcard c2">
            <span class="sculp-fcard-badge">${cb.badge}</span>
            <div style="font-family:var(--font-mono);font-size:11px;opacity:0.9;">${cb.sub}</div>
          </div>
        </div>
      </div>`;
  }
  if (id === 'page-about') return '';
  return `
    <div class="hero-3d-sculpture" aria-hidden="true">
      <div class="sculp-bars">
        <div class="sculp-bar"></div>
        <div class="sculp-bar"></div>
        <div class="sculp-bar"></div>
        <div class="sculp-bar"></div>
      </div>
    </div>`;
}

export class Hero3DStage {
  constructor(heroEl, friendsLayerEl, studyId) {
    this.heroEl = heroEl;
    this.layerEl = friendsLayerEl;
    this.studyId = studyId;
    this.bodies = [];
    this.rafId = null;
    this.running = true;
    this.lastTime = performance.now();
    this.activeDrag = null;
    this.pointerX = heroEl.clientWidth * 0.7;
    this.pointerY = heroEl.clientHeight * 0.5;
    this.hopTimer = 2.4;

    // Pick 3 playful mini halftone friends themed nicely to each hero
    const sets = {
      'agent-office':             [SPHERE_SPECS[2], SPHERE_SPECS[0], SPHERE_SPECS[4]],
      'coach-rules':              [SPHERE_SPECS[2], SPHERE_SPECS[3], SPHERE_SPECS[0]],
      'quizlet-ai':               [SPHERE_SPECS[2], SPHERE_SPECS[4], SPHERE_SPECS[0]],
      'fieldwork':                [SPHERE_SPECS[1], SPHERE_SPECS[3], SPHERE_SPECS[4]],
      'money-vault':              [SPHERE_SPECS[2], SPHERE_SPECS[1], SPHERE_SPECS[3]],
      'signalmap':                [SPHERE_SPECS[2], SPHERE_SPECS[4], SPHERE_SPECS[1]],
      'game-explainer':           [SPHERE_SPECS[2], SPHERE_SPECS[1], SPHERE_SPECS[4]],
      'phishsense':               [SPHERE_SPECS[1], SPHERE_SPECS[4], SPHERE_SPECS[3]],
      'quizlet-quality':          [SPHERE_SPECS[1], SPHERE_SPECS[3], SPHERE_SPECS[4]],
      'quizlet-search':           [SPHERE_SPECS[2], SPHERE_SPECS[0], SPHERE_SPECS[3]],
      'quizlet-diagrams-latency': [SPHERE_SPECS[2], SPHERE_SPECS[4], SPHERE_SPECS[0]],
      'page-projects':            [SPHERE_SPECS[2], SPHERE_SPECS[0], SPHERE_SPECS[3]],
      'page-skills':              [SPHERE_SPECS[4], SPHERE_SPECS[1], SPHERE_SPECS[3]],
      'page-about':               [SPHERE_SPECS[1], SPHERE_SPECS[4], SPHERE_SPECS[3]],
      'page-resume':              [SPHERE_SPECS[2], SPHERE_SPECS[4], SPHERE_SPECS[0]],
      'page-archive':             [SPHERE_SPECS[2], SPHERE_SPECS[4], SPHERE_SPECS[1]],
      'page-contact':             [SPHERE_SPECS[2], SPHERE_SPECS[1], SPHERE_SPECS[4]]
    };
    const chosen = sets[studyId] || SPHERE_SPECS.slice(0, 3);
    const W = heroEl.clientWidth || 720;
    const H = heroEl.clientHeight || 340;
    const sizeScale = W < 480 ? 0.72 : 1;

    chosen.forEach((spec, i) => {
      const d = Math.round((64 + (i % 2) * 14) * sizeScale);
      const r = d / 2;
      const el = document.createElement('div');
      el.className = 'hero-friend';
      el.style.width = `${d}px`;
      el.style.height = `${d}px`;
      el.innerHTML = createSphereSVG(spec, `hero-${studyId}-${i}`);
      this.layerEl.appendChild(el);

      const body = {
        el,
        faceEl: el.querySelector('.sphere-face'),
        r,
        x: W * (0.58 + i * 0.14),
        y: -r - i * 48,
        vx: (Math.random() - 0.5) * 180,
        vy: 60 + i * 30,
        angle: (Math.random() - 0.5) * 24,
        va: (Math.random() - 0.5) * 90,
        squash: 0,
        mass: r * r,
        dragging: false
      };
      el.addEventListener('pointerdown', e => this.onFriendDown(e, body));
      this.bodies.push(body);
    });

    this._onHeroMove = e => this.onHeroMove(e);
    this._onHeroLeave = () => this.onHeroLeave();
    this._onPointerMove = e => this.onPointerMove(e);
    this._onPointerUp = e => this.onPointerUp(e);

    this.heroEl.addEventListener('pointermove', this._onHeroMove);
    this.heroEl.addEventListener('pointerleave', this._onHeroLeave);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('pointercancel', this._onPointerUp);

    const tick = now => {
      if (!this.running) return;
      const dt = Math.min(0.028, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.step(dt);
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  onHeroMove(e) {
    const rect = this.heroEl.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const rx = (0.5 - py) * 9;
    const ry = (px - 0.5) * 11;
    this.heroEl.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    this.heroEl.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    this.heroEl.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  }

  onHeroLeave() {
    this.heroEl.style.transform = 'rotateX(0deg) rotateY(0deg)';
    this.heroEl.style.setProperty('--mx', '72%');
    this.heroEl.style.setProperty('--my', '30%');
  }

  onFriendDown(e, body) {
    e.preventDefault();
    e.stopPropagation();
    const rect = this.heroEl.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;
    body.dragging = true;
    body.el.classList.add('dragging', 'excited');
    body.vx = 0;
    body.vy = 0;
    this.activeDrag = {
      body,
      offsetX: body.x - lx,
      offsetY: body.y - ly,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastT: performance.now(),
      vx: 0,
      vy: 0
    };
  }

  onPointerMove(e) {
    const rect = this.heroEl.getBoundingClientRect();
    this.pointerX = e.clientX - rect.left;
    this.pointerY = e.clientY - rect.top;
    if (!this.activeDrag) return;
    const d = this.activeDrag;
    const now = performance.now();
    const dt = Math.max(0.008, (now - d.lastT) / 1000);
    d.vx = d.vx * 0.45 + ((e.clientX - d.lastX) / dt) * 0.55;
    d.vy = d.vy * 0.45 + ((e.clientY - d.lastY) / dt) * 0.55;
    d.body.x = this.pointerX + d.offsetX;
    d.body.y = this.pointerY + d.offsetY;
    d.body.va = Math.max(-240, Math.min(240, d.vx * 0.18));
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    d.lastT = now;
  }

  onPointerUp(e) {
    if (!this.activeDrag) return;
    const d = this.activeDrag;
    const b = d.body;
    b.dragging = false;
    b.el.classList.remove('dragging');
    const moved = Math.hypot(e.clientX - d.startX, e.clientY - d.startY);
    if (moved < 7) {
      b.vy = -440;
      b.vx = (Math.random() - 0.5) * 260;
      b.va = (Math.random() - 0.5) * 200;
      b.squash = 0.14;
    } else {
      b.vx = Math.max(-1100, Math.min(1100, d.vx));
      b.vy = Math.max(-1100, Math.min(1100, d.vy));
    }
    this.activeDrag = null;
  }

  step(dt) {
    const W = this.heroEl.clientWidth || 720;
    const H = this.heroEl.clientHeight || 340;
    const gravity = 920;
    const restitution = 0.68;

    // Occasional playful little hop so the header feels happily alive!
    this.hopTimer -= dt;
    if (this.hopTimer <= 0 && this.bodies.length) {
      this.hopTimer = 2.6 + Math.random() * 2.2;
      const pick = this.bodies[Math.floor(Math.random() * this.bodies.length)];
      if (pick && !pick.dragging && pick.y + pick.r >= H - 14) {
        pick.vy = -(320 + Math.random() * 170);
        pick.vx += (Math.random() - 0.5) * 200;
        pick.va += (Math.random() - 0.5) * 160;
        pick.squash = 0.12;
      }
    }

    for (const b of this.bodies) {
      b.squash *= Math.pow(0.84, dt * 60);
      if (b.dragging) continue;
      b.vy += gravity * dt;
      b.vx *= Math.pow(0.992, dt * 60);
      b.va *= Math.pow(0.978, dt * 60);
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.angle += b.va * dt;

      b.el.classList.toggle('excited', Math.hypot(b.vx, b.vy) > 350);

      if (b.x - b.r < 12) { b.x = 12 + b.r; b.vx = Math.abs(b.vx) * restitution; }
      else if (b.x + b.r > W - 12) { b.x = W - 12 - b.r; b.vx = -Math.abs(b.vx) * restitution; }

      if (b.y - b.r < 10 && b.vy < 0) {
        b.y = 10 + b.r;
        b.vy = Math.abs(b.vy) * 0.6;
      }
      if (b.y + b.r > H - 10) {
        b.y = H - 10 - b.r;
        if (Math.abs(b.vy) > 160) b.squash = Math.min(0.15, Math.abs(b.vy) / 2800);
        if (Math.abs(b.vy) < 35) b.vy = 0;
        else b.vy = -Math.abs(b.vy) * restitution;
        b.vx *= 0.96;
        b.va = (b.vx / b.r) * 38;
      }
    }

    for (let i = 0; i < this.bodies.length; i++) {
      for (let j = i + 1; j < this.bodies.length; j++) {
        const a = this.bodies[i], b = this.bodies[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.hypot(dx, dy), minDist = a.r + b.r;
        if (dist < minDist && dist > 0.001) {
          const nx = dx / dist, ny = dy / dist, overlap = minDist - dist;
          if (a.dragging && !b.dragging) { b.x += nx * overlap; b.y += ny * overlap; }
          else if (b.dragging && !a.dragging) { a.x -= nx * overlap; a.y -= ny * overlap; }
          else {
            a.x -= nx * overlap * 0.5; a.y -= ny * overlap * 0.5;
            b.x += nx * overlap * 0.5; b.y += ny * overlap * 0.5;
          }
          const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
          const vel = rvx * nx + rvy * ny;
          if (vel < 0) {
            const jImp = -1.7 * vel / (1 / a.mass + 1 / b.mass);
            if (!a.dragging) { a.vx -= (jImp / a.mass) * nx; a.vy -= (jImp / a.mass) * ny; }
            if (!b.dragging) { b.vx += (jImp / b.mass) * nx; b.vy += (jImp / b.mass) * ny; }
          }
        }
      }
    }
  }

  render() {
    for (const b of this.bodies) {
      const sx = 1 + b.squash, sy = 1 - b.squash * 0.8;
      b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0) rotate(${b.angle.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      if (b.faceEl) {
        const dx = this.pointerX - b.x, dy = this.pointerY - b.y;
        const rad = (-b.angle * Math.PI) / 180;
        const ldx = dx * Math.cos(rad) - dy * Math.sin(rad);
        const ldy = dx * Math.sin(rad) + dy * Math.cos(rad);
        const dist = Math.hypot(ldx, ldy) || 1;
        const pull = Math.min(6, dist / 42);
        b.faceEl.setAttribute('transform', `translate(${((ldx / dist) * pull).toFixed(1)}, ${((ldy / dist) * pull).toFixed(1)})`);
      }
    }
  }

  destroy() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.heroEl.removeEventListener('pointermove', this._onHeroMove);
    this.heroEl.removeEventListener('pointerleave', this._onHeroLeave);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('pointercancel', this._onPointerUp);
  }
}

export class RailFriendsStage {
  constructor(boxEl, studyId) {
    this.boxEl = boxEl;
    this.bodies = [];
    this.rafId = null;
    this.running = true;
    this.lastTime = performance.now();
    this.activeDrag = null;
    this.pointerX = 100;
    this.pointerY = 180;
    this.hopTimer = 2.0;
    this.lastScrollY = window.scrollY;
    this.fallPulse = 0;

    const W = boxEl.clientWidth || 210;
    const sizes = [66, 58, 62, 54, 52];

    SPHERE_SPECS.forEach((spec, i) => {
      const d = sizes[i % sizes.length];
      const r = d / 2;
      const el = document.createElement('div');
      el.className = 'rail-friend';
      el.style.width = `${d}px`;
      el.style.height = `${d}px`;
      el.innerHTML = createSphereSVG(spec, `rail-${studyId}-${i}`);
      this.boxEl.appendChild(el);

      const body = {
        el,
        faceEl: el.querySelector('.sphere-face'),
        r,
        x: r + 10 + ((i * 39) % Math.max(40, W - d - 20)),
        y: -r - i * 54,
        vx: (Math.random() - 0.5) * 140,
        vy: 40 + i * 25,
        angle: (Math.random() - 0.5) * 24,
        va: (Math.random() - 0.5) * 80,
        squash: 0,
        mass: r * r,
        dragging: false
      };
      el.addEventListener('pointerdown', e => this.onFriendDown(e, body));
      this.bodies.push(body);
    });

    this._onPointerMove = e => this.onPointerMove(e);
    this._onPointerUp = e => this.onPointerUp(e);
    this._onScroll = () => this.onScroll();
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('pointercancel', this._onPointerUp);
    window.addEventListener('scroll', this._onScroll, { passive: true });

    const tick = now => {
      if (!this.running) return;
      const dt = Math.min(0.028, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.step(dt);
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  onFriendDown(e, body) {
    e.preventDefault();
    e.stopPropagation();
    const rect = this.boxEl.getBoundingClientRect();
    body.dragging = true;
    body.el.classList.add('dragging', 'excited');
    body.vx = 0;
    body.vy = 0;
    this.activeDrag = {
      body,
      offsetX: body.x - (e.clientX - rect.left),
      offsetY: body.y - (e.clientY - rect.top),
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastT: performance.now(),
      vx: 0,
      vy: 0
    };
  }

  onPointerMove(e) {
    const rect = this.boxEl.getBoundingClientRect();
    this.pointerX = e.clientX - rect.left;
    this.pointerY = e.clientY - rect.top;
    if (!this.activeDrag) return;
    const d = this.activeDrag;
    const now = performance.now();
    const dt = Math.max(0.008, (now - d.lastT) / 1000);
    d.vx = d.vx * 0.45 + ((e.clientX - d.lastX) / dt) * 0.55;
    d.vy = d.vy * 0.45 + ((e.clientY - d.lastY) / dt) * 0.55;
    d.body.x = this.pointerX + d.offsetX;
    d.body.y = this.pointerY + d.offsetY;
    d.body.va = Math.max(-240, Math.min(240, d.vx * 0.18));
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    d.lastT = now;
  }

  onPointerUp(e) {
    if (!this.activeDrag) return;
    const d = this.activeDrag;
    const b = d.body;
    b.dragging = false;
    b.el.classList.remove('dragging');
    const moved = Math.hypot(e.clientX - d.startX, e.clientY - d.startY);
    if (moved < 7) {
      b.vy = -420;
      b.vx = (Math.random() - 0.5) * 220;
      b.va = (Math.random() - 0.5) * 180;
      b.squash = 0.14;
    } else {
      b.vx = Math.max(-900, Math.min(900, d.vx));
      b.vy = Math.max(-900, Math.min(900, d.vy));
    }
    this.activeDrag = null;
  }

  onScroll() {
    const sy = window.scrollY;
    const dy = sy - this.lastScrollY;
    this.lastScrollY = sy;
    if (Math.abs(dy) < 0.5) return;

    const H = this.boxEl.clientHeight || 340;

    if (dy > 0) {
      // Scrolling down: lift friends up into free-fall so they tumble & fall down alongside you!
      this.fallPulse = Math.min(1, this.fallPulse + dy / 90);
      const lift = Math.min(48, dy * 0.65);
      this.bodies.forEach((b, i) => {
        if (b.dragging) return;
        const stagger = 0.72 + (i % 3) * 0.22;
        b.y = Math.max(b.r + 8, b.y - lift * stagger);
        // Slight buoyant updraft while actively scrolling, then gravity drops them cleanly
        b.vy = Math.max(-340, Math.min(120, b.vy - Math.min(180, dy * 2.1 * stagger)));
        b.vx += (Math.random() - 0.5) * Math.min(85, dy * 1.4);
        b.va += (i % 2 === 0 ? 1 : -1) * Math.min(190, dy * 2.4);
      });
    } else {
      // Scrolling up: soft bounce & squish against the floor
      const push = Math.min(28, Math.abs(dy) * 0.45);
      this.bodies.forEach((b, i) => {
        if (b.dragging) return;
        if (b.y + b.r >= H - 18) {
          b.squash = Math.min(0.16, b.squash + push * 0.005);
          b.vx += (Math.random() - 0.5) * push * 2.2;
        } else {
          b.vy += push * 4;
        }
        b.va += (i % 2 === 0 ? -1 : 1) * push * 2.2;
      });
    }
  }

  step(dt) {
    const W = this.boxEl.clientWidth || 210;
    const H = this.boxEl.clientHeight || 340;
    // Soften gravity slightly during active downward scroll for floaty free-fall feel
    this.fallPulse = Math.max(0, this.fallPulse - dt * 2.8);
    const gravity = 860 - this.fallPulse * 240;
    const restitution = 0.64;

    this.hopTimer -= dt;
    if (this.hopTimer <= 0 && this.bodies.length) {
      this.hopTimer = 2.4 + Math.random() * 2.2;
      const pick = this.bodies[Math.floor(Math.random() * this.bodies.length)];
      if (pick && !pick.dragging && pick.y + pick.r >= H - 22) {
        pick.vy = -(290 + Math.random() * 150);
        pick.vx += (Math.random() - 0.5) * 150;
        pick.va += (Math.random() - 0.5) * 140;
        pick.squash = 0.12;
      }
    }

    for (const b of this.bodies) {
      b.squash *= Math.pow(0.84, dt * 60);
      if (b.dragging) continue;
      b.vy += gravity * dt;
      b.vx *= Math.pow(0.99, dt * 60);
      b.va *= Math.pow(0.975, dt * 60);
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.angle += b.va * dt;

      const isFalling = this.fallPulse > 0.18 || Math.hypot(b.vx, b.vy) > 260;
      b.el.classList.toggle('excited', isFalling);

      if (b.x - b.r < 4) { b.x = 4 + b.r; b.vx = Math.abs(b.vx) * restitution; }
      else if (b.x + b.r > W - 4) { b.x = W - 4 - b.r; b.vx = -Math.abs(b.vx) * restitution; }

      if (b.y - b.r < 6 && b.vy < 0) {
        b.y = 6 + b.r;
        b.vy = Math.abs(b.vy) * 0.55;
      }
      if (b.y + b.r > H - 4) {
        b.y = H - 4 - b.r;
        if (Math.abs(b.vy) > 150) b.squash = Math.min(0.14, Math.abs(b.vy) / 2600);
        if (Math.abs(b.vy) < 35) b.vy = 0;
        else b.vy = -Math.abs(b.vy) * restitution;
        b.vx *= 0.95;
        b.va = (b.vx / b.r) * 34;
      }
    }

    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < this.bodies.length; i++) {
        for (let j = i + 1; j < this.bodies.length; j++) {
          const a = this.bodies[i], b = this.bodies[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const dist = Math.hypot(dx, dy), minDist = a.r + b.r;
          if (dist < minDist && dist > 0.001) {
            const nx = dx / dist, ny = dy / dist, overlap = minDist - dist;
            if (a.dragging && !b.dragging) { b.x += nx * overlap; b.y += ny * overlap; }
            else if (b.dragging && !a.dragging) { a.x -= nx * overlap; a.y -= ny * overlap; }
            else {
              a.x -= nx * overlap * 0.5; a.y -= ny * overlap * 0.5;
              b.x += nx * overlap * 0.5; b.y += ny * overlap * 0.5;
            }
            const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
            const vel = rvx * nx + rvy * ny;
            if (vel < 0) {
              const jImp = -1.62 * vel / (1 / a.mass + 1 / b.mass);
              if (!a.dragging) { a.vx -= (jImp / a.mass) * nx; a.vy -= (jImp / a.mass) * ny; }
              if (!b.dragging) { b.vx += (jImp / b.mass) * nx; b.vy += (jImp / b.mass) * ny; }
            }
          }
        }
      }
    }
  }

  render() {
    for (const b of this.bodies) {
      const sx = 1 + b.squash, sy = 1 - b.squash * 0.8;
      b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0) rotate(${b.angle.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      if (b.faceEl) {
        const dx = this.pointerX - b.x, dy = this.pointerY - b.y;
        const rad = (-b.angle * Math.PI) / 180;
        const ldx = dx * Math.cos(rad) - dy * Math.sin(rad);
        const ldy = dx * Math.sin(rad) + dy * Math.cos(rad);
        const dist = Math.hypot(ldx, ldy) || 1;
        const pull = Math.min(5.5, dist / 46);
        b.faceEl.setAttribute('transform', `translate(${((ldx / dist) * pull).toFixed(1)}, ${((ldy / dist) * pull).toFixed(1)})`);
      }
    }
  }

  destroy() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('pointercancel', this._onPointerUp);
    window.removeEventListener('scroll', this._onScroll);
  }
}
