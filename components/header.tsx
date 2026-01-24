"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { Menu, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { MobileSidebar } from "@/components/mobile-sidebar"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { magneticButton } from "@/lib/animations"

const navigation = [
  { name: "Sobre Mí", href: "#about" },
  { name: "Servicios", href: "#services" },
  { name: "Ubicaciones", href: "#locations" },
  { name: "Reservar Cita", href: "/book" },
]

export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const navRef = useRef<HTMLDivElement>(null)
  const ctaButtonRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!headerRef.current) return

    // Scroll-based header transformation
    ScrollTrigger.create({
      trigger: "body",
      start: "top -100",
      onEnter: () => {
        gsap.to(headerRef.current, {
          backgroundColor: "rgba(var(--background), 0.95)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
          duration: 0.3,
        })
      },
      onLeaveBack: () => {
        gsap.to(headerRef.current, {
          backgroundColor: "rgba(var(--background), 0.8)",
          backdropFilter: "blur(8px)",
          boxShadow: "none",
          duration: 0.3,
        })
      },
    })

    // Animated underline on nav links
    const navLinks = navRef.current?.querySelectorAll("a")
    navLinks?.forEach((link) => {
      const underline = document.createElement("span")
      underline.className = "absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300"
      link.style.position = "relative"
      link.appendChild(underline)

      link.addEventListener("mouseenter", () => {
        gsap.to(underline, {
          width: "100%",
          duration: 0.3,
          ease: "power2.out",
        })
      })

      link.addEventListener("mouseleave", () => {
        gsap.to(underline, {
          width: 0,
          duration: 0.3,
          ease: "power2.out",
        })
      })
    })

    // Magnetic effects
    if (logoRef.current) magneticButton(logoRef.current)
    if (ctaButtonRef.current) magneticButton(ctaButtonRef.current)

    // Logo animation on scroll
    ScrollTrigger.create({
      trigger: "body",
      start: "top -50",
      onEnter: () => {
        gsap.to(logoRef.current, {
          scale: 0.95,
          duration: 0.3,
        })
      },
      onLeaveBack: () => {
        gsap.to(logoRef.current, {
          scale: 1,
          duration: 0.3,
        })
      },
    })
  }, [])

  return (
    <>
      <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex lg:flex-1">
            <Link ref={logoRef} href="/" className="-m-1.5 p-1.5 inline-block group">
              <span className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                Dra. María González
              </span>
              <span className="ml-2 text-xs text-muted-foreground hidden sm:inline group-hover:text-foreground transition-colors duration-300">
                Psicóloga Clínica
              </span>
            </Link>
          </div>
          
          <div className="flex lg:hidden">
            <SidebarTrigger asChild>
              <button
                type="button"
                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground hover:bg-secondary/50 transition-colors"
              >
                <span className="sr-only">Abrir menú principal</span>
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </SidebarTrigger>
          </div>
          
          <div ref={navRef} className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative"
              >
                {item.name}
              </Link>
            ))}
          </div>
          
          <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4">
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors group"
            >
              <Phone className="h-4 w-4 group-hover:rotate-12 transition-transform duration-300" />
              WhatsApp
            </a>
            <Button ref={ctaButtonRef} asChild className="relative overflow-hidden group">
              <Link href="/book" className="relative z-10">
                <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">Reservar Ahora</span>
              </Link>
            </Button>
          </div>
        </nav>
      </header>
      <MobileSidebar />
    </>
  )
}
