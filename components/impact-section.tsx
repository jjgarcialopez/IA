import { Eye, Handshake, TrendingUp, Shield, CheckCircle } from "lucide-react"

export function ImpactSection() {
  const impacts = [
    {
      icon: Eye,
      title: "Aumento de Visibilidad y Competitividad",
      description: "El Cauca se posiciona como un destino conectado donde turistas pueden descubrir comunidades autenticas, incluso donde no hay internet.",
      metrics: ["Presencia digital 24/7", "Perfiles descargables", "Comunidades visibles"],
    },
    {
      icon: Handshake,
      title: "Mayor Articulacion entre Actores",
      description: "La red social centraliza a todos los actores del ecosistema, permitiendo conexiones directas entre turistas, comunidades, artesanos y entidades publicas.",
      metrics: ["Conexion directa", "Sin intermediarios", "Colaboracion activa"],
    },
    {
      icon: TrendingUp,
      title: "Impulso a Economias Locales",
      description: "La IA recomienda comunidades y artesanos afines a cada turista, funcionando como marketing personalizado para quienes hoy son invisibles digitalmente.",
      metrics: ["Marketing con IA", "Nuevos clientes", "Ingresos directos"],
    },
    {
      icon: Shield,
      title: "Fortalecimiento de Identidad y Gobernanza",
      description: "Los datos de conexiones permiten entender que buscan los turistas, informando mejores politicas publicas de turismo comunitario.",
      metrics: ["Datos de impacto", "Politicas informadas", "Turismo sostenible"],
    },
  ]

  const solutionMapping = [
    {
      problem: "Limitado uso de IA y Digital",
      solution: "IA genera feed personalizado y sugiere comunidades afines. El chatbot Wetwet facilita conexiones y responde dudas culturales.",
    },
    {
      problem: "Escasa Conectividad Rural",
      solution: "Modo offline completo: descarga perfiles de comunidades, mapas y catalogos para usar sin internet en cualquier zona del Cauca.",
    },
    {
      problem: "Debil Gestion de Informacion",
      solution: "Plataforma centralizada donde comunidades actualizan su informacion y turistas acceden a contenido verificado y actualizado.",
    },
    {
      problem: "Poca Integracion de Actores",
      solution: "Red social que conecta directamente turistas con comunidades, artesanos, empresarios y entidades en un solo lugar sin intermediarios.",
    },
  ]

  return (
    <section id="impacto" className="bg-muted/30 py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-accent/20 px-4 py-2 text-sm font-medium text-accent-foreground">
            Impacto Esperado
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
            Transformacion del Ecosistema Turistico
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Cauca Conecta genera impactos medibles en las cuatro dimensiones clave del reto planteado.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {impacts.map((impact, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <impact.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{impact.title}</h3>
              <p className="mb-4 text-muted-foreground">{impact.description}</p>
              <div className="flex flex-wrap gap-2">
                {impact.metrics.map((metric, i) => (
                  <span
                    key={i}
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="mb-8 text-center text-2xl font-bold text-foreground">
            Respuesta a la Problematica
          </h3>
          <div className="space-y-4">
            {solutionMapping.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      {index + 1}
                    </div>
                    <h4 className="font-semibold text-foreground md:w-48">{item.problem}</h4>
                  </div>
                  <div className="flex flex-1 items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <p className="text-muted-foreground">{item.solution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
