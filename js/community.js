/* ============================================
   STAPEX COMMUNITY PAGE JAVASCRIPT
   ============================================ */

'use strict';

// ============ COMMUNITY HERO CANVAS ============
class CommHeroCanvas {
  constructor() {
    this.canvas = document.getElementById('commHeroCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.time = 0;
    this.riders = [];
    this.resize();
    this.createRiders();
    this.animate();
    window.addEventListener('resize', () => { this.resize(); this.createRiders(); });
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.W = this.canvas.width;
    this.H = this.canvas.height;
  }

  createRiders() {
    this.riders = [];
    const count = Math.floor(this.W / 200);
    for (let i = 0; i < count; i++) {
      this.riders.push({
        x: Math.random() * this.W,
        y: this.H * 0.4 + Math.random() * this.H * 0.3,
        speed: 1 + Math.random() * 2,
        size: 0.5 + Math.random() * 1.5,
        trail: [],
        color: Math.random() > 0.7 ? '#0a84ff' : '#ffffff',
      });
    }
  }

  animate() {
    const { ctx, W, H } = this;
    ctx.clearRect(0, 0, W, H);
    this.time += 0.01;

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#000000');
    sky.addColorStop(0.5, '#020206');
    sky.addColorStop(1, '#000000');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // City light horizon
    const horizon = H * 0.55;
    const horizonGrad = ctx.createLinearGradient(0, horizon - 30, 0, horizon + 30);
    horizonGrad.addColorStop(0, 'transparent');
    horizonGrad.addColorStop(0.5, 'rgba(10,132,255,0.06)');
    horizonGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = horizonGrad;
    ctx.fillRect(0, horizon - 30, W, 60);

    // City building silhouettes
    ctx.fillStyle = 'rgba(5,5,15,0.8)';
    this.drawCity(ctx, W, H);

    // Road (perspective)
    const roadGrad = ctx.createLinearGradient(W / 2, H, W / 2, H * 0.4);
    roadGrad.addColorStop(0, 'rgba(20,20,20,0.6)');
    roadGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = roadGrad;
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(W, H);
    ctx.lineTo(W * 0.6, H * 0.45);
    ctx.lineTo(W * 0.4, H * 0.45);
    ctx.closePath();
    ctx.fill();

    // Road markings
    for (let i = 0; i < 8; i++) {
      const progress = (i / 8 + this.time * 0.05) % 1;
      const y = H - progress * (H * 0.6);
      const perspScale = 1 - progress * 0.8;
      const w = 20 * perspScale;
      const x = W / 2;
      ctx.fillStyle = `rgba(255,255,255,${0.15 * perspScale})`;
      ctx.fillRect(x - w / 2, y - 15 * perspScale, w, 10 * perspScale);
    }

    // Rider light trails
    this.riders.forEach(rider => {
      rider.trail.push({ x: rider.x, y: rider.y, alpha: 0.6 });
      if (rider.trail.length > 20) rider.trail.shift();

      rider.x += rider.speed;
      if (rider.x > W + 50) {
        rider.x = -50;
        rider.trail = [];
      }

      // Draw trail
      rider.trail.forEach((pt, i) => {
        const alpha = (i / rider.trail.length) * pt.alpha * 0.3;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, rider.size * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = rider.color === '#0a84ff'
          ? `rgba(10,132,255,${alpha})`
          : `rgba(255,255,255,${alpha * 0.5})`;
        ctx.fill();
      });

      // Draw rider dot
      ctx.beginPath();
      ctx.arc(rider.x, rider.y, rider.size, 0, Math.PI * 2);
      ctx.fillStyle = rider.color === '#0a84ff'
        ? 'rgba(10,132,255,0.9)'
        : 'rgba(255,255,255,0.7)';
      ctx.fill();

      // Headlight glow
      const glow = ctx.createRadialGradient(rider.x + 10, rider.y, 0, rider.x + 10, rider.y, 20);
      glow.addColorStop(0, rider.color === '#0a84ff' ? 'rgba(10,132,255,0.2)' : 'rgba(255,255,200,0.15)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(rider.x - 10, rider.y - 20, 40, 40);
    });

    // Stars
    for (let i = 0; i < 50; i++) {
      const x = (Math.sin(i * 13.7) * 0.5 + 0.5) * W;
      const y = (Math.sin(i * 7.3) * 0.5 + 0.5) * H * 0.45;
      const alpha = 0.1 + 0.1 * Math.sin(this.time * 2 + i);
      ctx.beginPath();
      ctx.arc(x, y, 0.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    }

    requestAnimationFrame(() => this.animate());
  }

  drawCity(ctx, W, H) {
    const buildings = [];
    const seed = 42;
    for (let i = 0; i < 25; i++) {
      const x = (i / 25) * W;
      const bW = W / 20 + (((i * 7 + seed) % 5) * 8);
      const bH = 60 + ((i * 13 + seed) % 150);
      buildings.push({ x, width: bW, height: bH });
    }

    buildings.forEach(b => {
      const y = H * 0.55 - b.height;
      ctx.fillRect(b.x - b.width / 2, y, b.width - 2, b.height);

      // Windows
      const rows = Math.floor(b.height / 20);
      const cols = Math.floor(b.width / 12);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() > 0.6) {
            ctx.fillStyle = 'rgba(10,132,255,0.05)';
            ctx.fillRect(b.x - b.width / 2 + c * 12 + 2, y + r * 20 + 4, 6, 10);
          }
        }
      }
      ctx.fillStyle = 'rgba(5,5,15,0.8)';
    });
  }
}

// ============ JOIN CANVAS ============
class JoinCanvas {
  constructor() {
    this.canvas = document.getElementById('joinCanvas');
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
    this.time += 0.005;

    const cx = W / 2, cy = H / 2;

    // Pulsing rings
    for (let i = 0; i < 5; i++) {
      const r = (((this.time * 0.4) + i / 5) % 1) * Math.min(W, H);
      const alpha = (1 - r / Math.min(W, H)) * 0.05;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(10,132,255,${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Central glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 300);
    g.addColorStop(0, 'rgba(10,132,255,0.08)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    requestAnimationFrame(() => this.animate());
  }
}

// ============ GALLERY CANVAS EFFECTS ============
function initGalleryCanvases() {
  document.querySelectorAll('.gallery-img').forEach((div, i) => {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    div.style.position = 'relative';
    div.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let time = i * 1.5;

    const types = ['nightstreet', 'rider', 'detail', 'neon', 'urban', 'speed'];
    const type = types[i % types.length];

    const draw = () => {
      const w = div.offsetWidth;
      const h = div.offsetHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (!w || !h) { requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, w, h);
      time += 0.008;

      const cx = w / 2, cy = h / 2;

      if (type === 'nightstreet') {
        // Light trail effect
        for (let j = 0; j < 3; j++) {
          const y = h * 0.4 + j * h * 0.15;
          const len = w * 0.6;
          const xOff = ((time * 60 * (j + 1)) % (w * 1.5)) - w * 0.25;
          const lg = ctx.createLinearGradient(xOff, y, xOff + len, y);
          lg.addColorStop(0, 'transparent');
          lg.addColorStop(0.3, `rgba(10,132,255,${0.15 - j * 0.04})`);
          lg.addColorStop(0.5, `rgba(255,255,255,${0.2 - j * 0.06})`);
          lg.addColorStop(0.7, `rgba(10,132,255,${0.15 - j * 0.04})`);
          lg.addColorStop(1, 'transparent');
          ctx.strokeStyle = lg;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(xOff, y);
          ctx.lineTo(xOff + len, y);
          ctx.stroke();
        }
      } else if (type === 'rider') {
        // Abstract rider silhouette
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.arc(cx, cy + 20, 40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx - 60, cy + 20, 40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 60, cy + 20);
        ctx.lineTo(cx - 20, cy - 20);
        ctx.lineTo(cx + 20, cy - 20);
        ctx.lineTo(cx, cy + 20);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.stroke();
      } else {
        // Generic glow
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.5);
        g.addColorStop(0, `rgba(10,132,255,${0.05 + 0.03 * Math.sin(time)})`);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // Scanline
      ctx.fillStyle = `rgba(0,0,0,${0.3 + 0.05 * Math.sin(time * 0.5)})`;
      for (let row = 0; row < h; row += 3) {
        ctx.fillRect(0, row, w, 1);
      }

      requestAnimationFrame(draw);
    };

    draw();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  new CommHeroCanvas();
  new JoinCanvas();
  initGalleryCanvases();
});
