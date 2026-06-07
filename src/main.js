gsap.registerPlugin(ScrollTrigger);

// Navigation
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

function navigateTo(sectionId) {
  // Hide all sections
  sections.forEach(section => section.classList.remove('active'));

  // Show target section
  document.getElementById(sectionId).classList.add('active');

  // Update nav active state
  navLinks.forEach(link => link.classList.remove('active'));
  document.querySelector(`[onclick="navigateTo('${sectionId}')"]`).classList.add('active');

  // Scroll to top with animation
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== HERO ANIMATIONS =====
gsap.from('.hero-content h1', {
  duration: 1.2,
  opacity: 0,
  y: 60,
  ease: 'power3.out',
});

gsap.from('.hero-content p', {
  duration: 1.2,
  opacity: 0,
  y: 40,
  delay: 0.2,
  ease: 'power3.out',
});

gsap.from('.hero-cta', {
  duration: 1,
  opacity: 0,
  y: 40,
  delay: 0.4,
  ease: 'power3.out',
});

gsap.from('.stat-item', {
  scrollTrigger: {
    trigger: '.stats',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
  duration: 0.8,
  opacity: 0,
  y: 40,
  stagger: 0.15,
  ease: 'back.out',
});

// Blob animations
gsap.to('.blob1', {
  x: 30,
  y: -40,
  duration: 6,
  ease: 'sine.inOut',
  yoyo: true,
  repeat: -1,
});

gsap.to('.blob2', {
  x: -50,
  y: 30,
  duration: 7,
  ease: 'sine.inOut',
  yoyo: true,
  repeat: -1,
});

// ===== FEATURE CARDS ANIMATIONS =====
gsap.from('.feature-card', {
  scrollTrigger: {
    trigger: '.features-grid',
    start: 'top 70%',
    toggleActions: 'play none none reverse',
  },
  duration: 0.8,
  opacity: 0,
  y: 60,
  stagger: 0.1,
  ease: 'back.out',
});

// Feature card hover animations
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    gsap.to(card, {
      duration: 0.4,
      y: -20,
      boxShadow: '0 30px 60px rgba(99, 102, 241, 0.3)',
      ease: 'power2.out',
    });
  });

  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      duration: 0.4,
      y: 0,
      boxShadow: '0 0px 0px rgba(99, 102, 241, 0)',
      ease: 'power2.out',
    });
  });
});

// ===== CONTENT SECTION ANIMATIONS =====
gsap.from('.content-section h2', {
  scrollTrigger: {
    trigger: '.content-section',
    start: 'top 75%',
    toggleActions: 'play none none reverse',
  },
  duration: 0.8,
  opacity: 0,
  x: -50,
  ease: 'power2.out',
});

gsap.from('.content-section p', {
  scrollTrigger: {
    trigger: '.content-section',
    start: 'top 75%',
    toggleActions: 'play none none reverse',
  },
  duration: 0.8,
  opacity: 0,
  x: -50,
  stagger: 0.1,
  delay: 0.2,
  ease: 'power2.out',
});

gsap.from('.visual-box', {
  scrollTrigger: {
    trigger: '.visual-box',
    start: 'top 70%',
    toggleActions: 'play none none reverse',
  },
  duration: 1,
  opacity: 0,
  scale: 0.8,
  x: 50,
  ease: 'back.out',
});

// ===== PRICING CARDS ANIMATIONS =====
gsap.from('.pricing-card', {
  scrollTrigger: {
    trigger: '.pricing-grid',
    start: 'top 70%',
    toggleActions: 'play none none reverse',
  },
  duration: 0.8,
  opacity: 0,
  y: 60,
  stagger: 0.15,
  ease: 'back.out',
});

// Pricing card hover animations
document.querySelectorAll('.pricing-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    gsap.to(card, {
      duration: 0.4,
      y: -15,
      boxShadow: '0 20px 40px rgba(99, 102, 241, 0.2)',
      ease: 'power2.out',
    });
  });

  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      duration: 0.4,
      y: 0,
      ease: 'power2.out',
    });
  });
});

// ===== BUTTON ANIMATIONS =====
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    gsap.to(btn, {
      duration: 0.3,
      scale: 1.08,
      ease: 'power2.out',
    });
  });

  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, {
      duration: 0.3,
      scale: 1,
      ease: 'power2.out',
    });
  });
});

// ===== FORM ANIMATIONS =====
gsap.from('.form-group', {
  scrollTrigger: {
    trigger: '.contact-form',
    start: 'top 70%',
    toggleActions: 'play none none reverse',
  },
  duration: 0.6,
  opacity: 0,
  y: 30,
  stagger: 0.1,
  ease: 'power2.out',
});

// Form input focus animations
document.querySelectorAll('input, textarea').forEach(input => {
  input.addEventListener('focus', () => {
    gsap.to(input, {
      duration: 0.3,
      scale: 1.02,
      ease: 'power2.out',
    });
  });

  input.addEventListener('blur', () => {
    gsap.to(input, {
      duration: 0.3,
      scale: 1,
      ease: 'power2.out',
    });
  });
});

// ===== PARALLAX EFFECTS =====
gsap.to('.hero-bg', {
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
  },
  y: 100,
});

// ===== SCROLL REVEAL ANIMATIONS =====
const revealElements = document.querySelectorAll(
  'h2, .stat-item, .feature-card, .pricing-card, .form-group'
);

revealElements.forEach(el => {
  ScrollTrigger.create({
    trigger: el,
    start: 'top 85%',
    onEnter: () => {
      gsap.to(el, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: 'power2.out',
      });
    },
  });
});

// ===== SMOOTH PAGE TRANSITIONS =====
document.querySelectorAll('a[onclick*="navigateTo"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const timeline = gsap.timeline();
    timeline.to(document.body, {
      opacity: 0.8,
      duration: 0.3,
    });
    timeline.to(document.body, {
      opacity: 1,
      duration: 0.3,
    });
  });
});

// ===== TEXT ANIMATION ON LOAD =====
function animateText(element) {
  const text = element.textContent;
  element.textContent = '';

  const chars = text.split('');
  chars.forEach((char, i) => {
    const span = document.createElement('span');
    span.textContent = char;
    span.style.opacity = '0';
    element.appendChild(span);

    gsap.to(span, {
      duration: 0.05,
      opacity: 1,
      delay: i * 0.02,
    });
  });
}

// ===== SCROLL INDICATOR =====
gsap.to(window, {
  scrollTrigger: {
    trigger: document.body,
    start: 'top top',
    onUpdate: (self) => {
      const progress = self.progress;
      document.documentElement.style.setProperty(
        '--scroll-progress',
        `${progress * 100}%`
      );
    },
  },
});

// Nav animation on scroll
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset;
  const nav = document.querySelector('nav');

  if (scrollTop > 100) {
    gsap.to(nav, {
      backgroundColor: 'rgba(10, 14, 39, 0.95)',
      boxShadow: '0 4px 20px rgba(99, 102, 241, 0.1)',
      duration: 0.3,
    });
  } else {
    gsap.to(nav, {
      backgroundColor: 'rgba(10, 14, 39, 0.8)',
      boxShadow: 'none',
      duration: 0.3,
    });
  }

  lastScrollTop = scrollTop;
});

console.log('🚀 Xirmon WMS - Advanced GSAP animations loaded!');
