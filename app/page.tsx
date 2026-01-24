import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Locations } from "@/components/locations"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ScrollProgress } from "@/components/scroll-progress"
import { CursorFollower } from "@/components/cursor-follower"

export default function Home() {
  return (
    <div className="w-full bg-background">
      <ScrollProgress />
      <CursorFollower />
      <Header />
      <main className="w-full">
        <Hero />
        <About />
        <Services />
        <Locations />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
