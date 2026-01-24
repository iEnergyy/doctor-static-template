"use client"

import { useEffect, useRef } from "react"
import { CheckCircle2 } from "lucide-react"
import { fadeInOnScroll, slideInLeft, slideInRight, staggerFadeInOnScroll, textReveal, imageReveal, magneticButton } from "@/lib/animations"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const credentials = [
  "Universidad Complutense de Madrid - Licenciatura en Psicología",
  "Máster en Psicología Clínica y de la Salud",
  "Especialización en Terapia Cognitivo-Conductual (TCC)",
  "Certificación en Terapia de Pareja y Familiar",
  "Miembro del Colegio Oficial de Psicólogos de España",
]

const specializations = [
  "Terapia Individual",
  "Terapia de Pareja",
  "Terapia Familiar",
  "Terapia Cognitivo-Conductual (TCC)",
  "Terapia de Aceptación y Compromiso (ACT)",
  "Manejo de Ansiedad y Depresión",
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftColumnRef = useRef<HTMLDivElement>(null)
  const rightColumnRef = useRef<HTMLDivElement>(null)
  const credentialsRef = useRef<HTMLUListElement>(null)
  const specializationsRef = useRef<HTMLDivElement>(null)

  const titleRef = useRef<HTMLHeadingElement>(null)
  const quoteRef = useRef<HTMLBlockquoteElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    // Text reveal for title
    if (titleRef.current) {
      textReveal(titleRef.current, { splitType: "words", direction: "up" })
    }

    fadeInOnScroll(leftColumnRef.current, { y: 50 })
    fadeInOnScroll(rightColumnRef.current, { y: 50, delay: 0.2 })
    
    // Animated credentials with icon rotation
    const credentials = credentialsRef.current?.children
    if (credentials) {
      Array.from(credentials).forEach((cred, index) => {
        const icon = cred.querySelector("svg")
        if (icon) {
          ScrollTrigger.create({
            trigger: cred as HTMLElement,
            start: "top 80%",
            onEnter: () => {
              gsap.fromTo(icon,
                { rotation: -180, scale: 0 },
                { 
                  rotation: 0, 
                  scale: 1, 
                  duration: 0.6, 
                  delay: index * 0.1,
                  ease: "back.out(1.7)" 
                }
              )
            },
          })
        }
      })
    }
    
    staggerFadeInOnScroll(credentialsRef.current?.children, { stagger: 0.1, y: 20 })
    
    // Specialization cards with scale animation
    const specs = specializationsRef.current?.children
    if (specs) {
      Array.from(specs).forEach((spec) => {
        const specEl = spec as HTMLElement
        specEl.addEventListener("mouseenter", () => {
          gsap.to(specEl, {
            scale: 1.05,
            y: -5,
            duration: 0.3,
            ease: "power2.out",
          })
        })
        specEl.addEventListener("mouseleave", () => {
          gsap.to(specEl, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          })
        })
      })
    }
    
    staggerFadeInOnScroll(specializationsRef.current?.children, { stagger: 0.1, y: 20 })
    
    // Quote animation
    if (quoteRef.current) {
      gsap.fromTo(quoteRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          scrollTrigger: {
            trigger: quoteRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      )
    }

    // Parallax effect on background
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
    <section ref={sectionRef} id="about" className="py-20 lg:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - About Text */}
          <div ref={leftColumnRef}>
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
              Sobre la Dra. González
            </p>
            <h2 ref={titleRef} className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-6 text-balance">
              Dedicada a la Excelencia en el Cuidado de la Salud Mental
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                La Dra. María González es una psicóloga clínica certificada con más de 15 años de 
                experiencia en el diagnóstico y tratamiento de condiciones de salud mental. Su pasión 
                por la psicología clínica comenzó durante sus estudios en la Universidad Complutense 
                de Madrid, donde fue testigo del impacto transformador de una atención psicológica de calidad.
              </p>
              <p>
                Conocida por su enfoque cálido y centrado en el paciente, la Dra. González se toma 
                el tiempo necesario para entender la historia única y las preocupaciones de cada paciente. 
                Cree que un tratamiento efectivo comienza con una comunicación clara y confianza mutua.
              </p>
              <p>
                Cuando no está atendiendo pacientes, la Dra. González contribuye a la investigación 
                en psicología clínica y participa en conferencias internacionales, compartiendo su 
                experiencia para avanzar en el campo de la salud mental.
              </p>
            </div>

            {/* Credentials */}
            <div className="mt-8">
              <h3 className="font-semibold text-foreground mb-4">Educación y Credenciales</h3>
              <ul ref={credentialsRef} className="space-y-3">
                {credentials.map((credential) => (
                  <li key={credential} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{credential}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Specializations */}
          <div ref={rightColumnRef} className="lg:sticky lg:top-32">
            <div className="bg-secondary/50 rounded-2xl p-8 lg:p-10">
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
                Áreas de Especialización
              </h3>
              <div ref={specializationsRef} className="grid sm:grid-cols-2 gap-4">
                {specializations.map((spec) => (
                  <div
                    key={spec}
                    className="bg-card rounded-xl p-4 border border-border hover:border-primary/30 transition-colors"
                  >
                    <p className="font-medium text-foreground">{spec}</p>
                  </div>
                ))}
              </div>

              {/* Quote */}
              <blockquote ref={quoteRef} className="mt-8 border-l-4 border-primary pl-6 relative">
                <div className="absolute -left-1 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-accent opacity-50" />
                <p className="text-foreground italic leading-relaxed text-lg">
                  "Cada persona tiene una historia única. Mi trabajo es escuchar, comprender y ayudar 
                  a escribir el próximo capítulo más saludable posible."
                </p>
                <footer className="mt-3 text-sm text-muted-foreground font-medium">
                  — Dra. María González
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
