import { Users, MessageCircle, Download, Share2, MapPin, Heart, WifiOff, Sparkles, Store, Building2 } from "lucide-react"

export function SolutionSection() {
  const features = [
    {
      icon: Users,
      title: "Feed Comunitario",
      description: "Publicaciones de comunidades, artesanos y emprendedores locales. Los turistas descubren experiencias autenticas compartidas por quienes las viven.",
      color: "primary",
      solvesProblems: ["Poca integracion entre actores"]
    },
    {
      icon: MessageCircle,
      title: "Conexion Directa",
      description: "Chat directo entre turistas y comunidades/artesanos. Coordina visitas, pregunta sobre productos o reserva experiencias sin intermediarios.",
      color: "accent",
      solvesProblems: ["Poca integracion entre actores"]
    },
    {
      icon: Download,
      title: "Contenido Descargable",
      description: "Descarga perfiles de comunidades, mapas de rutas y catalogos de artesanias para acceder sin conexion. Tu guia turistica siempre disponible.",
      color: "primary",
      solvesProblems: ["Escasa conectividad rural", "Debil gestion informacion"]
    },
    {
      icon: WifiOff,
      title: "Modo Offline Completo",
      description: "Toda la informacion descargada funciona sin internet. Navega destinos, consulta contactos y planifica tu viaje incluso en zonas sin senal.",
      color: "accent",
      solvesProblems: ["Escasa conectividad rural"]
    },
    {
      icon: Sparkles,
      title: "IA de Recomendaciones",
      description: "Inteligencia artificial que sugiere comunidades, artesanos y experiencias basadas en tus intereses y lo que otros viajeros similares disfrutaron.",
      color: "primary",
      solvesProblems: ["Limitado uso de IA", "Debil gestion informacion"]
    },
    {
      icon: MapPin,
      title: "Mapa Interactivo",
      description: "Visualiza comunidades, puntos de interes y rutas turisticas. Funciona offline con mapas pre-descargados de las zonas que visitaras.",
      color: "accent",
      solvesProblems: ["Escasa conectividad rural", "Debil gestion informacion"]
    },
  ]

  const actors = [
    {
      icon: Users,
      title: "Comunidades Indigenas",
      description: "Comparten su cultura, tradiciones y ofrecen experiencias de turismo comunitario",
      examples: ["Misak (Guambianos)", "Nasa (Paeces)", "Coconucos", "Yanaconas"]
    },
    {
      icon: Store,
      title: "Artesanos Locales",
      description: "Promocionan y venden sus productos directamente a turistas interesados",
      examples: ["Tejidos tradicionales", "Ceramica", "Joyeria", "Gastronomia"]
    },
    {
      icon: Building2,
      title: "Empresarios y Operadores",
      description: "Ofrecen servicios de hospedaje, transporte y tours guiados",
      examples: ["Hoteles rurales", "Restaurantes", "Guias turisticos", "Transporte"]
    },
    {
      icon: Building2,
      title: "Entidades Publicas",
      description: "Coordinan politicas, eventos y promocion del destino Cauca",
      examples: ["Alcaldias", "Gobernacion", "MinCIT", "ProColombia"]
    }
  ]

  return (
    <section id="solucion" className="py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Nuestra Solucion
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
            Cauca Conecta: Red Social de Turismo Comunitario
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Una red social que integra a todos los actores del ecosistema turistico del Cauca, 
            permitiendo conexiones directas entre turistas y comunidades, con funcionamiento completo offline.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${
                  feature.color === "primary" ? "bg-primary/10" : "bg-accent/20"
                } transition-transform group-hover:scale-110`}
              >
                <feature.icon
                  className={`h-6 w-6 ${
                    feature.color === "primary" ? "text-primary" : "text-accent-foreground"
                  }`}
                />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">{feature.title}</h3>
              <p className="mb-3 text-sm text-muted-foreground">{feature.description}</p>
              <div className="flex flex-wrap gap-1">
                {feature.solvesProblems.map((problem, i) => (
                  <span key={i} className="rounded-full bg-primary/5 px-2 py-0.5 text-xs text-primary">
                    Resuelve: {problem}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Actors Integration */}
        <div className="mt-16">
          <h3 className="mb-8 text-center text-2xl font-bold text-foreground">Integracion de Actores del Ecosistema</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {actors.map((actor, index) => (
              <div key={index} className="rounded-xl border border-border bg-card p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <actor.icon className="h-5 w-5 text-primary" />
                </div>
                <h4 className="mb-2 font-semibold text-foreground">{actor.title}</h4>
                <p className="mb-3 text-sm text-muted-foreground">{actor.description}</p>
                <div className="flex flex-wrap gap-1">
                  {actor.examples.map((example, i) => (
                    <span key={i} className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How it Solves Each Problem */}
        <div className="mt-16 rounded-2xl bg-primary/5 p-8">
          <h3 className="mb-6 text-center text-xl font-bold text-foreground">Como Cauca Conecta Resuelve Cada Problema</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-card p-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">1</span>
                <span className="font-semibold text-foreground">Limitado uso de IA</span>
              </div>
              <p className="text-sm text-muted-foreground">IA integrada para recomendaciones personalizadas de comunidades, artesanos y experiencias basadas en preferencias del usuario.</p>
            </div>
            <div className="rounded-xl bg-card p-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">2</span>
                <span className="font-semibold text-foreground">Escasa conectividad rural</span>
              </div>
              <p className="text-sm text-muted-foreground">Modo offline completo: descarga perfiles, mapas y contenido para usar sin internet en cualquier zona del Cauca.</p>
            </div>
            <div className="rounded-xl bg-card p-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">3</span>
                <span className="font-semibold text-foreground">Debil gestion de informacion</span>
              </div>
              <p className="text-sm text-muted-foreground">Plataforma centralizada donde comunidades actualizan su informacion y turistas acceden a datos verificados y actuales.</p>
            </div>
            <div className="rounded-xl bg-card p-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">4</span>
                <span className="font-semibold text-foreground">Poca integracion entre actores</span>
              </div>
              <p className="text-sm text-muted-foreground">Red social que conecta directamente turistas con comunidades, artesanos, empresarios y entidades en un solo lugar.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
