/* ==========================================================================
   3D Skills constellation: yaw/pitch drag, zoom, gaze tracking, blinks,
   excited gasps, pastel constellation threads and floating snippet overlay
   ========================================================================== */

import { SKILLS_DATA, SKILL_LINKS } from '../data/skills.js';
import { createSphereSVG } from './spheres.js';
import { renderSkillSnippetHTML } from '../ui/panels.js';

export class SkillsOrbitStage {
  /**
   * @param {HTMLElement} rootEl  Element containing the [data-orbit-stage] markup
   * @param {string} instanceKey  Unique key so SVG gradient/pattern ids never collide
   * @param {{ onOpenStudy?: (id: string) => void }} [options]
   *        onOpenStudy is injected by the router so the engine never imports it
   */
  constructor(rootEl, instanceKey = 'orbit', { onOpenStudy = () => {} } = {}) {
    this.rootEl = rootEl;
    this.instanceKey = instanceKey;
    this.onOpenStudy = onOpenStudy;
    this.stageEl = rootEl.querySelector('[data-orbit-stage]');
    this.linesSvg = rootEl.querySelector('[data-orbit-lines]');
    this.nodesLayer = rootEl.querySelector('[data-orbit-nodes]');
    this.snippetEl = rootEl.querySelector('[data-skill-snippet]');
    this.toggleBtn = rootEl.querySelector('[data-orbit-toggle]');
    this.resetBtn = rootEl.querySelector('[data-orbit-reset]');
    this.filterBtns = Array.from(rootEl.querySelectorAll('[data-skill-filter]'));

    this.running = false;
    this.paused = false;
    this.hoveringNode = false;
    this.rafId = null;
    this.lastTime = performance.now();
    this.selectedId = null;
    this.activeFilter = 'all';

    // True 3D camera angles (yaw + pitch) & zoom
    this.rotY = 0.35;
    this.rotX = -0.18;
    this.velY = 0;
    this.velX = 0;
    this.targetRotY = null;
    this.targetRotX = null;
    this.zoom = 1.0;
    this.targetZoom = 1.0;

    this.dragActive = false;
    this.dragMoved = false;
    this.dragLastX = 0;
    this.dragLastY = 0;
    this.pointerX = 0;
    this.pointerY = 0;
    this.hasPointer = false;

    // Distribute all 18 skills across a rich 3D spherical volume (golden spiral + varied radii)
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const count = SKILLS_DATA.length;
    this.nodes = SKILLS_DATA.map((skill, idx) => {
      const t = (idx + 0.5) / count;
      const yUnit = 1 - 2 * t;
      const rHoriz = Math.sqrt(Math.max(0, 1 - yUnit * yUnit));
      const theta = goldenAngle * idx;
      // Varied shell depth (0.64 to 1.12) creates genuine foreground/midground/background layers
      const shell = 0.68 + ((idx * 37) % 11) / 24;
      const bx = Math.cos(theta) * rHoriz * shell;
      const by = yUnit * shell * 0.86;
      const bz = Math.sin(theta) * rHoriz * shell;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'orbit-node';
      btn.dataset.skillId = skill.id;
      btn.setAttribute('aria-label', `${skill.name}: tap for details`);
      btn.innerHTML = `
        <span class="orbit-ball-wrap">
          ${createSphereSVG(skill.spec, `orb-${instanceKey}-${skill.id}`)}
        </span>
        <span class="orbit-node-text">${skill.short}</span>
      `;
      this.nodesLayer.appendChild(btn);

      const node = {
        skill,
        el: btn,
        ballEl: btn.querySelector('.orbit-ball-wrap'),
        faceEl: btn.querySelector('.sphere-face'),
        bx, by, bz,
        phase: idx * 0.85,
        tiltOffset: ((idx % 5) - 2) * 7,
        nextBlink: 2.2 + ((idx * 1.7) % 4.5),
        blinkTimer: 0,
        hovered: false,
        sx: 0, sy: 0, sz: 0,
        bounce: 0
      };

      btn.addEventListener('pointerenter', () => {
        this.hoveringNode = true;
        node.hovered = true;
        node.bounce = 0.7;
      });
      btn.addEventListener('pointerleave', () => {
        this.hoveringNode = false;
        node.hovered = false;
      });
      btn.addEventListener('click', e => {
        e.stopPropagation();
        if (this.dragMoved) return;
        if (this.selectedId === skill.id) this.clearSelection();
        else this.selectSkill(skill.id);
      });
      return node;
    });

    this.nodeMap = new Map(this.nodes.map(n => [n.skill.id, n]));

    // Create subtle 3D constellation threads
    if (this.linesSvg) {
      this.lineEls = SKILL_LINKS.map(([aId, bId]) => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('stroke', 'rgba(99, 102, 241, 0.16)');
        line.setAttribute('stroke-width', '1');
        this.linesSvg.appendChild(line);
        return { line, a: this.nodeMap.get(aId), b: this.nodeMap.get(bId) };
      }).filter(item => item.a && item.b);
    } else {
      this.lineEls = [];
    }

    this._onPointerDown = e => {
      if (e.target.closest('.orbit-hud-top, .skill-float-overlay')) return;
      this.dragActive = true;
      this.dragMoved = false;
      this.dragLastX = e.clientX;
      this.dragLastY = e.clientY;
      this.targetRotY = null;
      this.targetRotX = null;
      this.stageEl.classList.add('dragging');
    };

    this._onPointerMove = e => {
      const rect = this.stageEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const rx = (e.clientX - rect.left) / rect.width;
        const ry = (e.clientY - rect.top) / rect.height;
        if (rx >= -0.1 && rx <= 1.1 && ry >= -0.1 && ry <= 1.1) {
          this.hasPointer = true;
          this.pointerX = e.clientX - rect.left;
          this.pointerY = e.clientY - rect.top;
        }
      }
      if (this.dragActive) {
        const dx = e.clientX - this.dragLastX;
        const dy = e.clientY - this.dragLastY;
        this.dragLastX = e.clientX;
        this.dragLastY = e.clientY;
        if (Math.hypot(dx, dy) > 2) this.dragMoved = true;
        this.rotY += dx * 0.0068;
        this.rotX = Math.max(-1.25, Math.min(1.25, this.rotX + dy * 0.0062));
        this.velY = dx * 0.0065;
        this.velX = dy * 0.0055;
      }
    };

    this._onPointerUp = () => {
      if (!this.dragActive) return;
      this.dragActive = false;
      this.stageEl.classList.remove('dragging');
      setTimeout(() => { this.dragMoved = false; }, 50);
    };

    this._onStageClick = e => {
      if (this.dragMoved) return;
      if (e.target.closest('.orbit-node, .orbit-hud-top, .skill-float-overlay')) return;
      if (this.selectedId) this.clearSelection();
    };

    this._onWheel = e => {
      if (e.target.closest('.skill-float-overlay')) return;
      // On the full Skills page, let normal vertical wheel scroll the page past the orbit;
      // pinch-to-zoom (ctrlKey/metaKey) still zooms the 3D cloud.
      if (this.stageEl.classList.contains('full-stage') && !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      e.stopPropagation();
      this.targetZoom = Math.max(0.72, Math.min(1.48, this.targetZoom - e.deltaY * 0.0009));
    };

    this.stageEl.addEventListener('pointerdown', this._onPointerDown);
    this.stageEl.addEventListener('click', this._onStageClick);
    this.stageEl.addEventListener('wheel', this._onWheel, { passive: false });
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('pointercancel', this._onPointerUp);

    if (this.toggleBtn) {
      this.toggleBtn.addEventListener('click', () => {
        this.paused = !this.paused;
        this.toggleBtn.classList.toggle('active', this.paused);
        this.toggleBtn.textContent = this.paused ? 'Resume' : 'Pause';
      });
    }

    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', () => {
        this.clearSelection();
        this.targetRotY = 0.35;
        this.targetRotX = -0.18;
        this.targetZoom = 1.0;
        this.velY = 0;
        this.velX = 0;
      });
    }

    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        this.setFilter(btn.dataset.skillFilter);
      });
    });

    this.renderFrame(0);
  }

  setFilter(filterKey) {
    this.activeFilter = filterKey;
    this.filterBtns.forEach(b => b.classList.toggle('active', b.dataset.skillFilter === filterKey));
    this.nodes.forEach(n => {
      const match = filterKey === 'all' || n.skill.category === filterKey;
      n.el.classList.toggle('dimmed', !match);
    });
  }

  selectSkill(skillId) {
    const node = this.nodeMap.get(skillId);
    if (!node) return;
    const skill = node.skill;
    this.selectedId = skillId;
    this.stageEl.classList.add('has-selection');

    this.nodes.forEach(n => {
      const isSel = n.skill.id === skillId;
      n.el.classList.toggle('selected', isSel);
      if (isSel) n.bounce = 1;
    });

    // Smoothly rotate camera so selected sphere glides toward the front (+Z)
    const desiredY = Math.atan2(-node.bx, node.bz);
    const horizDist = Math.hypot(node.bx, node.bz) || 0.001;
    const desiredX = Math.max(-0.9, Math.min(0.9, Math.atan2(node.by, horizDist) - 0.14));
    // Shortest angular path for yaw
    let deltaY = (desiredY - this.rotY) % (Math.PI * 2);
    if (deltaY > Math.PI) deltaY -= Math.PI * 2;
    if (deltaY < -Math.PI) deltaY += Math.PI * 2;
    this.targetRotY = this.rotY + deltaY;
    this.targetRotX = desiredX;
    this.velY = 0;
    this.velX = 0;

    if (this.snippetEl) {
      this.snippetEl.className = `skill-float-overlay open tone-${skill.tone}`;
      this.snippetEl.innerHTML = renderSkillSnippetHTML(skill, `${this.instanceKey}-sel`);
      const closeBtn = this.snippetEl.querySelector('[data-skill-close]');
      if (closeBtn) closeBtn.addEventListener('click', e => { e.stopPropagation(); this.clearSelection(); });
      this.snippetEl.querySelectorAll('[data-open-study]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          this.onOpenStudy(btn.dataset.openStudy);
        });
      });
    }
  }

  clearSelection() {
    this.selectedId = null;
    this.targetRotY = null;
    this.targetRotX = null;
    this.stageEl.classList.remove('has-selection');
    this.nodes.forEach(n => n.el.classList.remove('selected'));
    if (this.snippetEl) this.snippetEl.classList.remove('open');
  }

  renderFrame(dt) {
    if (!this.stageEl) return;
    const W = this.stageEl.clientWidth || 780;
    const H = this.stageEl.clientHeight || 480;
    if (W < 40 || H < 40) return;

    const cx = W / 2;
    const cy = this.selectedId ? H * 0.37 : H * 0.5;
    const radius = Math.min(W * 0.42, H * 0.44) * this.zoom;
    const focal = Math.max(460, Math.min(W, H) * 1.18);
    const nowSec = performance.now() * 0.001;

    this.zoom += (this.targetZoom - this.zoom) * Math.min(1, dt * 8);

    if (this.targetRotY !== null && this.targetRotX !== null) {
      const ease = Math.min(1, dt * 5.5);
      this.rotY += (this.targetRotY - this.rotY) * ease;
      this.rotX += (this.targetRotX - this.rotX) * ease;
      if (Math.abs(this.targetRotY - this.rotY) < 0.004 && Math.abs(this.targetRotX - this.rotX) < 0.004) {
        this.targetRotY = null;
        this.targetRotX = null;
      }
    } else if (!this.dragActive) {
      if (Math.abs(this.velY) > 0.0004 || Math.abs(this.velX) > 0.0004) {
        this.rotY += this.velY;
        this.rotX = Math.max(-1.25, Math.min(1.25, this.rotX + this.velX));
        const damp = Math.pow(0.06, dt);
        this.velY *= damp;
        this.velX *= damp;
      } else if (!this.paused && !this.selectedId) {
        const mult = this.hoveringNode ? 0.2 : 1;
        this.rotY += 0.16 * mult * dt;
        this.rotX += Math.sin(nowSec * 0.45) * 0.025 * mult * dt;
      }
    }

    const cosY = Math.cos(this.rotY);
    const sinY = Math.sin(this.rotY);
    const cosX = Math.cos(this.rotX);
    const sinX = Math.sin(this.rotX);
    const halfNode = W <= 480 ? 36 : W <= 720 ? 42 : 48;
    const spinSpeed = Math.hypot(this.velX, this.velY);
    const fastSpin = spinSpeed > 0.018;

    for (const n of this.nodes) {
      if (n.bounce > 0) n.bounce = Math.max(0, n.bounce - dt * 3.8);

      // Periodic natural blinks for lively faces
      if (dt > 0) {
        n.nextBlink -= dt;
        if (n.nextBlink <= 0) {
          n.blinkTimer = 0.13;
          n.nextBlink = 3.2 + Math.random() * 4.4;
        }
        if (n.blinkTimer > 0) n.blinkTimer = Math.max(0, n.blinkTimer - dt);
      }

      // Subtle organic zero-gravity bobbing in 3D space
      const bobX = Math.sin(nowSec * 0.7 + n.phase) * 0.028;
      const bobY = Math.cos(nowSec * 0.85 + n.phase * 1.3) * 0.028;
      const x0 = n.bx + bobX;
      const y0 = n.by + bobY;
      const z0 = n.bz;

      // Rotate around Y (yaw)
      const x1 = x0 * cosY + z0 * sinY;
      const z1 = -x0 * sinY + z0 * cosY;

      // Rotate around X (pitch)
      const y2 = y0 * cosX - z1 * sinX;
      const z2 = y0 * sinX + z1 * cosX;

      const zWorld = z2 * radius;
      const persp = focal / Math.max(140, focal - zWorld);
      n.sx = cx + x1 * radius * persp;
      n.sy = cy + y2 * radius * persp;
      n.sz = z2; // -1.1 (far back) to +1.1 (close front)

      const depth01 = Math.max(0, Math.min(1, (z2 + 1.05) / 2.1));
      const bounceBoost = n.bounce > 0 ? Math.sin(n.bounce * Math.PI) * 0.16 : 0;
      const scale = Math.max(0.38, Math.min(1.75, persp * n.skill.size * 0.82 + bounceBoost));
      const opacity = 0.34 + depth01 * 0.66;
      const isSel = n.skill.id === this.selectedId;
      const zIdx = isSel ? 55 : Math.round(10 + depth01 * 38);

      n.el.style.transform = `translate3d(${(n.sx - halfNode).toFixed(1)}px, ${(n.sy - halfNode).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      n.el.style.opacity = isSel ? '1' : opacity.toFixed(2);
      n.el.style.zIndex = String(zIdx);

      // Playful expressive facial reactions: excited gasp on hover, selection, or fast 3D spin!
      const isExcited = isSel || n.hovered || fastSpin || n.bounce > 0.35;
      n.el.classList.toggle('excited', isExcited);
      n.el.classList.toggle('blinking', !isExcited && n.blinkTimer > 0);

      // Gentle rolling head-tilt on the ball itself (keeps label upright underneath!)
      if (n.ballEl) {
        const sway = Math.sin(nowSec * 1.15 + n.phase) * 11 + n.tiltOffset + this.velY * 220;
        const hoverBoost = isSel ? 1.15 : (n.hovered ? 1.09 : 1);
        n.ballEl.style.transform = `rotate(${sway.toFixed(1)}deg) scale(${hoverBoost})`;
      }

      // Active 3D gaze tracking: eyes follow cursor or lean into orbital motion
      if (n.faceEl) {
        let fx = Math.sin(nowSec * 0.9 + n.phase) * 4.5 + this.velY * 140;
        let fy = Math.cos(nowSec * 1.1 + n.phase) * 3.5 + this.velX * 140;
        if (this.hasPointer) {
          const dx = this.pointerX - n.sx;
          const dy = this.pointerY - n.sy;
          const dist = Math.hypot(dx, dy) || 1;
          const pull = Math.min(10.5, dist / 28);
          fx = (dx / dist) * pull;
          fy = (dy / dist) * pull;
        }
        fx = Math.max(-12, Math.min(12, fx));
        fy = Math.max(-10, Math.min(10, fy));
        n.faceEl.setAttribute('transform', `translate(${fx.toFixed(1)}, ${fy.toFixed(1)})`);
      }
    }

    if (this.linesSvg && this.lineEls.length) {
      this.linesSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      for (const item of this.lineEls) {
        item.line.setAttribute('x1', item.a.sx.toFixed(1));
        item.line.setAttribute('y1', item.a.sy.toFixed(1));
        item.line.setAttribute('x2', item.b.sx.toFixed(1));
        item.line.setAttribute('y2', item.b.sy.toFixed(1));
        const avgDepth = Math.max(0, Math.min(1, ((item.a.sz + item.b.sz) * 0.5 + 1.05) / 2.1));
        const highlighted = this.selectedId && (item.a.skill.id === this.selectedId || item.b.skill.id === this.selectedId);
        item.line.setAttribute('stroke', highlighted ? 'rgba(79, 70, 229, 0.52)' : `rgba(99, 102, 241, ${(0.06 + avgDepth * 0.16).toFixed(2)})`);
        item.line.setAttribute('stroke-width', highlighted ? '1.8' : '1');
      }
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    const tick = now => {
      if (!this.running) return;
      const dt = Math.min(0.04, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.renderFrame(dt);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    this.running = false;
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
  }

  destroy() {
    this.stop();
    if (this.stageEl) {
      this.stageEl.removeEventListener('pointerdown', this._onPointerDown);
      this.stageEl.removeEventListener('click', this._onStageClick);
      this.stageEl.removeEventListener('wheel', this._onWheel);
    }
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('pointercancel', this._onPointerUp);
  }
}
