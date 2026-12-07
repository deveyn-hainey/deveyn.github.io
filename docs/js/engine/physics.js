/* ==========================================================================
   Risograph halftone physics engine (Fidget mode playground)
   Bouncing smiling spheres that collide with the highlighted project tiles
   ========================================================================== */

import { SPHERE_SPECS, createSphereSVG } from './spheres.js';
import { FIDGET_PHYSICS } from '../config.js';

export class PhysicsPlayground {
  constructor(layerEl, tilesEl) {
    this.layerEl = layerEl;
    this.tilesEl = tilesEl;
    this.bodies = [];
    this.obstacles = [];
    this.rafId = null;
    this.running = false;
    this.lastTime = 0;
    this.activeDrag = null;
    this.hintFaded = false;
    this.pointerX = window.innerWidth / 2;
    this.pointerY = window.innerHeight / 2;

    this.initBodies();
    this.measureObstacles();
    window.addEventListener('resize', () => this.onResize());
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => this.onResize());
    }
    window.addEventListener('pointermove', e => this.onPointerMove(e));
    window.addEventListener('pointerup', e => this.onPointerUp(e));
    window.addEventListener('pointercancel', e => this.onPointerUp(e));
  }

  getScale() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const byW = w < 640 ? 0.45 : w < 1024 ? 0.68 : Math.min(1.04, Math.max(0.82, w / 1280));
    const byH = Math.min(1.0, Math.max(0.54, (h - 150) / 680));
    return Math.min(byW, byH);
  }

  initBodies() {
    this.layerEl.innerHTML = '';
    this.bodies = [];
    const scale = this.getScale();
    const W = window.innerWidth;
    const count = W < 640 ? 4 : SPHERE_SPECS.length;

    for (let i = 0; i < count; i++) {
      const spec = SPHERE_SPECS[i];
      const diameter = Math.round(spec.size * scale);
      const r = diameter / 2;

      const el = document.createElement('div');
      el.className = 'sphere';
      el.style.width = `${diameter}px`;
      el.style.height = `${diameter}px`;
      el.innerHTML = createSphereSVG(spec);
      this.layerEl.appendChild(el);

      const slot = (i + 0.5) / count;
      const x = Math.max(r + 12, Math.min(W - r - 12, slot * W + (Math.random() - 0.5) * 40));
      const y = -r - 36 - i * 80;

      const body = {
        spec,
        el,
        faceEl: el.querySelector('.sphere-face'),
        r,
        x,
        y,
        vx: (Math.random() - 0.5) * 90,
        vy: 70 + Math.random() * 80,
        angle: (Math.random() - 0.5) * 24,
        va: (Math.random() - 0.5) * 40,
        squash: 0,
        mass: r * r,
        dragging: false
      };

      el.addEventListener('pointerdown', e => this.onPointerDown(e, body));
      this.bodies.push(body);
    }
  }

  measureObstacles() {
    const tiles = this.tilesEl.querySelectorAll('.fidget-tile');
    this.obstacles = Array.from(tiles).map(tile => {
      const rect = tile.getBoundingClientRect();
      return { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom, radius: 34 };
    });
  }

  onResize() {
    this.measureObstacles();
    const scale = this.getScale();
    const W = window.innerWidth;
    for (const b of this.bodies) {
      const d = Math.round(b.spec.size * scale);
      b.r = d / 2;
      b.mass = b.r * b.r;
      b.el.style.width = `${d}px`;
      b.el.style.height = `${d}px`;
      b.x = Math.max(b.r, Math.min(W - b.r, b.x));
    }
  }

  fadeHint() {
    if (this.hintFaded) return;
    this.hintFaded = true;
    const hint = document.getElementById('fidgetHint');
    if (hint) hint.classList.add('faded');
  }

  onPointerDown(e, body) {
    e.preventDefault();
    this.fadeHint();
    body.dragging = true;
    body.el.classList.add('dragging', 'excited');
    body.vx = 0;
    body.vy = 0;
    this.activeDrag = {
      body,
      offsetX: body.x - e.clientX,
      offsetY: body.y - e.clientY,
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
    this.pointerX = e.clientX;
    this.pointerY = e.clientY;
    if (!this.activeDrag) return;
    const d = this.activeDrag;
    const now = performance.now();
    const dt = Math.max(0.008, (now - d.lastT) / 1000);
    d.vx = d.vx * 0.45 + ((e.clientX - d.lastX) / dt) * 0.55;
    d.vy = d.vy * 0.45 + ((e.clientY - d.lastY) / dt) * 0.55;
    d.body.x = e.clientX + d.offsetX;
    d.body.y = e.clientY + d.offsetY;
    d.body.va = Math.max(-220, Math.min(220, d.vx * 0.16));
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
      b.vy = -560;
      b.vx = (Math.random() - 0.5) * 280;
      b.va = (Math.random() - 0.5) * 190;
      b.squash = 0.12;
    } else {
      const max = FIDGET_PHYSICS.maxThrowSpeed;
      b.vx = Math.max(-max, Math.min(max, d.vx));
      b.vy = Math.max(-max, Math.min(max, d.vy));
    }
    this.activeDrag = null;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.measureObstacles();
    this.lastTime = performance.now();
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

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  step(dt) {
    const { gravity, restitution, substeps } = FIDGET_PHYSICS;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const sdt = dt / substeps;

    for (let s = 0; s < substeps; s++) {
      for (const b of this.bodies) {
        b.squash *= Math.pow(0.84, sdt * 60);
        if (b.dragging) continue;
        b.vy += gravity * sdt;
        b.vx *= Math.pow(0.992, sdt * 60);
        b.vy *= Math.pow(0.996, sdt * 60);
        b.va *= Math.pow(0.975, sdt * 60);
        b.x += b.vx * sdt;
        b.y += b.vy * sdt;
        b.angle += b.va * sdt;

        b.el.classList.toggle('excited', Math.hypot(b.vx, b.vy) > 440);

        if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx) * restitution; }
        else if (b.x + b.r > W) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * restitution; }

        if (b.y + b.r > H) {
          b.y = H - b.r;
          if (Math.abs(b.vy) > 220) b.squash = Math.min(0.14, Math.abs(b.vy) / 3800);
          if (Math.abs(b.vy) < 40) b.vy = 0;
          else b.vy = -Math.abs(b.vy) * restitution;
          b.vx *= 0.94;
          b.va = (b.vx / b.r) * 42;
        }

        for (const ob of this.obstacles) {
          const cr = ob.radius;
          const cx = Math.max(ob.left + cr, Math.min(ob.right - cr, b.x));
          const cy = Math.max(ob.top + cr, Math.min(ob.bottom, b.y));
          let dx = b.x - cx;
          let dy = b.y - cy;
          let dist = Math.hypot(dx, dy);
          const minDist = b.r + cr;
          if (dist < minDist) {
            if (dist < 0.001) { dx = 0; dy = -1; dist = 1; }
            const nx = dx / dist;
            const ny = dy / dist;
            b.x += nx * (minDist - dist);
            b.y += ny * (minDist - dist);
            const vn = b.vx * nx + b.vy * ny;
            if (vn < 0) {
              if (Math.abs(vn) > 240) b.squash = Math.min(0.14, Math.abs(vn) / 4000);
              const bounce = Math.abs(vn) < 55 ? 0 : restitution;
              b.vx -= (1 + bounce) * vn * nx;
              b.vy -= (1 + bounce) * vn * ny;
              const tx = -ny, ty = nx;
              const vt = b.vx * tx + b.vy * ty;
              b.vx -= vt * 0.06 * tx;
              b.vy -= vt * 0.06 * ty;
              b.va = (vt / b.r) * 34;
            }
          }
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
              const total = a.mass + b.mass;
              a.x -= nx * overlap * (b.mass / total); a.y -= ny * overlap * (b.mass / total);
              b.x += nx * overlap * (a.mass / total); b.y += ny * overlap * (a.mass / total);
            }
            const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
            const vel = rvx * nx + rvy * ny;
            if (vel < 0) {
              const jImp = -1.62 * vel / (1 / a.mass + 1 / b.mass);
              if (!a.dragging) { a.vx -= (jImp / a.mass) * nx; a.vy -= (jImp / a.mass) * ny; }
              if (!b.dragging) { b.vx += (jImp / b.mass) * nx; b.vy += (jImp / b.mass) * ny; }
              const spin = (rvx * -ny + rvy * nx) * 0.05;
              a.va -= spin; b.va += spin;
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
        const pull = Math.min(6, dist / 48);
        b.faceEl.setAttribute('transform', `translate(${((ldx / dist) * pull).toFixed(1)}, ${((ldy / dist) * pull).toFixed(1)})`);
      }
    }
  }
}
