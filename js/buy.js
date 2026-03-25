/* ============================================
   STAPEX BUY / TEST RIDE PAGE JAVASCRIPT
   ============================================ */

'use strict';

// ============ HERO CANVAS ============
class BuyHeroCanvas {
  constructor() {
    this.canvas = document.getElementById('buyHeroCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.time = 0;
    this.resize();
    this.animate();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = this.canvas.parentElement.offsetHeight || 400;
    this.W = this.canvas.width;
    this.H = this.canvas.height;
  }

  animate() {
    const { ctx, W, H } = this;
    ctx.clearRect(0, 0, W, H);
    this.time += 0.008;

    const cx = W / 2, cy = H / 2;

    // Gradient
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H));
    g.addColorStop(0, 'rgba(10,132,255,0.07)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Converging lines
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const r = Math.min(W, H) * 0.6;
      const alpha = 0.03 + 0.02 * Math.sin(this.time + i);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r * 0.4);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = `rgba(10,132,255,${alpha})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Moving ring
    const r = 80 + 20 * Math.sin(this.time);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(10,132,255,0.1)';
    ctx.lineWidth = 1;
    ctx.stroke();

    requestAnimationFrame(() => this.animate());
  }
}

// ============ FORM INTERACTION ============
class BuyForm {
  constructor() {
    this.form = document.getElementById('buyForm');
    this.successEl = document.getElementById('buySuccess');
    if (!this.form) return;

    this.models = {
      lite: { name: 'LITE', price: '¥4,999' },
      core: { name: 'CORE', price: '¥7,999' },
      pro: { name: 'PRO', price: '¥12,999' },
    };

    this.init();
  }

  init() {
    // Model selection
    this.form.querySelectorAll('input[name="model"]').forEach(input => {
      input.addEventListener('change', () => {
        this.updateModelCards(input.value);
        this.updateSummary();
      });
    });

    // City selection
    this.form.querySelectorAll('input[name="city"]').forEach(input => {
      input.addEventListener('change', () => {
        this.updateCityCards(input.value);
        this.updateSummary();
      });
    });

    // Intent selection
    this.form.querySelectorAll('input[name="intent"]').forEach(input => {
      input.addEventListener('change', () => {
        this.updateIntentCards(input.value);
        this.updateSummary();
      });
    });

    // Date
    const dateInput = document.getElementById('date');
    if (dateInput) {
      // Set min date to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.min = tomorrow.toISOString().split('T')[0];

      dateInput.addEventListener('change', () => this.updateSummary());
    }

    // Form submit
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });
  }

  updateModelCards(selected) {
    this.form.querySelectorAll('.model-option-card').forEach(card => {
      card.classList.remove('selected');
    });
    const selectedInput = this.form.querySelector(`input[name="model"][value="${selected}"]`);
    if (selectedInput) {
      selectedInput.nextElementSibling.classList.add('selected');
    }
  }

  updateCityCards(selected) {
    this.form.querySelectorAll('.city-card').forEach(card => {
      card.classList.remove('selected');
    });
    const selectedInput = this.form.querySelector(`input[name="city"][value="${selected}"]`);
    if (selectedInput) {
      selectedInput.nextElementSibling.classList.add('selected');
    }
  }

  updateIntentCards(selected) {
    this.form.querySelectorAll('.intent-card').forEach(card => {
      card.classList.remove('selected');
    });
    const selectedInput = this.form.querySelector(`input[name="intent"][value="${selected}"]`);
    if (selectedInput) {
      selectedInput.nextElementSibling.classList.add('selected');
    }
  }

  updateSummary() {
    const model = this.form.querySelector('input[name="model"]:checked')?.value || 'core';
    const city = this.form.querySelector('input[name="city"]:checked')?.value || 'Shanghai';
    const intent = this.form.querySelector('input[name="intent"]:checked')?.value || 'testride';
    const date = document.getElementById('date')?.value;

    const nameEl = document.getElementById('sumModelName');
    const priceEl = document.getElementById('sumPrice');
    const cityEl = document.getElementById('sumCity');
    const intentEl = document.getElementById('sumIntent');
    const dateEl = document.getElementById('sumDate');

    if (nameEl) {
      nameEl.style.opacity = '0';
      setTimeout(() => {
        nameEl.textContent = this.models[model]?.name || 'CORE';
        nameEl.style.opacity = '1';
        nameEl.style.transition = 'opacity 0.3s ease';
      }, 150);
    }

    if (priceEl) priceEl.textContent = this.models[model]?.price || '¥7,999';
    if (cityEl) cityEl.textContent = city;
    if (intentEl) intentEl.textContent = intent === 'testride' ? 'Test Ride' : 'Order';
    if (dateEl) dateEl.textContent = date ? this.formatDate(date) : 'TBD';
  }

  formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  handleSubmit() {
    const model = this.form.querySelector('input[name="model"]:checked')?.value || 'core';
    const city = this.form.querySelector('input[name="city"]:checked')?.value || 'Shanghai';
    const intent = this.form.querySelector('input[name="intent"]:checked')?.value || 'testride';
    const date = document.getElementById('date')?.value;
    const firstName = document.getElementById('firstName')?.value;
    const lastName = document.getElementById('lastName')?.value;
    const phone = document.getElementById('phone')?.value;
    const email = document.getElementById('email')?.value;

    // Build success summary
    const summary = document.getElementById('successSummary');
    if (summary) {
      summary.innerHTML = `
        <div><span>Name</span><span>${firstName} ${lastName}</span></div>
        <div><span>Model</span><span>STAPEX ${model.toUpperCase()}</span></div>
        <div><span>City</span><span>${city}</span></div>
        <div><span>Type</span><span>${intent === 'testride' ? 'Test Ride' : 'Order'}</span></div>
        <div><span>Date</span><span>${date ? this.formatDate(date) : 'TBD'}</span></div>
        <div><span>Contact</span><span>${email}</span></div>
      `;
    }

    // Show success
    this.form.style.opacity = '0';
    this.form.style.transition = 'opacity 0.4s ease';
    setTimeout(() => {
      this.form.style.display = 'none';
      this.successEl.style.display = 'block';
      this.successEl.style.opacity = '0';
      setTimeout(() => {
        this.successEl.style.opacity = '1';
        this.successEl.style.transition = 'opacity 0.4s ease';
      }, 50);
    }, 400);

    // Scroll to top of form area
    document.querySelector('.buy-form-side').scrollIntoView({ behavior: 'smooth' });
  }
}

// ============ FIELD FOCUS EFFECTS ============
function initFieldEffects() {
  document.querySelectorAll('.field-input').forEach(input => {
    input.addEventListener('focus', () => {
      const label = input.previousElementSibling;
      if (label && label.classList.contains('field-label')) {
        label.style.color = 'var(--blue)';
      }
    });

    input.addEventListener('blur', () => {
      const label = input.previousElementSibling;
      if (label && label.classList.contains('field-label')) {
        label.style.color = '';
      }
    });
  });
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  new BuyHeroCanvas();
  new BuyForm();
  initFieldEffects();
});
