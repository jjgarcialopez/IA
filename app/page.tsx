import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { ImpactSection } from "@/components/impact-section"
import { PromptsSection } from "@/components/prompts-section"
import { DocumentationSection } from "@/components/documentation-section"
import { PrototypeSection } from "@/components/prototype-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ImpactSection />
      <PromptsSection />
      <DocumentationSection />
      <PrototypeSection />
      <Footer />
    </main>
  )
}
