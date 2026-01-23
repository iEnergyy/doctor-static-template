"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register GSAP plugins
if (globalThis.window !== undefined) {
  gsap.registerPlugin(ScrollTrigger)
}

// Check for reduced motion preference
const prefersReducedMotion = () => {
  if (globalThis.window === undefined) return false
  return globalThis.window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

// Fade in animation
export const fadeIn = (
  element: gsap.TweenTarget,
  options?: {
    duration?: number
    delay?: number
    y?: number
    ease?: string
  }
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, y: 0 })
    return
  }

  // Set initial state
  gsap.set(element, { opacity: 0, y: options?.y ?? 30 })
  
  // Animate to visible state
  gsap.to(element, {
    opacity: 1,
    y: 0,
    duration: options?.duration ?? 1,
    delay: options?.delay ?? 0,
    ease: options?.ease ?? "power3.out",
  })
}

// Fade in with scroll trigger
export const fadeInOnScroll = (
  element: gsap.TweenTarget,
  options?: {
    duration?: number
    y?: number
    start?: string
    end?: string
    once?: boolean
  }
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, y: 0 })
    return
  }

  gsap.fromTo(
    element,
    {
      opacity: 0,
      y: options?.y ?? 50,
    },
    {
      opacity: 1,
      y: 0,
      duration: options?.duration ?? 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: options?.start ?? "top 80%",
        end: options?.end ?? "top 50%",
        toggleActions: options?.once ? "play none none none" : "play none none reverse",
      },
    }
  )
}

// Stagger animation for multiple elements
export const staggerFadeIn = (
  elements: gsap.TweenTarget,
  options?: {
    duration?: number
    delay?: number
    stagger?: number
    y?: number
  }
) => {
  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, y: 0 })
    return
  }

  gsap.from(elements, {
    opacity: 0,
    y: options?.y ?? 30,
    duration: options?.duration ?? 0.8,
    delay: options?.delay ?? 0,
    stagger: options?.stagger ?? 0.1,
    ease: "power3.out",
  })
}

// Stagger with scroll trigger
export const staggerFadeInOnScroll = (
  elements: gsap.TweenTarget,
  options?: {
    duration?: number
    stagger?: number
    y?: number
    start?: string
  }
) => {
  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, y: 0 })
    return
  }

  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: options?.y ?? 50,
    },
    {
      opacity: 1,
      y: 0,
      duration: options?.duration ?? 0.8,
      stagger: options?.stagger ?? 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: elements,
        start: options?.start ?? "top 80%",
        toggleActions: "play none none none",
      },
    }
  )
}

// Slide in from left
export const slideInLeft = (
  element: gsap.TweenTarget,
  options?: {
    duration?: number
    delay?: number
  }
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, x: 0 })
    return
  }

  gsap.from(element, {
    opacity: 0,
    x: -100,
    duration: options?.duration ?? 1,
    delay: options?.delay ?? 0,
    ease: "power3.out",
  })
}

// Slide in from right
export const slideInRight = (
  element: gsap.TweenTarget,
  options?: {
    duration?: number
    delay?: number
  }
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, x: 0 })
    return
  }

  gsap.from(element, {
    opacity: 0,
    x: 100,
    duration: options?.duration ?? 1,
    delay: options?.delay ?? 0,
    ease: "power3.out",
  })
}

// Scale in animation
export const scaleIn = (
  element: gsap.TweenTarget,
  options?: {
    duration?: number
    delay?: number
  }
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, scale: 1 })
    return
  }

  gsap.from(element, {
    opacity: 0,
    scale: 0.8,
    duration: options?.duration ?? 0.8,
    delay: options?.delay ?? 0,
    ease: "back.out(1.7)",
  })
}

// Parallax effect
export const parallax = (
  element: gsap.TweenTarget,
  options?: {
    speed?: number
    start?: string
    end?: string
  }
) => {
  if (prefersReducedMotion()) {
    return
  }

  gsap.to(element, {
    yPercent: options?.speed ?? -50,
    ease: "none",
    scrollTrigger: {
      trigger: element,
      start: options?.start ?? "top bottom",
      end: options?.end ?? "bottom top",
      scrub: true,
    },
  })
}

// Cleanup function for ScrollTriggers
export const cleanupScrollTriggers = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
}
