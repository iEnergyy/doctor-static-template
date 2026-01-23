"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Award, GraduationCap, Brain } from "lucide-react"
import { fadeIn, staggerFadeIn } from "@/lib/animations"

const stats = [
  { label: "Años de Experiencia", value: "15+", icon: Award },
  { label: "Pacientes Atendidos", value: "10,000+", icon: Brain },
  { label: "Especialidades", value: "6", icon: GraduationCap },
]

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current) return

    // Animate elements on mount
    fadeIn(titleRef.current, { delay: 0.2, y: 50 })
    fadeIn(subtitleRef.current, { delay: 0.4, y: 30 })
    fadeIn(buttonsRef.current, { delay: 0.6, y: 30 })
    staggerFadeIn(statsRef.current?.children, { delay: 0.8, stagger: 0.1, y: 30 })
    fadeIn(imageRef.current, { delay: 0.3, y: 50 })
  }, [])

  return (
    <section ref={heroRef} className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/50 rounded-bl-[100px]" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
              Psicóloga Clínica Certificada
            </p>
            <h1 ref={titleRef} className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-tight text-balance">
              Tu Bienestar Mental Merece Atención Experta
            </h1>
            <p ref={subtitleRef} className="mt-6 text-lg text-muted-foreground leading-relaxed">
              La Dra. María González combina las últimas técnicas en psicología clínica con un enfoque 
              compasivo y centrado en el paciente. Con más de 15 años de experiencia y miles de tratamientos 
              exitosos, tu salud mental está en las mejores manos.
            </p>
            <div ref={buttonsRef} className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="text-base">
                <Link href="/book">Reservar una Cita</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base bg-transparent">
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                  Mensaje por WhatsApp
                </a>
              </Button>
            </div>
            
            {/* Stats */}
            <div ref={statsRef} className="mt-12 grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <stat.icon className="h-5 w-5 text-primary" />
                    <span className="text-2xl sm:text-3xl font-semibold text-foreground">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor Portrait */}
          <div ref={imageRef} className="relative hidden lg:block">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/doctor-portrait.jpg"
                alt="Dra. María González, Psicóloga Clínica Certificada"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
