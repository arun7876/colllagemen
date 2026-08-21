import './style.css'
import Lenis from '@studio-freight/lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.5,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
  smoothTouch: false,
})

lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add((time) => {
  lenis.raf(time * 1000)
})
gsap.ticker.lagSmoothing(0)

// --- INTRO SCENE ---
const introTl = gsap.timeline()
introTl
  .to('.intro-photo-wrapper', {
    opacity: 1,
    scale: 1,
    duration: 1.5,
    ease: "power3.out"
  })
  .to('.intro-hi', {
    opacity: 1,
    duration: 1,
    ease: "power2.out"
  }, "-=0.5")
  .to('.intro-name', {
    opacity: 1,
    scale: 1,
    duration: 1.5,
    ease: "elastic.out(1, 0.5)"
  }, "-=0.2")

// Parallax text on scroll
gsap.to('.intro-text-wrapper', {
  y: "50%",
  ease: "none",
  scrollTrigger: {
    trigger: "#intro",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
})
gsap.to('.intro-photo-wrapper', {
  y: "20%",
  scale: 1.1,
  ease: "none",
  scrollTrigger: {
    trigger: "#intro",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
})

// --- FLOAT IMAGES PARALLAX ---
gsap.utils.toArray('.float-img').forEach((img) => {
  const speed = img.getAttribute('data-speed') || 1;
  gsap.to(img, {
    y: () => (window.innerHeight * speed),
    ease: "none",
    scrollTrigger: {
      trigger: img.closest('.scene'),
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  })
})

// --- FRIEND SCENES ---
gsap.utils.toArray('.friend-scene').forEach(scene => {
  const card = scene.querySelector('.friend-card')
  gsap.to(card, {
    opacity: 1,
    y: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: scene,
      start: "top 60%",
      toggleActions: "play none none reverse"
    }
  })
})

// --- COLLAGE SCENE ---
const collageScene = document.querySelector('#collage')
gsap.to('.collage-title', {
  opacity: 1,
  y: 0,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: collageScene,
    start: "top 50%",
    toggleActions: "play none none reverse"
  }
})

gsap.utils.toArray('.c-item').forEach(item => {
  gsap.to(item, {
    opacity: 1,
    scale: 1,
    duration: 1.5,
    ease: "back.out(1.5)",
    scrollTrigger: {
      trigger: collageScene,
      start: "top 50%",
      toggleActions: "play none none reverse"
    }
  })
  
  const speed = item.getAttribute('data-speed') || 1
  gsap.to(item, {
    y: () => window.innerHeight * speed * 0.5,
    ease: "none",
    scrollTrigger: {
      trigger: collageScene,
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  })
})

// --- VIDEO SCENE ---
gsap.to('.video-text', {
  opacity: 1,
  y: 0,
  duration: 1.5,
  ease: "power4.out",
  scrollTrigger: {
    trigger: '#video-memories',
    start: "top 40%",
    toggleActions: "play none none reverse"
  }
})

// --- MESSAGE SCENE ---
gsap.fromTo('.huge-text', 
  { scale: 0.8, opacity: 0, filter: "blur(10px)" },
  {
    scale: 1, opacity: 1, filter: "blur(0px)",
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
      trigger: '#message-scene',
      start: "top 60%",
      toggleActions: "play none none reverse"
    }
  }
)

// --- TIMELINE SCENE ---
const timelineContainer = document.querySelector('.timeline-container')
const totalHeight = timelineContainer.offsetHeight

gsap.to('.glowing-line-progress', {
  height: "100%",
  ease: "none",
  scrollTrigger: {
    trigger: '.timeline-container',
    start: "top 50%",
    end: "bottom 50%",
    scrub: true
  }
})

gsap.utils.toArray('.t-event').forEach((event, i) => {
  const dot = event.querySelector('.t-dot')
  const isLeft = event.classList.contains('left-event')
  
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: event,
      start: "top 60%",
      toggleActions: "play none none reverse"
    }
  })
  
  tl.to(dot, {
    scale: 1,
    duration: 0.5,
    ease: "back.out(2)"
  })
  .fromTo(event, 
    { opacity: 0, x: isLeft ? -50 : 50 },
    { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
    "-=0.2"
  )
})

// --- FINAL SCENE ---
const finalScene = document.querySelector('#final')
const finalTl = gsap.timeline({
  scrollTrigger: {
    trigger: finalScene,
    start: "top 40%",
    toggleActions: "play none none reverse"
  }
})

finalTl.to('.text-line', {
  opacity: 1,
  y: 0,
  duration: 1.5,
  stagger: 0.3,
  ease: "power3.out"
})
.to('.footer-note', {
  opacity: 1,
  duration: 1
}, "+=0.5")
