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

// Split text into characters/words for animation
export const splitText = (element: HTMLElement | null, type: "chars" | "words" = "words") => {
  if (!element || prefersReducedMotion()) return null
  
  const text = element.textContent || ""
  const wrapper = document.createElement("span")
  wrapper.style.display = "inline-block"
  wrapper.style.overflow = "hidden"
  
  if (type === "chars") {
    element.innerHTML = text
      .split("")
      .map((char) => (char === " " ? " " : `<span style="display: inline-block">${char}</span>`))
      .join("")
  } else {
    element.innerHTML = text
      .split(" ")
      .map((word) => `<span style="display: inline-block; margin-right: 0.25em">${word}</span>`)
      .join(" ")
  }
  
  return element.querySelectorAll("span")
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

// Text reveal animation with split
export const textReveal = (
  element: gsap.TweenTarget,
  options?: {
    duration?: number
    delay?: number
    splitType?: "chars" | "words"
    direction?: "up" | "down" | "left" | "right"
  }
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1 })
    return
  }

  const el = element as HTMLElement
  if (!el) return

  const spans = splitText(el, options?.splitType || "words")
  if (!spans) return

  const direction = options?.direction || "up"
  let y = 0
  let x = 0
  if (direction === "up") y = 100
  else if (direction === "down") y = -100
  else if (direction === "left") x = 100
  else if (direction === "right") x = -100

  gsap.set(spans, {
    opacity: 0,
    y: y,
    x: x,
    rotationX: direction === "up" || direction === "down" ? 90 : 0,
  })

  gsap.to(spans, {
    opacity: 1,
    y: 0,
    x: 0,
    rotationX: 0,
    duration: options?.duration || 0.8,
    delay: options?.delay || 0,
    stagger: 0.03,
    ease: "power3.out",
  })
}

// Number counting animation
export const countUp = (
  element: gsap.TweenTarget,
  options?: {
    end: number
    duration?: number
    prefix?: string
    suffix?: string
    decimals?: number
    ease?: string
  }
) => {
  if (prefersReducedMotion()) {
    const el = element as HTMLElement
    if (el) {
      el.textContent = `${options?.prefix || ""}${options?.end}${options?.suffix || ""}`
    }
    return
  }

  const obj = { value: 0 }
  const el = element as HTMLElement
  
  gsap.to(obj, {
    value: options?.end || 0,
    duration: options?.duration || 2,
    ease: options?.ease || "power2.out",
    onUpdate: () => {
      if (el) {
        const decimals = options?.decimals || 0
        const formatted = decimals > 0 
          ? obj.value.toFixed(decimals)
          : Math.floor(obj.value).toString()
        el.textContent = `${options?.prefix || ""}${formatted}${options?.suffix || ""}`
      }
    },
  })
}

// Magnetic button effect
export const magneticButton = (element: HTMLElement | null) => {
  if (!element || prefersReducedMotion()) return

  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(element, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.5,
      ease: "power2.out",
    })
  }

  const handleMouseLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
    })
  }

  element.addEventListener("mousemove", handleMouseMove)
  element.addEventListener("mouseleave", handleMouseLeave)

  return () => {
    element.removeEventListener("mousemove", handleMouseMove)
    element.removeEventListener("mouseleave", handleMouseLeave)
  }
}

// 3D card flip on hover
export const cardFlip3D = (element: HTMLElement | null) => {
  if (!element || prefersReducedMotion()) return

  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 10
    const rotateY = (centerX - x) / 10

    gsap.to(element, {
      rotationX: rotateX,
      rotationY: rotateY,
      transformPerspective: 1000,
      duration: 0.3,
      ease: "power2.out",
    })
  }

  const handleMouseLeave = () => {
    gsap.to(element, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.5,
      ease: "power2.out",
    })
  }

  element.addEventListener("mousemove", handleMouseMove)
  element.addEventListener("mouseleave", handleMouseLeave)

  return () => {
    element.removeEventListener("mousemove", handleMouseMove)
    element.removeEventListener("mouseleave", handleMouseLeave)
  }
}

// Scroll progress indicator
export const scrollProgress = (element: HTMLElement | null) => {
  if (!element || prefersReducedMotion()) return

  ScrollTrigger.create({
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      gsap.to(element, {
        scaleX: self.progress,
        duration: 0.1,
        ease: "none",
      })
    },
  })
}

// Cursor follower effect
export const cursorFollower = (element: HTMLElement | null) => {
  if (!element || prefersReducedMotion()) return

  let mouseX = 0
  let mouseY = 0
  let currentX = 0
  let currentY = 0

  const updateCursor = () => {
    currentX += (mouseX - currentX) * 0.1
    currentY += (mouseY - currentY) * 0.1

    gsap.set(element, {
      x: currentX,
      y: currentY,
    })

    requestAnimationFrame(updateCursor)
  }

  const handleMouseMove = (e: MouseEvent) => {
    mouseX = e.clientX
    mouseY = e.clientY
  }

  document.addEventListener("mousemove", handleMouseMove)
  updateCursor()

  return () => {
    document.removeEventListener("mousemove", handleMouseMove)
  }
}

// Image reveal with mask
export const imageReveal = (
  element: gsap.TweenTarget,
  options?: {
    direction?: "left" | "right" | "up" | "down" | "center"
    duration?: number
  }
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" })
    return
  }

  const direction = options?.direction || "left"
  let clipPath = "inset(0% 0% 0% 0%)"
  
  switch (direction) {
    case "left":
      clipPath = "inset(0% 0% 0% 100%)"
      break
    case "right":
      clipPath = "inset(0% 100% 0% 0%)"
      break
    case "up":
      clipPath = "inset(100% 0% 0% 0%)"
      break
    case "down":
      clipPath = "inset(0% 0% 100% 0%)"
      break
    case "center":
      clipPath = "inset(50% 50% 50% 50%)"
      break
  }

  gsap.fromTo(
    element,
    {
      clipPath: clipPath,
      opacity: 0,
    },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 1,
      duration: options?.duration || 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    }
  )
}

// Pin section with scroll
export const pinSection = (
  element: gsap.TweenTarget,
  options?: {
    start?: string
    end?: string
    pinSpacing?: boolean
  }
) => {
  if (prefersReducedMotion()) return

  ScrollTrigger.create({
    trigger: element,
    start: options?.start || "top top",
    end: options?.end || "+=100%",
    pin: true,
    pinSpacing: options?.pinSpacing !== false,
  })
}

// Morphing blob animation
export const morphBlob = (element: HTMLElement | null) => {
  if (!element || prefersReducedMotion()) return

  const tl = gsap.timeline({ repeat: -1, yoyo: true })
  
  tl.to(element, {
    borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
    duration: 8,
    ease: "sine.inOut",
  })
  .to(element, {
    borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%",
    duration: 8,
    ease: "sine.inOut",
  })

  return () => tl.kill()
}

// Particle system (simplified)
export const createParticles = (
  container: HTMLElement | null,
  options?: {
    count?: number
    speed?: number
    size?: number
  }
) => {
  if (!container || prefersReducedMotion()) return

  const count = options?.count || 50
  const particles: HTMLElement[] = []

  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div")
    particle.style.position = "absolute"
    particle.style.width = `${options?.size || 4}px`
    particle.style.height = `${options?.size || 4}px`
    particle.style.borderRadius = "50%"
    particle.style.backgroundColor = "currentColor"
    particle.style.opacity = "0.1"
    particle.style.pointerEvents = "none"
    
    const x = Math.random() * 100
    const y = Math.random() * 100
    
    particle.style.left = `${x}%`
    particle.style.top = `${y}%`
    
    container.appendChild(particle)
    particles.push(particle)

    gsap.to(particle, {
      x: `+=${(Math.random() - 0.5) * 200}`,
      y: `+=${(Math.random() - 0.5) * 200}`,
      duration: (Math.random() * 3 + 2) * (options?.speed || 1),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    })
  }

  return () => {
    particles.forEach((p) => p.remove())
  }
}

// Cleanup function for ScrollTriggers
export const cleanupScrollTriggers = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
}
