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
import { fadeInOnScroll, staggerFadeInOnScroll } from "@/lib/animations"
import { gsap } from "gsap"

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

    fadeInOnScroll(headerRef.current, { y: 50 })
    staggerFadeInOnScroll(servicesRef.current?.children, { stagger: 0.1, y: 50 })
    fadeInOnScroll(ctaRef.current, { y: 30 })

    // Add hover animations
    const cards = servicesRef.current?.children
    if (cards) {
      Array.from(cards).forEach((card) => {
        const cardElement = card as HTMLElement
        const handleMouseEnter = () => {
          gsap.to(cardElement, {
            scale: 1.02,
            y: -5,
            duration: 0.3,
            ease: "power2.out",
          })
        }
        const handleMouseLeave = () => {
          gsap.to(cardElement, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          })
        }
        cardElement.addEventListener("mouseenter", handleMouseEnter)
        cardElement.addEventListener("mouseleave", handleMouseLeave)

        return () => {
          cardElement.removeEventListener("mouseenter", handleMouseEnter)
          cardElement.removeEventListener("mouseleave", handleMouseLeave)
        }
      })
    }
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
              className="group bg-card rounded-2xl border border-border p-6 lg:p-8 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            ¿No estás seguro de qué servicio necesitas? Hablemos de tu salud mental.
          </p>
          <Button asChild size="lg">
            <Link href="/book" className="inline-flex items-center gap-2">
              Programar una Consulta
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
