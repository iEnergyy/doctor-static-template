import { 
  Heart, 
  Activity, 
  Stethoscope, 
  Scan, 
  Pill, 
  HeartPulse,
  ArrowRight
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Heart,
    title: "Comprehensive Heart Evaluation",
    description: "Complete cardiac assessment including physical exam, health history review, and risk factor analysis.",
    features: ["Full cardiac workup", "Risk assessment", "Personalized care plan"]
  },
  {
    icon: Activity,
    title: "ECG & Stress Testing",
    description: "Advanced diagnostic testing to evaluate heart rhythm, function, and exercise capacity.",
    features: ["12-lead ECG", "Treadmill stress test", "Nuclear stress imaging"]
  },
  {
    icon: Scan,
    title: "Cardiac Imaging",
    description: "State-of-the-art imaging technology for detailed visualization of heart structure and function.",
    features: ["Echocardiography", "Cardiac CT", "Heart MRI coordination"]
  },
  {
    icon: Stethoscope,
    title: "Preventive Cardiology",
    description: "Proactive strategies to prevent heart disease and optimize cardiovascular health.",
    features: ["Cholesterol management", "Blood pressure control", "Lifestyle counseling"]
  },
  {
    icon: HeartPulse,
    title: "Arrhythmia Management",
    description: "Expert diagnosis and treatment of irregular heart rhythms using the latest techniques.",
    features: ["Holter monitoring", "Event recording", "Treatment planning"]
  },
  {
    icon: Pill,
    title: "Heart Failure Care",
    description: "Comprehensive management of heart failure with focus on improving quality of life.",
    features: ["Medication optimization", "Device therapy", "Lifestyle modification"]
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Our Services
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-6 text-balance">
            Comprehensive Cardiac Care Under One Roof
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From routine checkups to complex cardiac conditions, Dr. Mitchell provides 
            a full spectrum of cardiovascular services using the latest medical advances.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl border border-border p-6 lg:p-8 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            Not sure which service you need? Let's discuss your heart health.
          </p>
          <Button asChild size="lg">
            <Link href="/book" className="inline-flex items-center gap-2">
              Schedule a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
