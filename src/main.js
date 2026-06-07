import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

window.addEventListener('load', () => {
  initHeroAnimations()
  initScrollAnimations()
  initInteractiveElements()
  initParallaxEffects()
})

function initHeroAnimations() {
  const timeline = gsap.timeline()

  timeline
    .from('.hero-title', {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
    })
    .from(
      '.hero-subtitle',
      {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.6'
    )
    .from(
      '.hero-cta',
      {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.6'
    )

  gsap.to('.animate-blob', {
    x: 20,
    y: -30,
    duration: 4,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  })
}

function initScrollAnimations() {
  ScrollTrigger.batch('.feature-card', {
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        overwrite: 'auto',
      }),
    start: 'top 80%',
  })

  gsap.utils.toArray('.metric-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 40,
      duration: 0.6,
      delay: i * 0.1,
    })
  })

  gsap.to('.demo-grid', {
    scrollTrigger: {
      trigger: '.demo-grid',
      start: 'top 75%',
      toggleActions: 'play none none reverse',
    },
    opacity: 1,
    scale: 1,
    duration: 0.8,
    ease: 'back.out',
  })

  gsap.utils.toArray('.capability-text').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el.parentElement,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      x: -50,
      duration: 0.8,
    })
  })

  gsap.utils.toArray('.capability-visual').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el.parentElement,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      delay: 0.2,
    })
  })
}

function initInteractiveElements() {
  const buttons = document.querySelectorAll('button')
  buttons.forEach((button) => {
    button.addEventListener('mouseenter', () => {
      gsap.to(button, {
        scale: 1.08,
        duration: 0.3,
        ease: 'power2.out',
        boxShadow: '0 12px 36px rgba(99, 102, 241, 0.4)',
      })
    })

    button.addEventListener('mouseleave', () => {
      gsap.to(button, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
        boxShadow: 'none',
      })
    })
  })

  const featureCards = document.querySelectorAll('.feature-card')
  featureCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        y: -12,
        duration: 0.4,
        ease: 'power2.out',
        boxShadow: '0 24px 48px rgba(99, 102, 241, 0.25)',
      })
      gsap.to(card.querySelector('div:first-child'), {
        scale: 1.1,
        duration: 0.4,
      })
    })

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        y: 0,
        duration: 0.4,
        ease: 'power2.out',
        boxShadow: 'none',
      })
      gsap.to(card.querySelector('div:first-child'), {
        scale: 1,
        duration: 0.4,
      })
    })
  })

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute('href'))
      if (target) {
        gsap.to(window, {
          duration: 1,
          scrollTo: { y: target, offsetY: 80 },
          ease: 'power3.inOut',
        })
      }
    })
  })
}

function initParallaxEffects() {
  gsap.to('.animate-blob:nth-child(1)', {
    y: 60,
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'top 400px',
      scrub: 0.5,
    },
  })

  gsap.to('.animate-blob:nth-child(2)', {
    y: -40,
    x: 40,
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'top 400px',
      scrub: 0.5,
    },
  })
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (prefersReducedMotion) {
  gsap.globalTimeline.timeScale(0.5)
}
