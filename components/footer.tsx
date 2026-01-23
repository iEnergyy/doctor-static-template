import Link from "next/link"
import { Brain, Phone, Mail, MapPin } from "lucide-react"

const quickLinks = [
  { name: "Sobre Mí", href: "#about" },
  { name: "Servicios", href: "#services" },
  { name: "Ubicaciones", href: "#locations" },
  { name: "Reservar Cita", href: "/book" },
]

const services = [
  "Evaluación Psicológica",
  "Terapia Individual",
  "Terapia de Pareja",
  "Terapia Familiar",
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <Brain className="h-6 w-6 text-accent" />
              <span className="font-serif text-xl font-semibold">Dra. María González</span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              Psicóloga clínica certificada dedicada a brindar atención psicológica excepcional 
              con compasión y experiencia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-background/70 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Phone className="h-4 w-4 shrink-0" />
                +34 91 123 4567
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <Mail className="h-4 w-4 shrink-0" />
                contacto@dragonzalez.com
              </li>
              <li className="flex items-start gap-3 text-sm text-background/70">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                Calle Gran Vía, 45, Planta 3<br />28013 Madrid, España
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} Dra. María González Psicología. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-background/50 hover:text-background transition-colors">
              Política de Privacidad
            </Link>
            <Link href="#" className="text-sm text-background/50 hover:text-background transition-colors">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
