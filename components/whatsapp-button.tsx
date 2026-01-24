"use client"

import { MessageCircle } from "lucide-react"
import { gsap } from "gsap"
import { useEffect, useRef } from "react"
import { useSidebar } from "@/components/ui/sidebar"

export function WhatsAppButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const iconRef = useRef<SVGSVGElement>(null)
  const { openMobile, isMobile } = useSidebar()

  useEffect(() => {
    if (!buttonRef.current) return

    const button = buttonRef.current

    // Magnetic effect with proper fixed positioning (subtle)
    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      gsap.to(button, {
        x: x * 0.15,
        y: y * 0.15,
        duration: 0.4,
        ease: "power2.out",
      })
    }

    const handleMouseLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
      })
    }

    button.addEventListener("mousemove", handleMouseMove)
    button.addEventListener("mouseleave", handleMouseLeave)

    // Subtle pulsing animation
    const pulse = gsap.to(button, {
      scale: 1.03,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    })

    // Icon rotation on hover
    if (iconRef.current) {
      button.addEventListener("mouseenter", () => {
        gsap.to(iconRef.current, {
          rotation: 360,
          duration: 0.6,
          ease: "back.out(1.7)",
        })
      })
    }

    return () => {
      pulse.kill()
      button.removeEventListener("mousemove", handleMouseMove)
      button.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  // Hide WhatsApp button when sidebar is open on mobile
  if (isMobile && openMobile) {
    return null
  }

  return (
    <a
      ref={buttonRef}
      href="https://wa.me/1234567890?text=Hola%20Dra.%20González,%20me%20gustaría%20reservar%20una%20cita."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 group relative overflow-hidden transform-gpu whitespace-nowrap"
      style={{ 
        maxWidth: "fit-content",
        position: "fixed",
        bottom: "1.5rem",
        right: "1.5rem",
        left: "auto"
      }}
      aria-label="Contactar por WhatsApp"
    >
      <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
      <MessageCircle ref={iconRef} className="w-5 h-5 relative z-10 shrink-0" />
      <span className="font-medium text-sm relative z-10 hidden sm:inline">Chatea con nosotros</span>
      {/* Ripple effect */}
      <div className="absolute inset-0 rounded-full bg-white/30 scale-0 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500" />
    </a>
  )
}
