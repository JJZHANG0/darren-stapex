/* ============================================
   STAPEX PRODUCT PAGE JAVASCRIPT
   ============================================ */

'use strict';

// ============ PRODUCT VISUAL CANVAS ============
class ProductVisual {
  constructor() {
    this.canvas = document.getElementById('productVisualCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.canvas.width = 500;
    this.canvas.height = 500;
    this.time = 0;
    this.animate();
  }

  animate() {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    this.time += 0.012;

    // Draw bike-like abstract shape
    ctx.save();
    ctx.translate(cx, cy);

    // Outer arc
    ctx.beginPath();
    ctx.arc(0, 0, 140, this.time, this.time + Math.PI * 1.5);
    ctx.strokeStyle = 'rgba(10,132,255,0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Inner glow circle
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 100);
    grad.addColorStop(0, 'rgba(10,132,255,0.08)');
    grad.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(0, 0, 100, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Spokes
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + this.time * 0.5;
      const r1 = 40;
      const r2 = 130;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * r1, Math.sin(angle) * r1);
      ctx.lineTo(Math.cos(angle) * r2, Math.sin(angle) * r2);
      ctx.strokeStyle = `rgba(255,255,255,${0.03 + 0.02 * Math.sin(this.time + i)})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Center hub
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(10,132,255,0.5)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fill();

    // Data points on ring
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2 + this.time * 0.3;
      const r = 140;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      const alpha = 0.3 + 0.5 * Math.abs(Math.sin(this.time * 2 + i));
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(10,132,255,${alpha})`;
      ctx.fill();
    }

    // Scan line
    const scanAngle = this.time * 2;
    const grad2 = ctx.createLinearGradient(0, 0, Math.cos(scanAngle) * 150, Math.sin(scanAngle) * 150);
    grad2.addColorStop(0, 'rgba(10,132,255,0.2)');
    grad2.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 150, scanAngle, scanAngle + 0.6);
    ctx.closePath();
    ctx.fillStyle = grad2;
    ctx.fill();

    ctx.restore();
    requestAnimationFrame(() => this.animate());
  }
}

// ============ DESIGN CANVASES ============
class DesignCanvas {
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
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 400;
    this.canvas.height = rect.height || 400;
  }

  animate() {
    const { ctx, canvas, type } = this;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    this.time += 0.008;

    if (type === 'stance') {
      this.drawStance(ctx, w, h);
    } else if (type === 'finish') {
      this.drawFinish(ctx, w, h);
    } else {
      this.drawLight(ctx, w, h);
    }

    requestAnimationFrame(() => this.animate());
  }

  drawStance(ctx, w, h) {
    const cx = w / 2, cy = h / 2;
    // Silhouette lines
    ctx.strokeStyle = 'rgba(10,132,255,0.15)';
    ctx.lineWidth = 0.5;
    // Grid perspective
    for (let i = 0; i < 12; i++) {
      const x = (i / 12) * w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(cx + (x - cx) * 2, h);
      ctx.stroke();
    }
    // Horizontal lines
    for (let i = 0; i < 8; i++) {
      const y = (i / 8) * h;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y + (Math.sin(this.time + i * 0.5) * 5));
      ctx.stroke();
    }
    // Center abstract bike shape
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(w * 0.3, h * 0.65, 40, 40, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(w * 0.7, h * 0.65, 40, 40, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(w * 0.3, h * 0.65);
    ctx.lineTo(w * 0.45, h * 0.4);
    ctx.lineTo(w * 0.7, h * 0.4);
    ctx.lineTo(w * 0.7, h * 0.65);
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.stroke();
    // Glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 150);
    g.addColorStop(0, 'rgba(10,132,255,0.05)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  drawFinish(ctx, w, h) {
    const cx = w / 2, cy = h / 2;
    // Metal texture lines
    for (let i = 0; i < 30; i++) {
      const y = (i / 30) * h;
      const alpha = 0.02 + 0.03 * Math.abs(Math.sin(this.time * 2 + i * 0.3));
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y + Math.sin(i * 0.5) * 3);
      ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
    // Shine effect
    const shine = ctx.createLinearGradient(
      cx + Math.cos(this.time) * 100, 0,
      cx + Math.cos(this.time) * 100 + 80, h
    );
    shine.addColorStop(0, 'transparent');
    shine.addColorStop(0.5, 'rgba(255,255,255,0.04)');
    shine.addColorStop(1, 'transparent');
    ctx.fillStyle = shine;
    ctx.fillRect(0, 0, w, h);
    // Circle detail
    ctx.beginPath();
    ctx.arc(cx, cy, 60, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 30, this.time, this.time + Math.PI);
    ctx.strokeStyle = 'rgba(10,132,255,0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  drawLight(ctx, w, h) {
    const cx = w / 2, cy = h / 2;
    // Light beam effect
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2 + this.time * 0.5;
      const len = 150;
      const alpha = 0.1 + 0.05 * Math.sin(this.time * 2 + i);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len * 0.4);
      ctx.strokeStyle = `rgba(10,132,255,${alpha})`;
      ctx.lineWidth = 2 - i * 0.3;
      ctx.stroke();
    }
    // DRL light strip (signature)
    ctx.beginPath();
    ctx.moveTo(cx - 80, cy - 10);
    ctx.quadraticCurveTo(cx, cy - 25, cx + 80, cy - 10);
    const lgrd = ctx.createLinearGradient(cx - 80, 0, cx + 80, 0);
    lgrd.addColorStop(0, 'transparent');
    lgrd.addColorStop(0.3, 'rgba(10,132,255,0.6)');
    lgrd.addColorStop(0.5, 'rgba(255,255,255,0.9)');
    lgrd.addColorStop(0.7, 'rgba(10,132,255,0.6)');
    lgrd.addColorStop(1, 'transparent');
    ctx.strokeStyle = lgrd;
    ctx.lineWidth = 2 + Math.sin(this.time * 3) * 0.5;
    ctx.stroke();
    // Halo
    const halo = ctx.createRadialGradient(cx, cy - 10, 0, cx, cy - 10, 80);
    halo.addColorStop(0, 'rgba(10,132,255,0.12)');
    halo.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(cx, cy - 10, 80, 0, Math.PI * 2);
    ctx.fillStyle = halo;
    ctx.fill();
  }
}

// ============ MODEL SWITCHER ============
class ModelSwitcher {
  constructor() {
    this.btns = document.querySelectorAll('.model-btn');
    this.models = {
      lite: {
        name: 'LITE',
        tagline: '"Pure. Minimal. The Entry Point to the Identity."',
        speed: '25', range: '60', weight: '17'
      },
      core: {
        name: 'CORE',
        tagline: '"The Perfect Balance of Design and Power."',
        speed: '35', range: '80', weight: '21'
      },
      pro: {
        name: 'PRO',
        tagline: '"Maximum Performance. Unmatched Presence."',
        speed: '45', range: '120', weight: '24'
      }
    };
    this.init();
  }

  init() {
    this.btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const model = btn.dataset.model;
        this.switchModel(model, btn);
      });
    });
  }

  switchModel(model, btn) {
    this.btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const data = this.models[model];
    if (!data) return;

    const nameEl = document.getElementById('modelName');
    const tagEl = document.getElementById('productTagline');

    if (nameEl) {
      nameEl.style.opacity = '0';
      nameEl.style.transform = 'translateY(20px)';
      setTimeout(() => {
        nameEl.textContent = data.name;
        nameEl.style.transition = 'all 0.4s ease';
        nameEl.style.opacity = '1';
        nameEl.style.transform = 'translateY(0)';
      }, 200);
    }

    if (tagEl) {
      tagEl.style.opacity = '0';
      setTimeout(() => {
        tagEl.textContent = data.tagline;
        tagEl.style.transition = 'opacity 0.4s ease';
        tagEl.style.opacity = '1';
      }, 300);
    }
  }
}

// ============ RIDE BARS ANIMATION ============
function initRideBars() {
  const bars = document.querySelectorAll('.ride-bar-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.dataset.width;
        setTimeout(() => {
          entry.target.style.width = width + '%';
        }, 200);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  new ProductVisual();
  new DesignCanvas('designCanvas1', 'stance');
  new DesignCanvas('designCanvas2', 'finish');
  new DesignCanvas('designCanvas3', 'light');
  new ModelSwitcher();
  initRideBars();
});
