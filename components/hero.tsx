"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Award, GraduationCap, Brain } from "lucide-react"
import { fadeIn, staggerFadeIn, textReveal, countUp, magneticButton, imageReveal, createParticles, cardFlip3D } from "@/lib/animations"
import { gsap } from "gsap"

const stats = [
  { label: "Años de Experiencia", value: 15, icon: Award, suffix: "+" },
  { label: "Pacientes Atendidos", value: 10000, icon: Brain, suffix: "+" },
  { label: "Especialidades", value: 6, icon: GraduationCap, suffix: "" },
]

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLParagraphElement>(null)
  const button1Ref = useRef<HTMLAnchorElement>(null)
  const button2Ref = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!heroRef.current) return

    // Animated background gradient
    if (backgroundRef.current) {
      gsap.to(backgroundRef.current, {
        backgroundPosition: "100% 100%",
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }

    // Create particle effect
    if (particlesRef.current) {
      createParticles(particlesRef.current, { count: 30, size: 3 })
    }

    // Text reveal animations
    if (titleRef.current) {
      textReveal(titleRef.current, { delay: 0.3, splitType: "words", direction: "up" })
    }
    
    fadeIn(subtitleRef.current, { delay: 0.8, y: 30 })
    
    // Magnetic buttons
    if (button1Ref.current) magneticButton(button1Ref.current)
    if (button2Ref.current) magneticButton(button2Ref.current)
    
    fadeIn(buttonsRef.current, { delay: 1, y: 30 })
    
    // Number counting for stats
    const statElements = statsRef.current?.children
    if (statElements) {
      Array.from(statElements).forEach((statEl, index) => {
        const valueEl = (statEl as HTMLElement).querySelector(".stat-value")
        if (valueEl) {
          const stat = stats[index]
          setTimeout(() => {
            countUp(valueEl as HTMLElement, {
              end: stat.value,
              duration: 2,
              suffix: stat.suffix,
              ease: "power2.out",
            })
          }, 1200 + index * 200)
        }
      })
    }
    
    staggerFadeIn(statsRef.current?.children, { delay: 1.2, stagger: 0.15, y: 30 })
    
    // Image reveal with 3D effect
    if (imageRef.current) {
      imageReveal(imageRef.current.querySelector("img"), { direction: "right", duration: 1.5 })
      cardFlip3D(imageRef.current)
      
      // Parallax effect on scroll
      gsap.to(imageRef.current, {
        y: -50,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
    }

    // Badge animation
    if (badgeRef.current) {
      gsap.from(badgeRef.current, {
        scale: 0,
        rotation: -180,
        duration: 0.8,
        delay: 0.1,
        ease: "back.out(1.7)",
      })
    }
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
            <p ref={badgeRef} className="inline-block text-sm font-medium text-primary uppercase tracking-wider mb-4 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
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
                <div key={stat.label} className="text-center sm:text-left group">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <stat.icon className="h-5 w-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                    <span className="stat-value text-2xl sm:text-3xl font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      0{stat.suffix}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor Portrait */}
          <div ref={imageRef} className="relative hidden lg:block perspective-1000">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl transform-gpu">
              <Image
                src="/doctor-portrait.jpg"
                alt="Dra. María González, Psicóloga Clínica Certificada"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
            </div>
            {/* Decorative animated elements */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/10 rounded-2xl -z-10 blur-xl animate-pulse" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full -z-10 blur-xl" />
            <div className="absolute top-1/2 -right-12 w-24 h-24 bg-secondary/20 rounded-full -z-10 blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />
          </div>
        </div>
      </div>
    </section>
  )
}
