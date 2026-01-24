"use client"

import { useEffect, useRef } from "react"
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { fadeInOnScroll, staggerFadeInOnScroll, parallax, cardFlip3D, textReveal, magneticButton } from "@/lib/animations"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const locations = [
  {
    name: "Centro de Psicología Madrid Centro",
    address: "Calle Gran Vía, 45, Planta 3",
    city: "28013 Madrid, España",
    phone: "+34 91 123 4567",
    hours: "Lun-Vie: 9:00 - 19:00",
    features: ["Servicios completos", "Acceso en silla de ruedas", "Aparcamiento cercano"],
    mapUrl: "https://maps.google.com",
  },
  {
    name: "Clínica Salamanca",
    address: "Calle Serrano, 125",
    city: "28006 Madrid, España",
    phone: "+34 91 234 5678",
    hours: "Lun-Jue: 10:00 - 20:00",
    features: ["Citas el mismo día", "Terapia de pareja", "Personal multilingüe"],
    mapUrl: "https://maps.google.com",
  },
  {
    name: "Consultorio Chamberí",
    address: "Avenida de América, 28, 2º B",
    city: "28028 Madrid, España",
    phone: "+34 91 345 6789",
    hours: "Mar-Sáb: 9:30 - 18:30",
    features: ["Consultas virtuales", "Terapia familiar", "Horarios flexibles"],
    mapUrl: "https://maps.google.com",
  },
]

export function Locations() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const locationsRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    // Text reveal for title
    if (titleRef.current) {
      textReveal(titleRef.current, { splitType: "words", direction: "up" })
    }

    fadeInOnScroll(headerRef.current, { y: 50 })
    
    // Advanced card animations
    const cards = locationsRef.current?.children
    if (cards) {
      Array.from(cards).forEach((card, index) => {
        const cardElement = card as HTMLElement
        
        // 3D flip effect
        cardFlip3D(cardElement)
        
        // Map parallax
        const mapElement = cardElement.querySelector(".map-container")
        if (mapElement) {
          parallax(mapElement, {
            speed: -20 - index * 5,
            start: "top bottom",
            end: "bottom top",
          })
        }

        // Icon animations
        const icons = cardElement.querySelectorAll("svg")
        icons.forEach((icon) => {
          cardElement.addEventListener("mouseenter", () => {
            gsap.to(icon, {
              rotation: 360,
              scale: 1.2,
              duration: 0.5,
              ease: "back.out(1.7)",
            })
          })
          cardElement.addEventListener("mouseleave", () => {
            gsap.to(icon, {
              rotation: 0,
              scale: 1,
              duration: 0.3,
              ease: "power2.out",
            })
          })
        })

        // Feature tags animation
        const tags = cardElement.querySelectorAll("span")
        cardElement.addEventListener("mouseenter", () => {
          gsap.fromTo(tags,
            { scale: 0.8, opacity: 0.7 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.3,
              stagger: 0.05,
              ease: "back.out(1.7)",
            }
          )
        })
      })
    }
    
    staggerFadeInOnScroll(locationsRef.current?.children, { stagger: 0.15, y: 50 })
    fadeInOnScroll(ctaRef.current, { y: 30 })

    // Magnetic buttons in CTA
    const ctaButtons = ctaRef.current?.querySelectorAll("a, button")
    ctaButtons?.forEach((btn) => {
      magneticButton(btn as HTMLElement)
    })
  }, [])

  return (
    <section ref={sectionRef} id="locations" className="pt-20 lg:pt-32 pb-12 lg:pb-16 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Nuestras Ubicaciones
          </p>
          <h2 ref={titleRef} className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-6 text-balance">
            Ubicaciones Convenientes en Madrid
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Con tres ubicaciones en la ciudad, la atención psicológica de calidad siempre está cerca. 
            Elige la consulta que sea más conveniente para ti.
          </p>
        </div>

        {/* Locations Grid */}
        <div ref={locationsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => (
            <div
              key={location.name}
              className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-2xl transition-all duration-300 transform-gpu perspective-1000 group"
            >
              {/* Map placeholder */}
              <div className="map-container h-40 bg-secondary relative overflow-hidden group-hover:bg-gradient-to-br from-primary/10 to-accent/10 transition-colors duration-300">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-primary/40 mx-auto mb-2 group-hover:text-primary/60 transition-colors duration-300" />
                    <p className="text-xs text-muted-foreground group-hover:text-foreground transition-colors duration-300">Vista Previa del Mapa</p>
                  </div>
                </div>
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm rounded-full p-2 hover:bg-card transition-colors z-10"
                >
                  <ExternalLink className="w-4 h-4 text-primary" />
                </a>
              </div>

              <div className="p-6">
                <h3 className="font-semibold text-lg text-foreground mb-4">
                  {location.name}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                    <div className="text-sm text-muted-foreground">
                      <p>{location.address}</p>
                      <p>{location.city}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                    <a
                      href={`tel:${location.phone.replace(/[^\d+]/g, "")}`}
                      className="text-sm text-primary hover:underline"
                    >
                      {location.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                    <p className="text-sm text-muted-foreground">{location.hours}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {location.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div ref={ctaRef} className="mt-16 bg-card rounded-2xl border border-border p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
                ¿Necesitas Ayuda para Elegir una Ubicación?
              </h3>
              <p className="text-muted-foreground">
                Nuestro equipo puede ayudarte a encontrar la ubicación más conveniente para tus necesidades 
                y programar tu cita.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
              <Button variant="outline" asChild className="relative overflow-hidden group">
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="relative z-10">
                  <span className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10">Chatear por WhatsApp</span>
                </a>
              </Button>
              <Button asChild className="relative overflow-hidden group">
                <Link href="/book" className="relative z-10">
                  <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10">Reservar Cita</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
