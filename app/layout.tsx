import React from "react"
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ScrollProvider } from '@/components/scroll-provider'
import { SidebarProvider } from '@/components/ui/sidebar'
import './globals.css'

const _inter = Inter({ subsets: ["latin"] });
const _playfair = Playfair_Display({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Dra. María González | Psicóloga Clínica Certificada',
  description: 'Atención psicológica experta con un toque personal. Reserva tu cita con la Dra. María González, psicóloga clínica con más de 15 años de experiencia en terapia individual, de pareja y familiar.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="w-full">
      <body className={`font-sans antialiased w-full`}>
        <SidebarProvider>
          <div className="w-full flex-1">
            <ScrollProvider>
              {children}
            </ScrollProvider>
          </div>
        </SidebarProvider>
        <Analytics />
      </body>
    </html>
  )
}
