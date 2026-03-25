/* ============================================
   STAPEX HOME PAGE — HERO CANVAS ANIMATION
   ============================================ */

class HeroCanvas {
  constructor() {
    this.canvas = document.getElementById('heroCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: 0, y: 0 };
    this.resize();
    this.createParticles();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.W = this.canvas.width;
    this.H = this.canvas.height;
  }

  createParticles() {
    this.particles = [];
    const count = Math.floor((this.W * this.H) / 18000);
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.W,
        y: Math.random() * this.H,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.85 ? '#0a84ff' : '#ffffff',
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.createParticles();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
  }

  drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.08;
          this.ctx.beginPath();
          this.ctx.strokeStyle = `rgba(10, 132, 255, ${alpha})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
        }
      }
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.W, this.H);

    this.particles.forEach(p => {
      // Mouse repulsion
      const dx = p.x - this.mouse.x;
      const dy = p.y - this.mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        const force = (100 - dist) / 100 * 0.5;
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      }

      // Velocity damping
      p.vx *= 0.98;
      p.vy *= 0.98;

      p.x += p.vx;
      p.y += p.vy;

      // Wrap around
      if (p.x < 0) p.x = this.W;
      if (p.x > this.W) p.x = 0;
      if (p.y < 0) p.y = this.H;
      if (p.y > this.H) p.y = 0;

      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color === '#0a84ff'
        ? `rgba(10, 132, 255, ${p.alpha})`
        : `rgba(255, 255, 255, ${p.alpha * 0.6})`;
      this.ctx.fill();
    });

    this.drawConnections();
    requestAnimationFrame(() => this.animate());
  }
}

// ============ LINEUP CARD TILT ============
function initCardTilt() {
  document.querySelectorAll('.lineup-card, .feature-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -4;
      const rotateY = (x - centerX) / centerX * 4;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ============ LIFESTYLE VISUAL DECORATION ============
function initLifestyleDecoration() {
  // Add geometric shapes to lifestyle boxes
  const boxes = [
    { el: '.night-ride', shapes: true },
    { el: '.city', shapes: true },
  ];

  boxes.forEach(({ el, shapes }) => {
    const container = document.querySelector(el);
    if (!container || !shapes) return;

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    const resizeCanvas = () => {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
      drawShapes(ctx, canvas.width, canvas.height, el);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  });
}

function drawShapes(ctx, w, h, type) {
  ctx.clearRect(0, 0, w, h);

  if (type === '.night-ride') {
    // Light streaks
    for (let i = 0; i < 8; i++) {
      const y = h * 0.3 + i * (h * 0.05);
      const len = Math.random() * 200 + 100;
      const x = Math.random() * w;
      const grad = ctx.createLinearGradient(x, y, x + len, y);
      grad.addColorStop(0, 'rgba(10,132,255,0)');
      grad.addColorStop(0.5, `rgba(10,132,255,${0.05 + Math.random() * 0.1})`);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 0.5 + Math.random();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y + (Math.random() - 0.5) * 10);
      ctx.stroke();
    }

    // Large text art
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.font = `bold ${Math.min(w * 0.5, 200)}px "Space Grotesk", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('RIDE', w / 2, h * 0.65);
  } else {
    // City grid
    ctx.strokeStyle = 'rgba(10,132,255,0.06)';
    ctx.lineWidth = 0.5;
    const grid = 40;
    for (let x = 0; x < w; x += grid) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += grid) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(255,255,255,0.02)';
    ctx.font = `bold ${Math.min(w * 0.4, 160)}px "Space Grotesk", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('CITY', w / 2, h * 0.65);
  }
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  new HeroCanvas();
  initCardTilt();
  initLifestyleDecoration();
});
