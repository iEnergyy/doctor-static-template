"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Phone, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"

const navigation = [
  { name: "Sobre Mí", href: "#about" },
  { name: "Servicios", href: "#services" },
  { name: "Ubicaciones", href: "#locations" },
  { name: "Reservar Cita", href: "/book" },
]

export function MobileSidebar() {
  const [isMounted, setIsMounted] = useState(false)
  const { setOpenMobile } = useSidebar()

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Only render on client and on mobile
  if (!isMounted) {
    return null
  }

  const handleLinkClick = () => {
    setOpenMobile(false)
  }

  return (
    <Sidebar collapsible="offcanvas" side="right" className="lg:hidden">
      <SidebarHeader>
        <div className="flex items-center justify-between w-full">
          <Link href="/" className="-m-1.5 p-1.5" onClick={handleLinkClick}>
            <span className="font-serif text-xl font-semibold text-sidebar-foreground">
              Dra. María González
            </span>
          </Link>
          <SidebarTrigger className="-m-2.5 rounded-md p-2.5 text-sidebar-foreground">
            <span className="sr-only">Cerrar menú</span>
            <X className="h-6 w-6" aria-hidden="true" />
          </SidebarTrigger>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild>
                    <Link href={item.href} onClick={handleLinkClick}>
                      {item.name}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t-0 pb-6">
        <div className="flex flex-col gap-4 w-full">
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-base font-medium text-sidebar-accent-foreground hover:text-sidebar-accent-foreground/80 transition-colors"
            onClick={handleLinkClick}
          >
            <Phone className="h-5 w-5" />
            Contactar por WhatsApp
          </a>
          <Button asChild className="w-full">
            <Link href="/book" onClick={handleLinkClick}>Reservar Cita</Link>
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
