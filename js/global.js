/* ============================================
   STAPEX GLOBAL JAVASCRIPT
   Animations, Interactions, Navigation
   ============================================ */

'use strict';

// ============ CUSTOM CURSOR ============
class Cursor {
  constructor() {
    this.cursor = document.querySelector('.cursor');
    this.ring = document.querySelector('.cursor-ring');
    this.x = 0; this.y = 0;
    this.ringX = 0; this.ringY = 0;
    if (!this.cursor || !this.ring) return;
    this.init();
  }

  init() {
    document.addEventListener('mousemove', (e) => {
      this.x = e.clientX;
      this.y = e.clientY;
      this.cursor.style.left = this.x + 'px';
      this.cursor.style.top = this.y + 'px';
    });

    this.animateRing();

    document.querySelectorAll('a, button, .hover-target').forEach(el => {
      el.addEventListener('mouseenter', () => this.ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => this.ring.classList.remove('hover'));
    });
  }

  animateRing() {
    this.ringX += (this.x - this.ringX) * 0.12;
    this.ringY += (this.y - this.ringY) * 0.12;
    this.ring.style.left = this.ringX + 'px';
    this.ring.style.top = this.ringY + 'px';
    requestAnimationFrame(() => this.animateRing());
  }
}

// ============ NAVIGATION ============
class Navigation {
  constructor() {
    this.nav = document.querySelector('.nav');
    this.hamburger = document.querySelector('.nav-hamburger');
    this.mobileMenu = document.querySelector('.mobile-menu');
    this.isOpen = false;
    if (!this.nav) return;
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.onScroll(), { passive: true });

    if (this.hamburger && this.mobileMenu) {
      this.hamburger.addEventListener('click', () => this.toggleMenu());
      this.mobileMenu.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => this.closeMenu());
      });
    }

    // Set active link
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a => {
      const href = a.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html') || 
          (path === 'index.html' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  }

  onScroll() {
    if (window.scrollY > 40) {
      this.nav.classList.add('scrolled');
    } else {
      this.nav.classList.remove('scrolled');
    }
  }

  toggleMenu() {
    this.isOpen ? this.closeMenu() : this.openMenu();
  }

  openMenu() {
    this.isOpen = true;
    this.mobileMenu.classList.add('open');
    this.hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeMenu() {
    this.isOpen = false;
    this.mobileMenu.classList.remove('open');
    this.hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// ============ SCROLL REVEAL ============
class ScrollReveal {
  constructor() {
    this.elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    this.init();
  }

  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });

    this.elements.forEach(el => observer.observe(el));
  }
}

// ============ PARALLAX ============
class Parallax {
  constructor() {
    this.elements = document.querySelectorAll('[data-parallax]');
    if (!this.elements.length) return;
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.update(), { passive: true });
  }

  update() {
    const scrollY = window.scrollY;
    this.elements.forEach(el => {
      const speed = parseFloat(el.dataset.parallax) || 0.3;
      const rect = el.getBoundingClientRect();
      const offsetTop = rect.top + scrollY;
      const relativeScroll = scrollY - offsetTop + window.innerHeight;
      const translateY = relativeScroll * speed * -1;
      el.style.transform = `translateY(${translateY}px)`;
    });
  }
}

// ============ NUMBER COUNTER ============
class Counter {
  constructor() {
    this.elements = document.querySelectorAll('[data-count]');
    if (!this.elements.length) return;
    this.init();
  }

  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    this.elements.forEach(el => observer.observe(el));
  }

  animateCount(el) {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const start = performance.now();
    const suffix = el.dataset.suffix || '';

    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  }
}

// ============ SMOOTH SCROLL LINKS ============
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============ PAGE TRANSITION ============
function initPageTransition() {
  const links = document.querySelectorAll('a[href]:not([href^="#"]):not([href^="mailto"]):not([href^="tel"]):not([target="_blank"])');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('http') && !href.startsWith('//')) {
        e.preventDefault();
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease';
        setTimeout(() => { window.location.href = href; }, 300);
      }
    });
  });
}

// ============ TEXT SPLIT ANIMATION ============
class TextReveal {
  constructor() {
    this.elements = document.querySelectorAll('[data-text-reveal]');
    this.init();
  }

  init() {
    this.elements.forEach(el => {
      const text = el.textContent;
      const words = text.split(' ');
      el.innerHTML = words.map(word =>
        `<span class="word-wrap"><span class="word">${word}</span></span>`
      ).join(' ');
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.word').forEach((word, i) => {
            word.style.transitionDelay = `${i * 0.05}s`;
            word.classList.add('word-visible');
          });
        }
      });
    }, { threshold: 0.2 });

    this.elements.forEach(el => observer.observe(el));
  }
}

// ============ NOISE OVERLAY ============
function createNoise() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 9997;
    opacity: 0.025;
    mix-blend-mode: overlay;
  `;
  canvas.width = 200;
  canvas.height = 200;
  const ctx = canvas.getContext('2d');
  const imageData = ctx.createImageData(200, 200);
  for (let i = 0; i < imageData.data.length; i += 4) {
    const v = Math.random() * 255;
    imageData.data[i] = v;
    imageData.data[i + 1] = v;
    imageData.data[i + 2] = v;
    imageData.data[i + 3] = 255;
  }
  ctx.putImageData(imageData, 0, 0);
  document.body.appendChild(canvas);
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  // Fade in page
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  setTimeout(() => { document.body.style.opacity = '1'; }, 50);

  // Init all modules
  const isMobile = window.innerWidth < 768;
  if (!isMobile) new Cursor();
  new Navigation();
  new ScrollReveal();
  new Parallax();
  new Counter();
  new TextReveal();
  initSmoothScroll();
  initPageTransition();
  createNoise();
});

// Text reveal CSS injection
const style = document.createElement('style');
style.textContent = `
  .word-wrap { display: inline-block; overflow: hidden; vertical-align: bottom; }
  .word {
    display: inline-block;
    transform: translateY(100%);
    opacity: 0;
    transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }
  .word.word-visible { transform: translateY(0); opacity: 1; }
`;
document.head.appendChild(style);
