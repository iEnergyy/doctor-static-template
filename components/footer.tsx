"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { Brain, Phone, Mail, MapPin } from "lucide-react"
import { fadeInOnScroll, staggerFadeInOnScroll } from "@/lib/animations"
import { gsap } from "gsap"

const quickLinks = [
  { name: "Sobre Mí", href: "#about" },
  { name: "Servicios", href: "#services" },
  { name: "Ubicaciones", href: "#locations" },
  { name: "Reservar Cita", href: "/book" },
]

const services = [
  "Evaluación Psicológica",
  "Terapia Individual",
  "Terapia de Pareja",
  "Terapia Familiar",
]

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const columnsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!footerRef.current) return

    fadeInOnScroll(footerRef.current, { y: 30 })
    staggerFadeInOnScroll(columnsRef.current?.children, { stagger: 0.1, y: 20 })

    // Animate links on hover
    const links = footerRef.current.querySelectorAll("a")
    links.forEach((link) => {
      link.addEventListener("mouseenter", () => {
        gsap.to(link, {
          x: 5,
          duration: 0.3,
          ease: "power2.out",
        })
      })
      link.addEventListener("mouseleave", () => {
        gsap.to(link, {
          x: 0,
          duration: 0.3,
          ease: "power2.out",
        })
      })
    })

    // Icon animations
    const icons = footerRef.current.querySelectorAll("svg")
    icons.forEach((icon) => {
      icon.addEventListener("mouseenter", () => {
        gsap.to(icon, {
          rotation: 360,
          scale: 1.2,
          duration: 0.5,
          ease: "back.out(1.7)",
        })
      })
      icon.addEventListener("mouseleave", () => {
        gsap.to(icon, {
          rotation: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        })
      })
    })
  }, [])

  return (
    <footer ref={footerRef} className="bg-foreground text-background py-16 relative overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-transparent opacity-50" />
      <div className="relative z-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div ref={columnsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
              <Brain className="h-6 w-6 text-accent group-hover:scale-110 transition-transform duration-300" />
              <span className="font-serif text-xl font-semibold group-hover:text-accent transition-colors duration-300">Dra. María González</span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              Psicóloga clínica certificada dedicada a brindar atención psicológica excepcional 
              con compasión y experiencia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-background/70 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Phone className="h-4 w-4 shrink-0" />
                +34 91 123 4567
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Mail className="h-4 w-4 shrink-0" />
                contacto@dragonzalez.com
              </li>
              <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                Calle Gran Vía, 45, Planta 3<br />28013 Madrid, España
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} Dra. María González Psicología. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-background/50 hover:text-background transition-colors">
              Política de Privacidad
            </Link>
            <Link href="#" className="text-sm text-background/50 hover:text-background transition-colors">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
      </div>
    </footer>
  )
}
