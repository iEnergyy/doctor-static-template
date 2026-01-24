"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, MapPin, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { fadeIn, textReveal, magneticButton } from "@/lib/animations"
import { gsap } from "gsap"

const locations = [
  { id: "centro", name: "Centro de Psicología Madrid Centro", address: "Calle Gran Vía, 45, Planta 3" },
  { id: "salamanca", name: "Clínica Salamanca", address: "Calle Serrano, 125" },
  { id: "chamberi", name: "Consultorio Chamberí", address: "Avenida de América, 28, 2º B" },
]

const services = [
  "Evaluación Psicológica Integral",
  "Terapia Individual",
  "Terapia de Pareja",
  "Terapia Familiar",
  "Terapia Cognitivo-Conductual (TCC)",
  "Manejo de Ansiedad y Estrés",
  "Segunda Opinión",
]

const timeSlots = [
  "9:00", "9:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
]

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const leftColumnRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const submitButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    // Title text reveal
    if (titleRef.current) {
      textReveal(titleRef.current, { splitType: "words", direction: "up" })
    }

    fadeIn(leftColumnRef.current, { delay: 0.2, y: 30 })
    fadeIn(formRef.current, { delay: 0.4, y: 30 })

    // Enhanced focus animations to form fields
    const inputs = formRef.current?.querySelectorAll("input, textarea")
    if (inputs) {
      inputs.forEach((input) => {
        const inputEl = input as HTMLElement
        const label = inputEl.previousElementSibling as HTMLElement
        
        const handleFocus = () => {
          gsap.to(inputEl, {
            scale: 1.02,
            borderColor: "var(--primary)",
            duration: 0.3,
            ease: "power2.out",
          })
          if (label) {
            gsap.to(label, {
              color: "var(--primary)",
              y: -2,
              duration: 0.3,
              ease: "power2.out",
            })
          }
        }
        const handleBlur = () => {
          gsap.to(inputEl, {
            scale: 1,
            borderColor: "var(--border)",
            duration: 0.3,
            ease: "power2.out",
          })
          if (label) {
            gsap.to(label, {
              color: "var(--muted-foreground)",
              y: 0,
              duration: 0.3,
              ease: "power2.out",
            })
          }
        }
        inputEl.addEventListener("focus", handleFocus)
        inputEl.addEventListener("blur", handleBlur)
      })
    }

    // Magnetic submit button
    if (submitButtonRef.current) {
      magneticButton(submitButtonRef.current)
    }

    // Benefit icons animation
    const benefitIcons = leftColumnRef.current?.querySelectorAll("svg")
    benefitIcons?.forEach((icon, index) => {
      gsap.from(icon, {
        scale: 0,
        rotation: -180,
        duration: 0.6,
        delay: 0.5 + index * 0.1,
        ease: "back.out(1.7)",
      })
    })
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 relative">
            <CheckCircle2 className="w-10 h-10 text-accent relative z-10" />
            <div className="absolute inset-0 bg-accent/20 rounded-full animate-ping" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-foreground mb-4">
            ¡Solicitud de Cita Recibida!
          </h1>
          <p className="text-muted-foreground mb-8">
            Gracias por reservar con la Dra. González. Nuestro equipo te contactará 
            en las próximas 24 horas para confirmar tu cita.
          </p>
          <div className="space-y-3">
            <Button asChild className="w-full">
              <Link href="/">Volver al Inicio</Link>
            </Button>
            <Button variant="outline" asChild className="w-full bg-transparent">
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                ¿Preguntas? Chatea por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al Inicio
          </Link>
        </div>
      </header>

      <main className="py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left Column - Info */}
            <div ref={leftColumnRef}>
              <h1 ref={titleRef} className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-4 text-balance">
                Reserva tu Cita
              </h1>
              <p className="text-muted-foreground text-lg mb-8">
                Da el primer paso hacia una mejor salud mental. Completa el formulario 
                y confirmaremos tu cita en las próximas 24 horas.
              </p>

              {/* Benefits */}
              <div className="space-y-4 mb-8">
                {[
                  { icon: Calendar, text: "Horarios flexibles que se adaptan a tu vida" },
                  { icon: Clock, text: "Citas disponibles en la misma semana" },
                  { icon: MapPin, text: "Tres ubicaciones convenientes" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Info Card */}
              <div className="bg-secondary/50 rounded-2xl p-6">
                <h3 className="font-semibold text-foreground mb-3">Qué Traer</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Documento de identidad válido</li>
                  <li>• Tarjeta de seguro (si aplica)</li>
                  <li>• Informes psicológicos previos (si los tienes)</li>
                  <li>• Lista de preguntas o preocupaciones</li>
                </ul>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Info */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Información Personal</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Nombre</Label>
                      <Input id="firstName" placeholder="María" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Apellidos</Label>
                      <Input id="lastName" placeholder="García" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input id="email" type="email" placeholder="maria@ejemplo.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input id="phone" type="tel" placeholder="+34 600 123 456" required />
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <h3 className="font-semibold text-foreground">Detalles de la Cita</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="location">Ubicación Preferida</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona una ubicación" />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((loc) => (
                          <SelectItem key={loc.id} value={loc.id}>
                            <span className="font-medium">{loc.name}</span>
                            <span className="text-muted-foreground ml-2 text-sm">
                              - {loc.address}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Tipo de Servicio</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un servicio" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service} value={service.toLowerCase().replace(/ /g, "-")}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Fecha Preferida</Label>
                      <Input 
                        id="date" 
                        type="date" 
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="time">Hora Preferida</Label>
                      <Select value={selectedTime} onValueChange={setSelectedTime} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona una hora" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="space-y-4 pt-4 border-t border-border">
                  <h3 className="font-semibold text-foreground">Información Adicional</h3>
                  <div className="space-y-2">
                    <Label htmlFor="reason">Motivo de la Consulta</Label>
                    <Textarea 
                      id="reason" 
                      placeholder="Por favor, describe brevemente tus síntomas o el motivo de la cita..."
                      rows={4}
                    />
                  </div>
                </div>

                <Button ref={submitButtonRef} type="submit" size="lg" className="w-full relative overflow-hidden group">
                  <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10">Solicitar Cita</span>
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Al enviar este formulario, aceptas nuestra política de privacidad. 
                  Tu información es segura y solo se utilizará para programar citas.
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
