"use client"

import Link from "next/link"
import { Menu, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { MobileSidebar } from "@/components/mobile-sidebar"

const navigation = [
  { name: "Sobre Mí", href: "#about" },
  { name: "Servicios", href: "#services" },
  { name: "Ubicaciones", href: "#locations" },
  { name: "Reservar Cita", href: "/book" },
]

export function Header() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex lg:flex-1">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="font-serif text-xl font-semibold text-foreground">
                Dra. María González
              </span>
              <span className="ml-2 text-xs text-muted-foreground hidden sm:inline">
                Psicóloga Clínica
              </span>
            </Link>
          </div>
          
          <div className="flex lg:hidden">
            <SidebarTrigger asChild>
              <button
                type="button"
                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
              >
                <span className="sr-only">Abrir menú principal</span>
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </SidebarTrigger>
          </div>
          
          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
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
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
            >
              <Phone className="h-4 w-4" />
              WhatsApp
            </a>
            <Button asChild>
              <Link href="/book">Reservar Ahora</Link>
            </Button>
          </div>
        </nav>
      </header>
      <MobileSidebar />
    </>
  )
}
