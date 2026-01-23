import { MapPin, Phone, Clock, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const locations = [
  {
    name: "Downtown Medical Center",
    address: "450 Park Avenue, Suite 800",
    city: "New York, NY 10022",
    phone: "(212) 555-0100",
    hours: "Mon-Fri: 8:00 AM - 5:00 PM",
    features: ["Full diagnostic services", "On-site imaging", "Ample parking"],
    mapUrl: "https://maps.google.com",
  },
  {
    name: "Westside Heart Clinic",
    address: "125 West 72nd Street",
    city: "New York, NY 10023",
    phone: "(212) 555-0200",
    hours: "Mon-Thu: 9:00 AM - 6:00 PM",
    features: ["Stress testing", "Same-day appointments", "Wheelchair accessible"],
    mapUrl: "https://maps.google.com",
  },
  {
    name: "Brooklyn Cardiac Care",
    address: "789 Atlantic Avenue, Floor 3",
    city: "Brooklyn, NY 11217",
    phone: "(718) 555-0300",
    hours: "Tue-Sat: 8:30 AM - 4:30 PM",
    features: ["Echocardiography", "Virtual visits available", "Multilingual staff"],
    mapUrl: "https://maps.google.com",
  },
]

export function Locations() {
  return (
    <section id="locations" className="py-20 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Our Locations
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-6 text-balance">
            Convenient Locations Across New York
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            With three locations throughout the city, quality cardiac care is always nearby. 
            Choose the office that's most convenient for you.
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => (
            <div
              key={location.name}
              className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Map placeholder */}
              <div className="h-40 bg-secondary relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-primary/40 mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Map Preview</p>
                  </div>
                </div>
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm rounded-full p-2 hover:bg-card transition-colors"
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
                      href={`tel:${location.phone.replace(/[^\d]/g, "")}`}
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
        <div className="mt-16 bg-card rounded-2xl border border-border p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
                Need Help Choosing a Location?
              </h3>
              <p className="text-muted-foreground">
                Our team can help you find the most convenient location for your needs 
                and schedule your appointment.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 lg:justify-end">
              <Button variant="outline" asChild>
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
              <Button asChild>
                <Link href="/book">Book Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
