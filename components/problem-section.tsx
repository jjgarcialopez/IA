import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { WifiOff, Database, Users, Cpu, AlertTriangle } from "lucide-react"

const problems = [
  {
    icon: Cpu,
    title: "Limitado uso de herramientas digitales e IA",
    description: "Las comunidades y empresarios turisticos del Cauca no aprovechan las tecnologias digitales ni la inteligencia artificial para promocionar sus servicios y conectar con turistas potenciales.",
    impact: "Invisibilidad digital del destino"
  },
  {
    icon: WifiOff,
    title: "Escasa conectividad en zonas rurales",
    description: "Gran parte del territorio caucano, especialmente las zonas con mayor potencial turistico y cultural, carece de acceso estable a internet, limitando la comunicacion y el acceso a informacion.",
    impact: "Exclusion de la economia digital"
  },
  {
    icon: Database,
    title: "Debil gestion de la informacion turistica",
    description: "No existe un sistema centralizado y actualizado que recopile, organice y distribuya informacion sobre destinos, servicios, eventos culturales y experiencias turisticas del departamento.",
    impact: "Informacion dispersa y desactualizada"
  },
  {
    icon: Users,
    title: "Poca integracion entre actores del ecosistema",
    description: "Comunidades indigenas, artesanos, empresarios, operadores turisticos y entidades publicas trabajan de manera aislada, sin mecanismos efectivos de colaboracion y articulacion.",
    impact: "Duplicidad de esfuerzos y perdida de oportunidades"
  }
]

export function ProblemSection() {
  return (
    <section id="problema" className="bg-muted/30 py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-destructive/10 px-4 py-2 text-sm font-medium text-destructive">
            <AlertTriangle className="h-4 w-4" />
            Contexto del Reto
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Problematica del Ecosistema Turistico del Cauca
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            El departamento del Cauca posee un inmenso potencial turistico derivado de su diversidad cultural, natural y ancestral. 
            Sin embargo, el sector enfrenta serias limitaciones que impiden consolidarlo como un destino turistico sostenible y de paz.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {problems.map((problem, index) => (
            <Card key={index} className="border-destructive/20 bg-card transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10">
                  <problem.icon className="h-6 w-6 text-destructive" />
                </div>
                <CardTitle className="text-xl text-foreground">{problem.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">{problem.description}</p>
                <div className="inline-flex items-center rounded-full bg-destructive/5 px-3 py-1 text-sm font-medium text-destructive">
                  {problem.impact}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-card p-6 text-center">
          <p className="text-lg font-medium text-foreground">
            Esto genera <span className="text-destructive">duplicidad de esfuerzos</span>, baja promocion de destinos y 
            <span className="text-destructive"> perdida de oportunidades economicas</span> para los actores locales.
          </p>
        </div>
      </div>
    </section>
  )
}
