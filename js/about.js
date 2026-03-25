/* ============================================
   STAPEX ABOUT PAGE JAVASCRIPT
   ============================================ */

'use strict';

class AboutHeroCanvas {
  constructor() {
    this.canvas = document.getElementById('aboutHeroCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.time = 0;
    this.lines = [];
    this.resize();
    this.createLines();
    this.animate();
    window.addEventListener('resize', () => { this.resize(); this.createLines(); });
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.W = this.canvas.width;
    this.H = this.canvas.height;
  }

  createLines() {
    this.lines = [];
    for (let i = 0; i < 15; i++) {
      this.lines.push({
        y: (i / 15) * this.H,
        speed: 0.2 + Math.random() * 0.4,
        alpha: 0.02 + Math.random() * 0.04,
        phase: Math.random() * Math.PI * 2,
        thick: Math.random() > 0.8 ? 1 : 0.3,
      });
    }
  }

  animate() {
    const { ctx, W, H } = this;
    ctx.clearRect(0, 0, W, H);
    this.time += 0.005;

    // Subtle gradient
    const grad = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, W * 0.7);
    grad.addColorStop(0, 'rgba(10,132,255,0.04)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Flowing lines
    this.lines.forEach(line => {
      const y = line.y + Math.sin(this.time * line.speed + line.phase) * 20;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= W; x += 10) {
        const wy = y + Math.sin((x / W) * Math.PI * 4 + this.time * line.speed) * 15;
        ctx.lineTo(x, wy);
      }
      ctx.strokeStyle = `rgba(255,255,255,${line.alpha})`;
      ctx.lineWidth = line.thick;
      ctx.stroke();
    });

    // Central light
    const cx = W / 2, cy = H / 2;
    const pulse = 1 + 0.1 * Math.sin(this.time * 2);
    const lg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300 * pulse);
    lg.addColorStop(0, 'rgba(10,132,255,0.06)');
    lg.addColorStop(1, 'transparent');
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, W, H);

    requestAnimationFrame(() => this.animate());
  }
}

class WhatCanvas {
  constructor() {
    this.canvas = document.getElementById('whatCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.time = 0;
    this.resize();
    this.animate();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const parent = this.canvas.parentElement;
    this.canvas.width = parent.offsetWidth;
    this.canvas.height = parent.offsetHeight || 300;
    this.W = this.canvas.width;
    this.H = this.canvas.height;
  }

  animate() {
    const { ctx, W, H } = this;
    ctx.clearRect(0, 0, W, H);
    this.time += 0.006;

    const cx = W / 2, cy = H / 2;

    // Abstract road/lane lines (perspective)
    for (let i = 0; i < 8; i++) {
      const t = i / 8;
      const spread = t * W * 0.5;
      const alpha = (1 - t) * 0.08;
      ctx.beginPath();
      ctx.moveTo(cx, H);
      ctx.lineTo(cx - spread, 0);
      ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx, H);
      ctx.lineTo(cx + spread, 0);
      ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
      ctx.stroke();
    }

    // Moving dashes (road)
    for (let i = 0; i < 5; i++) {
      const progress = (this.time * 0.3 + i * 0.2) % 1;
      const y = H - progress * H;
      const xSpread = (1 - progress) * W * 0.02;
      ctx.beginPath();
      ctx.rect(cx - 2 - xSpread, y - 20 * progress, 4 + xSpread * 2, 10 * progress);
      ctx.fillStyle = `rgba(10,132,255,${0.15 * progress})`;
      ctx.fill();
    }

    // Glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.6);
    g.addColorStop(0, 'rgba(10,132,255,0.04)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    requestAnimationFrame(() => this.animate());
  }
}

class VisionCanvas {
  constructor() {
    this.canvas = document.getElementById('visionCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.time = 0;
    this.resize();
    this.animate();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const parent = this.canvas.parentElement;
    this.canvas.width = parent.offsetWidth;
    this.canvas.height = parent.offsetHeight;
    this.W = this.canvas.width;
    this.H = this.canvas.height;
  }

  animate() {
    const { ctx, W, H } = this;
    ctx.clearRect(0, 0, W, H);
    this.time += 0.004;

    const cx = W / 2, cy = H / 2;

    // Expanding rings
    for (let i = 0; i < 6; i++) {
      const r = (((this.time * 0.3) + i / 6) % 1) * Math.min(W, H) * 0.6;
      const alpha = (1 - r / (Math.min(W, H) * 0.6)) * 0.06;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(10,132,255,${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Central glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 200);
    g.addColorStop(0, 'rgba(10,132,255,0.1)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    requestAnimationFrame(() => this.animate());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new AboutHeroCanvas();
  new WhatCanvas();
  new VisionCanvas();
});
