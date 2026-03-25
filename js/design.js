/* ============================================
   STAPEX DESIGN PAGE JAVASCRIPT
   ============================================ */

'use strict';

// ============ HERO CANVAS ============
class DesignHeroCanvas {
  constructor() {
    this.canvas = document.getElementById('designHeroCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.time = 0;
    this.resize();
    this.animate();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.W = this.canvas.width;
    this.H = this.canvas.height;
  }

  animate() {
    const { ctx, W, H } = this;
    ctx.clearRect(0, 0, W, H);
    this.time += 0.005;

    // Dark gradient background
    const bg = ctx.createRadialGradient(W / 2, H * 0.4, 0, W / 2, H * 0.4, W * 0.8);
    bg.addColorStop(0, 'rgba(10,132,255,0.05)');
    bg.addColorStop(1, 'transparent');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Geometric lines - motorcycle-inspired
    const cx = W / 2, cy = H / 2;

    // Rotating abstract geometry
    ctx.save();
    ctx.translate(cx, cy);

    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + this.time * 0.2;
      const r = Math.min(W, H) * 0.35;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r * 0.6);
      ctx.strokeStyle = `rgba(255,255,255,${0.015 + 0.01 * Math.sin(this.time + i)})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Ellipse orbit (wheel-like)
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.min(W, H) * 0.4, Math.min(W, H) * 0.25, this.time * 0.1, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(10,132,255,0.08)';
    ctx.lineWidth = 0.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(0, 0, Math.min(W, H) * 0.3, Math.min(W, H) * 0.18, -this.time * 0.15, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 0.5;
    ctx.stroke();

    ctx.restore();

    // Horizontal scan lines
    for (let i = 0; i < 40; i++) {
      const y = (i / 40) * H;
      const alpha = 0.008 * (1 + Math.sin(this.time * 0.5 + i * 0.3));
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
      ctx.lineWidth = 0.3;
      ctx.stroke();
    }

    // Moving light point
    const lx = cx + Math.cos(this.time) * W * 0.3;
    const ly = cy + Math.sin(this.time * 0.7) * H * 0.2;
    const lightGrad = ctx.createRadialGradient(lx, ly, 0, lx, ly, 80);
    lightGrad.addColorStop(0, 'rgba(10,132,255,0.12)');
    lightGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = lightGrad;
    ctx.beginPath();
    ctx.arc(lx, ly, 80, 0, Math.PI * 2);
    ctx.fill();

    requestAnimationFrame(() => this.animate());
  }
}

// ============ PROBLEM CANVAS ============
class ProblemCanvas {
  constructor() {
    this.canvas = document.getElementById('problemCanvas');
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
    this.time += 0.006;

    // Cross-hatch pattern
    const spacing = 60;
    for (let x = 0; x < W; x += spacing) {
      for (let y = 0; y < H; y += spacing) {
        const alpha = 0.03 * Math.abs(Math.sin(this.time * 0.5 + x * 0.01 + y * 0.01));
        ctx.beginPath();
        ctx.rect(x, y, spacing * 0.5, spacing * 0.5);
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }

    // Big X - restriction symbol
    const cx = W * 0.7, cy = H * 0.4;
    const size = Math.min(W, H) * 0.3;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.time * 0.05);
    ctx.beginPath();
    ctx.moveTo(-size, -size);
    ctx.lineTo(size, size);
    ctx.moveTo(size, -size);
    ctx.lineTo(-size, size);
    ctx.strokeStyle = 'rgba(255,0,0,0.04)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    requestAnimationFrame(() => this.animate());
  }
}

// ============ DESIGN LANGUAGE CANVASES ============
class DLCanvas {
  constructor(id, type) {
    this.canvas = document.getElementById(id);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.type = type;
    this.time = 0;
    this.resize();
    this.animate();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const parent = this.canvas.parentElement;
    this.canvas.width = parent.offsetWidth || 600;
    this.canvas.height = parent.offsetHeight || 600;
    this.W = this.canvas.width;
    this.H = this.canvas.height;
  }

  animate() {
    const { ctx, W, H, type } = this;
    ctx.clearRect(0, 0, W, H);
    this.time += 0.008;

    const draws = {
      frame: () => this.drawFrame(ctx, W, H),
      proportion: () => this.drawProportion(ctx, W, H),
      light: () => this.drawLightDL(ctx, W, H),
      structure: () => this.drawStructure(ctx, W, H),
    };

    (draws[type] || (() => {}))();
    requestAnimationFrame(() => this.animate());
  }

  drawFrame(ctx, w, h) {
    const cx = w / 2, cy = h / 2;
    // Trellis frame pattern
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;

    // Main frame triangles
    const pts = [
      [cx - 120, cy + 60], // rear axle
      [cx + 120, cy + 60], // front axle
      [cx + 80, cy - 60],  // headstock
      [cx - 60, cy - 80],  // seat post
      [cx - 40, cy - 20],  // mid
    ];

    const connects = [[0,4],[0,3],[3,4],[4,1],[1,2],[2,4],[0,2]];
    connects.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(pts[a][0], pts[a][1]);
      ctx.lineTo(pts[b][0], pts[b][1]);
      ctx.stroke();
    });

    // Wheels
    [pts[0], pts[1]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 50, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.stroke();
      // Spoke highlight
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + this.time;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle) * 50, y + Math.sin(angle) * 50);
        ctx.strokeStyle = `rgba(10,132,255,${0.06 + 0.04 * Math.sin(this.time * 2 + i)})`;
        ctx.stroke();
      }
    });

    // Glow on key joint
    const [gx, gy] = pts[4];
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 40);
    g.addColorStop(0, 'rgba(10,132,255,0.15)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, 40, 0, Math.PI * 2);
    ctx.fill();

    // Dot at joints
    pts.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(10,132,255,0.5)';
      ctx.fill();
    });
  }

  drawProportion(ctx, w, h) {
    const cx = w / 2, cy = h * 0.6;
    // Low long silhouette
    // Ground line
    ctx.beginPath();
    ctx.moveTo(cx - 200, cy + 80);
    ctx.lineTo(cx + 200, cy + 80);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 0.5;
    ctx.stroke();

    // Bike outline - wide, low stance
    const outline = [
      [cx - 160, cy + 80], [cx - 120, cy - 10], [cx - 60, cy - 40],
      [cx + 20, cy - 50], [cx + 100, cy - 30], [cx + 150, cy + 80]
    ];

    // Fill silhouette
    ctx.beginPath();
    ctx.moveTo(outline[0][0], outline[0][1]);
    outline.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Proportion lines
    const annotations = [
      { x1: cx - 160, y1: cy - 100, x2: cx + 150, y2: cy - 100, label: 'Extended Wheelbase' },
      { x1: cx - 160, y1: cy + 80, x2: cx - 160, y2: cy - 10, label: 'Low Profile' },
    ];

    annotations.forEach(({ x1, y1, x2, y2 }) => {
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(10,132,255,0.3)';
      ctx.lineWidth = 0.5;
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Scanning highlight
    const scanX = cx - 180 + ((this.time * 50) % 360);
    const scanGrad = ctx.createLinearGradient(scanX, 0, scanX + 40, h);
    scanGrad.addColorStop(0, 'transparent');
    scanGrad.addColorStop(0.5, 'rgba(10,132,255,0.06)');
    scanGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = scanGrad;
    ctx.fillRect(0, 0, w, h);
  }

  drawLightDL(ctx, w, h) {
    const cx = w / 2, cy = h * 0.45;
    
    // DRL strip - signature
    const drlW = 180;
    const drl = ctx.createLinearGradient(cx - drlW, cy, cx + drlW, cy);
    drl.addColorStop(0, 'transparent');
    drl.addColorStop(0.2, 'rgba(10,132,255,0.4)');
    drl.addColorStop(0.5, 'rgba(255,255,255,0.95)');
    drl.addColorStop(0.8, 'rgba(10,132,255,0.4)');
    drl.addColorStop(1, 'transparent');

    ctx.beginPath();
    ctx.moveTo(cx - drlW, cy);
    ctx.quadraticCurveTo(cx, cy - 20, cx + drlW, cy);
    ctx.strokeStyle = drl;
    ctx.lineWidth = 2 + Math.sin(this.time * 2) * 0.8;
    ctx.stroke();

    // Light beams
    for (let i = 0; i < 7; i++) {
      const spread = ((i / 6) - 0.5) * 120;
      const len = 120 + (Math.sin(this.time + i) * 20);
      ctx.beginPath();
      ctx.moveTo(cx + spread * 0.3, cy + 10);
      ctx.lineTo(cx + spread, cy + len);
      const beamGrad = ctx.createLinearGradient(cx, cy, cx, cy + len);
      beamGrad.addColorStop(0, `rgba(10,132,255,${0.12 - i * 0.01})`);
      beamGrad.addColorStop(1, 'transparent');
      ctx.strokeStyle = beamGrad;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Glow halo
    const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, 100);
    halo.addColorStop(0, 'rgba(10,132,255,0.15)');
    halo.addColorStop(1, 'transparent');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, 100, 0, Math.PI * 2);
    ctx.fill();

    // Dots along DRL
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const x = cx - drlW + t * drlW * 2;
      const y = cy - Math.sin(t * Math.PI) * 20;
      const alpha = 0.4 + 0.4 * Math.sin(this.time * 3 + i * 0.8);
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    }
  }

  drawStructure(ctx, w, h) {
    const cx = w / 2, cy = h / 2;
    
    // Exposed mechanical drawing style
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 0.5;
    
    // Grid background
    for (let x = 0; x < w; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Motor component drawing
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.time * 0.3);

    // Outer ring
    ctx.beginPath();
    ctx.arc(0, 0, 80, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner ring
    ctx.beginPath();
    ctx.arc(0, 0, 50, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(10,132,255,0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Coil representations
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const x1 = Math.cos(angle) * 55;
      const y1 = Math.sin(angle) * 55;
      const x2 = Math.cos(angle) * 75;
      const y2 = Math.sin(angle) * 75;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Center
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(10,132,255,0.3)';
    ctx.fill();

    ctx.restore();

    // Dimension annotations
    ctx.setLineDash([3, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, 80, 0, Math.PI * 0.5);
    ctx.strokeStyle = 'rgba(10,132,255,0.2)';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

// ============ CLOSING CANVAS ============
class ClosingCanvas {
  constructor() {
    this.canvas = document.getElementById('closingCanvas');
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

    // Radial gradient glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.5);
    g.addColorStop(0, 'rgba(10,132,255,0.08)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Concentric ellipses
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, i * 120, i * 70, this.time * 0.1, 0, Math.PI * 2);
      const alpha = 0.04 * (1 - i / 6) * Math.abs(Math.sin(this.time + i));
      ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    requestAnimationFrame(() => this.animate());
  }
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  new DesignHeroCanvas();
  new ProblemCanvas();
  new DLCanvas('frameCanvas', 'frame');
  new DLCanvas('proportionCanvas', 'proportion');
  new DLCanvas('lightCanvas', 'light');
  new DLCanvas('structureCanvas', 'structure');
  new ClosingCanvas();
});
