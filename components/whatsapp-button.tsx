"use client"

import { MessageCircle } from "lucide-react"
import { gsap } from "gsap"
import { useEffect, useRef } from "react"
import { useSidebar } from "@/components/ui/sidebar"

export function WhatsAppButton() {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const { openMobile, isMobile } = useSidebar()

  useEffect(() => {
    if (!buttonRef.current) return

    const button = buttonRef.current

    const handleMouseEnter = () => {
      gsap.to(button, {
        scale: 1.1,
        duration: 0.3,
        ease: "power2.out",
      })
    }

    const handleMouseLeave = () => {
      gsap.to(button, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out",
      })
    }

    button.addEventListener("mouseenter", handleMouseEnter)
    button.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      button.removeEventListener("mouseenter", handleMouseEnter)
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
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="font-medium text-sm">Chatea con nosotros</span>
    </a>
  )
}
