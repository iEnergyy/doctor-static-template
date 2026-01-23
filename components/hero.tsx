import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Award, GraduationCap, Heart } from "lucide-react"

const stats = [
  { label: "Years Experience", value: "15+", icon: Award },
  { label: "Patients Treated", value: "10,000+", icon: Heart },
  { label: "Board Certifications", value: "3", icon: GraduationCap },
]

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/50 rounded-bl-[100px]" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
              Board Certified Cardiologist
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-tight text-balance">
              Your Heart Deserves Expert Care
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Dr. Sarah Mitchell combines cutting-edge cardiovascular medicine with compassionate, 
              patient-centered care. With over 15 years of experience and thousands of successful 
              treatments, your heart health is in the best hands.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="text-base">
                <Link href="/book">Book an Appointment</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base bg-transparent">
                <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
                  Message on WhatsApp
                </a>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <stat.icon className="h-5 w-5 text-primary" />
                    <span className="text-2xl sm:text-3xl font-semibold text-foreground">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor Portrait */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/doctor-portrait.jpg"
                alt="Dr. Sarah Mitchell, Board Certified Cardiologist"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
