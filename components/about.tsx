import { CheckCircle2 } from "lucide-react"

const credentials = [
  "Harvard Medical School - MD",
  "Johns Hopkins Hospital - Cardiology Fellowship",
  "Board Certified in Cardiovascular Disease",
  "Fellow of the American College of Cardiology (FACC)",
  "Fellow of the American Heart Association (FAHA)",
]

const specializations = [
  "Preventive Cardiology",
  "Heart Failure Management",
  "Interventional Procedures",
  "Cardiac Imaging",
  "Women's Heart Health",
  "Arrhythmia Treatment",
]

export function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - About Text */}
          <div>
            <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
              About Dr. Mitchell
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-6 text-balance">
              Dedicated to Excellence in Cardiovascular Care
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Dr. Sarah Mitchell is a board-certified cardiologist with over 15 years of 
                experience in diagnosing and treating heart conditions. Her passion for 
                cardiovascular health began during her residency at Johns Hopkins, where she 
                witnessed firsthand the life-changing impact of quality cardiac care.
              </p>
              <p>
                Known for her warm, patient-first approach, Dr. Mitchell takes the time to 
                understand each patient's unique health history and concerns. She believes 
                that effective treatment starts with clear communication and mutual trust.
              </p>
              <p>
                When she's not caring for patients, Dr. Mitchell contributes to cardiovascular 
                research and speaks at medical conferences worldwide, sharing her expertise 
                to advance the field of cardiology.
              </p>
            </div>

            {/* Credentials */}
            <div className="mt-8">
              <h3 className="font-semibold text-foreground mb-4">Education & Credentials</h3>
              <ul className="space-y-3">
                {credentials.map((credential) => (
                  <li key={credential} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{credential}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Specializations */}
          <div className="lg:sticky lg:top-32">
            <div className="bg-secondary/50 rounded-2xl p-8 lg:p-10">
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
                Areas of Expertise
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {specializations.map((spec) => (
                  <div
                    key={spec}
                    className="bg-card rounded-xl p-4 border border-border hover:border-primary/30 transition-colors"
                  >
                    <p className="font-medium text-foreground">{spec}</p>
                  </div>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mt-8 border-l-4 border-primary pl-6">
                <p className="text-foreground italic leading-relaxed">
                  "Every heart has a story. My job is to listen, understand, and help write 
                  the healthiest next chapter possible."
                </p>
                <footer className="mt-3 text-sm text-muted-foreground">
                  — Dr. Sarah Mitchell
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
