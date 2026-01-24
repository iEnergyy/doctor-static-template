"use client"

import { useEffect, useRef } from "react"
import { 
  Brain, 
  Users, 
  Heart, 
  UserCheck, 
  MessageCircle, 
  Sparkles,
  ArrowRight
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { fadeInOnScroll, staggerFadeInOnScroll, cardFlip3D, textReveal, magneticButton } from "@/lib/animations"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register ScrollTrigger for parallax effects
if (globalThis.window !== undefined) {
  gsap.registerPlugin(ScrollTrigger)
}

const services = [
  {
    icon: Brain,
    title: "Evaluación Psicológica Integral",
    description: "Evaluación completa que incluye entrevista clínica, revisión de historia personal y análisis de factores de riesgo psicológico.",
    features: ["Evaluación completa", "Análisis de riesgo", "Plan de tratamiento personalizado"]
  },
  {
    icon: UserCheck,
    title: "Terapia Individual",
    description: "Sesiones personalizadas de terapia para abordar problemas específicos y desarrollar estrategias de afrontamiento efectivas.",
    features: ["Terapia personalizada", "Técnicas de TCC", "Desarrollo de habilidades"]
  },
  {
    icon: Users,
    title: "Terapia de Pareja",
    description: "Terapia especializada para parejas que buscan mejorar su comunicación, resolver conflictos y fortalecer su relación.",
    features: ["Mejora de comunicación", "Resolución de conflictos", "Fortalecimiento de vínculos"]
  },
  {
    icon: Heart,
    title: "Terapia Familiar",
    description: "Enfoque sistémico para trabajar con familias, mejorando la dinámica familiar y las relaciones interpersonales.",
    features: ["Terapia sistémica", "Mejora de dinámicas", "Fortalecimiento familiar"]
  },
  {
    icon: MessageCircle,
    title: "Terapia Cognitivo-Conductual (TCC)",
    description: "Tratamiento basado en evidencia para ansiedad, depresión y otros trastornos, enfocándose en pensamientos y comportamientos.",
    features: ["Técnicas de TCC", "Reestructuración cognitiva", "Modificación conductual"]
  },
  {
    icon: Sparkles,
    title: "Manejo de Ansiedad y Estrés",
    description: "Estrategias especializadas para manejar la ansiedad, el estrés y desarrollar técnicas de relajación efectivas.",
    features: ["Técnicas de relajación", "Manejo de ansiedad", "Estrategias de afrontamiento"]
  },
]

export function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    // Header text reveal
    const headerTitle = headerRef.current?.querySelector("h2")
    if (headerTitle) {
      textReveal(headerTitle as HTMLElement, { splitType: "words", direction: "up" })
    }

    fadeInOnScroll(headerRef.current, { y: 50 })
    
    // Advanced card animations with 3D effects
    const cards = servicesRef.current?.children
    if (cards) {
      Array.from(cards).forEach((card, index) => {
        const cardElement = card as HTMLElement
        
        // 3D flip effect
        cardFlip3D(cardElement)
        
        // Icon animation
        const icon = cardElement.querySelector(".icon-container")
        if (icon) {
          cardElement.addEventListener("mouseenter", () => {
            gsap.to(icon, {
              rotation: 360,
              scale: 1.2,
              duration: 0.6,
              ease: "back.out(1.7)",
            })
          })
          cardElement.addEventListener("mouseleave", () => {
            gsap.to(icon, {
              rotation: 0,
              scale: 1,
              duration: 0.4,
              ease: "power2.out",
            })
          })
        }

        // Feature list stagger animation on hover
        const features = cardElement.querySelectorAll("li")
        cardElement.addEventListener("mouseenter", () => {
          gsap.fromTo(features, 
            { x: -10, opacity: 0.7 },
            { 
              x: 0, 
              opacity: 1, 
              duration: 0.3, 
              stagger: 0.05,
              ease: "power2.out" 
            }
          )
        })
      })
    }

    if (servicesRef.current?.children) {
      staggerFadeInOnScroll(servicesRef.current.children, { stagger: 0.15, y: 50 })
    }
    fadeInOnScroll(ctaRef.current, { y: 30 })

    // Magnetic button on CTA
    const ctaButton = ctaRef.current?.querySelector("a")
    if (ctaButton) magneticButton(ctaButton as HTMLElement)

    // Parallax effect on section background
    gsap.to(sectionRef.current, {
      backgroundPosition: "50% 100%",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    })
  }, [])

  return (
    <section ref={sectionRef} id="services" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Nuestros Servicios
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-6 text-balance">
            Atención Psicológica Integral en un Solo Lugar
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Desde consultas de rutina hasta condiciones complejas de salud mental, la Dra. González 
            ofrece un espectro completo de servicios psicológicos utilizando los últimos avances en terapia.
          </p>
        </div>

        {/* Services Grid */}
        <div ref={servicesRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl border border-border p-6 lg:p-8 hover:border-primary/30 hover:shadow-2xl transition-all duration-300 transform-gpu perspective-1000"
            >
              <div className="icon-container w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <service.icon className="h-6 w-6 text-primary relative z-10" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5 group-hover:text-foreground/80 transition-colors duration-300">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground/90 transition-colors duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent group-hover:scale-150 transition-transform duration-300" />
                    {feature}
                  </li>
                ))}
              </ul>
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="mt-16 text-center">
          <p className="text-muted-foreground mb-4 text-lg">
            ¿No estás seguro de qué servicio necesitas? Hablemos de tu salud mental.
          </p>
          <Button asChild size="lg" className="relative overflow-hidden group">
            <Link href="/book" className="inline-flex items-center gap-2 relative z-10">
              <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10">Programar una Consulta</span>
              <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
