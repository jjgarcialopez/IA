"use client"

import { useState } from "react"
import { FileText, ChevronDown, ChevronRight, BookOpen, Target, Lightbulb, Code, Layers, Users, BarChart } from "lucide-react"

interface Section {
  id: string
  title: string
  icon: React.ElementType
  content: React.ReactNode
}

export function DocumentationSection() {
  const [expandedSections, setExpandedSections] = useState<string[]>(["resumen"])

  const toggleSection = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )
  }

  const sections: Section[] = [
    {
      id: "resumen",
      title: "Resumen Ejecutivo",
      icon: FileText,
      content: (
        <div className="space-y-4">
          <p>
            <strong>Cauca Conecta</strong> es una red social de turismo comunitario disenada para fortalecer el ecosistema 
            turistico del departamento del Cauca, Colombia. Esta plataforma conecta directamente a turistas con comunidades 
            indigenas, artesanos y emprendedores locales, permitiendo interacciones autenticas incluso en zonas sin 
            conectividad a internet.
          </p>
          <p>
            La propuesta responde directamente a los cuatro problemas identificados: limitado uso de herramientas 
            digitales e IA, escasa conectividad en zonas rurales, debil gestion de informacion turistica, y poca integracion 
            entre comunidades, artesanos, empresarios y entidades publicas.
          </p>
          <div className="rounded-lg bg-primary/10 p-4">
            <h4 className="mb-2 font-semibold text-primary">Propuesta de Valor</h4>
            <p className="text-sm text-muted-foreground">
              Una red social que facilita conexiones autenticas entre turistas y comunidades locales del Cauca, 
              con funcionamiento completo offline para zonas rurales sin conectividad.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "contexto",
      title: "Contexto y Problematica",
      icon: Target,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold">Marco del Reto</h4>
          <p>
            En el marco del sello Colombia Destinos de Paz, que promueve la construccion de paz a traves del turismo 
            responsable y comunitario, este reto busca impulsar soluciones tecnologicas que fortalezcan el ecosistema 
            turistico del Cauca y promuevan la inclusion de las comunidades locales en la economia digital.
          </p>

          <h4 className="font-semibold">Problemas Identificados</h4>
          <ul className="list-inside list-disc space-y-2 text-muted-foreground">
            <li><strong>Limitado uso de herramientas digitales e IA:</strong> El sector turistico no aprovecha las tecnologias emergentes.</li>
            <li><strong>Escasa conectividad en zonas rurales:</strong> Las comunidades remotas carecen de acceso a internet estable.</li>
            <li><strong>Debil gestion de informacion turistica:</strong> No existe plataforma centralizada de datos turisticos.</li>
            <li><strong>Poca integracion entre actores:</strong> Trabajo aislado entre comunidades, empresarios y gobierno.</li>
          </ul>

          <h4 className="font-semibold">Consecuencias</h4>
          <p className="text-muted-foreground">
            Esta problematica genera duplicidad de esfuerzos, baja promocion de destinos y perdida de oportunidades 
            economicas para los actores locales, especialmente artesanos y pequenos empresarios.
          </p>
        </div>
      ),
    },
    {
      id: "solucion",
      title: "Descripcion de la Solucion",
      icon: Lightbulb,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold">Concepto Central: Red Social Comunitaria</h4>
          <p>
            Cauca Conecta funciona como una red social especializada donde turistas pueden seguir comunidades, 
            artesanos y emprendedores, ver sus publicaciones, enviar mensajes directos y descargar contenido 
            para uso offline.
          </p>

          <h4 className="font-semibold">Componentes Principales</h4>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-border p-4">
              <h5 className="mb-2 font-medium text-primary">1. Feed Comunitario</h5>
              <p className="text-sm text-muted-foreground">
                Publicaciones de comunidades, artesanos y eventos culturales. El turista descubre experiencias 
                autenticas compartidas por quienes las viven.
              </p>
            </div>
            <div className="rounded-lg border border-border p-4">
              <h5 className="mb-2 font-medium text-primary">2. Conexion Directa</h5>
              <p className="text-sm text-muted-foreground">
                Chat directo entre turistas y comunidades para coordinar visitas, preguntar sobre productos 
                o reservar experiencias sin intermediarios.
              </p>
            </div>
            <div className="rounded-lg border border-border p-4">
              <h5 className="mb-2 font-medium text-primary">3. Modo Offline</h5>
              <p className="text-sm text-muted-foreground">
                Descarga de perfiles completos de comunidades, mapas y catalogos para acceder sin conexion 
                en zonas rurales del Cauca.
              </p>
            </div>
            <div className="rounded-lg border border-border p-4">
              <h5 className="mb-2 font-medium text-primary">4. Asistente IA (Wetwet)</h5>
              <p className="text-sm text-muted-foreground">
                Chatbot que facilita conexiones, sugiere comunidades afines y responde preguntas sobre 
                cultura y tradiciones del Cauca.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "arquitectura",
      title: "Arquitectura Tecnica",
      icon: Layers,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold">Arquitectura de Tres Capas</h4>
          
          <div className="space-y-4">
            <div className="rounded-lg border-2 border-primary/30 bg-primary/5 p-4">
              <h5 className="mb-2 font-medium text-primary">Capa de Usuario (Frontend)</h5>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                <li>Aplicacion movil hibrida (React Native / Flutter)</li>
                <li>Progressive Web App (PWA) para acceso web</li>
                <li>Almacenamiento local con SQLite/IndexedDB</li>
                <li>Interfaz tipo red social (feed, perfiles, mensajes)</li>
              </ul>
            </div>

            <div className="rounded-lg border-2 border-accent/30 bg-accent/10 p-4">
              <h5 className="mb-2 font-medium text-accent-foreground">Capa Edge Computing (Sincronizacion)</h5>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                <li>Descarga selectiva de perfiles y contenido</li>
                <li>Sincronizacion inteligente de mensajes</li>
                <li>Cache de contenido multimedia</li>
                <li>Deteccion automatica de conectividad</li>
              </ul>
            </div>

            <div className="rounded-lg border-2 border-chart-4/30 bg-chart-4/10 p-4">
              <h5 className="mb-2 font-medium">Capa Cloud (Backend)</h5>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                <li>Base de datos de comunidades y perfiles</li>
                <li>Sistema de mensajeria en tiempo real</li>
                <li>Motor de recomendaciones IA</li>
                <li>Analytics de impacto comunitario</li>
              </ul>
            </div>
          </div>

          <h4 className="font-semibold">Stack Tecnologico Propuesto</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-2 text-left font-medium">Componente</th>
                  <th className="py-2 text-left font-medium">Tecnologia</th>
                  <th className="py-2 text-left font-medium">Justificacion</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border">
                  <td className="py-2">Frontend Movil</td>
                  <td className="py-2">React Native + Expo</td>
                  <td className="py-2">Desarrollo multiplataforma, soporte offline</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-2">Base de Datos Local</td>
                  <td className="py-2">SQLite + WatermelonDB</td>
                  <td className="py-2">Sincronizacion offline-first</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-2">Backend</td>
                  <td className="py-2">Node.js + Socket.io</td>
                  <td className="py-2">Mensajeria en tiempo real</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-2">IA Recomendaciones</td>
                  <td className="py-2">TensorFlow Recommenders</td>
                  <td className="py-2">Sugerencias personalizadas</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-2">Cloud</td>
                  <td className="py-2">Supabase / Firebase</td>
                  <td className="py-2">Base de datos en tiempo real, auth</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ),
    },
    {
      id: "ia",
      title: "Implementacion de IA",
      icon: Code,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold">Sistema de Recomendaciones para el Feed</h4>
          <p>
            El algoritmo de IA genera un feed personalizado que conecta turistas con comunidades afines 
            basandose en intereses, ubicacion y comportamiento.
          </p>

          <div className="rounded-lg bg-secondary/50 p-4 font-mono text-sm">
            <p className="mb-2 text-muted-foreground"># Algoritmo de Recomendacion del Feed</p>
            <pre className="whitespace-pre-wrap text-foreground">
{`def generar_feed_personalizado(usuario_id):
    perfil = obtener_perfil(usuario_id)
    
    # 1. Publicaciones de comunidades seguidas (40%)
    feed_seguidos = obtener_posts_seguidos(perfil.siguiendo)
    
    # 2. Contenido por intereses (30%)
    feed_intereses = obtener_posts_por_categoria(
        perfil.intereses  # [indigena, artesanias, cafe]
    )
    
    # 3. Contenido cercano geograficamente (15%)
    feed_cercano = obtener_posts_cercanos(perfil.ubicacion)
    
    # 4. Descubrimiento de nuevas comunidades (15%)
    feed_descubrimiento = recomendar_comunidades_similares(
        perfil.siguiendo,
        perfil.intereses
    )
    
    # Combinar y ordenar por relevancia
    feed = combinar_y_rankear(
        feed_seguidos, feed_intereses, 
        feed_cercano, feed_descubrimiento
    )
    
    return feed[:50]`}
            </pre>
          </div>

          <h4 className="font-semibold">Asistente Virtual (Wetwet)</h4>
          <p>
            El chatbot facilita conexiones entre turistas y comunidades, sugiriendo perfiles afines 
            y ayudando a coordinar visitas de manera culturalmente apropiada.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-border p-4">
              <h5 className="mb-2 font-medium text-primary">Funciones Online</h5>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                <li>Conectar turistas con comunidades</li>
                <li>Enviar mensajes de presentacion</li>
                <li>Verificar disponibilidad</li>
                <li>Coordinar visitas</li>
              </ul>
            </div>
            <div className="rounded-lg border border-border p-4">
              <h5 className="mb-2 font-medium text-accent-foreground">Funciones Offline</h5>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                <li>Info de comunidades descargadas</li>
                <li>Protocolos culturales de visita</li>
                <li>Guardar mensajes para enviar</li>
                <li>FAQs sobre el Cauca</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "actores",
      title: "Integracion de Actores",
      icon: Users,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold">Ecosistema de la Red Social</h4>
          
          <div className="space-y-4">
            <div className="rounded-lg border border-border p-4">
              <h5 className="mb-2 font-medium text-primary">Turistas (Usuarios)</h5>
              <p className="mb-2 text-sm text-muted-foreground">Rol: Seguidores y conectores</p>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                <li>Siguen comunidades y artesanos de su interes</li>
                <li>Envian mensajes directos para coordinar visitas</li>
                <li>Descargan perfiles para acceso offline</li>
                <li>Comparten experiencias y dejan resenas</li>
              </ul>
            </div>

            <div className="rounded-lg border border-border p-4">
              <h5 className="mb-2 font-medium text-accent-foreground">Comunidades Indigenas</h5>
              <p className="mb-2 text-sm text-muted-foreground">Rol: Creadores de contenido comunitario</p>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                <li>Publican sobre su cultura, eventos y tradiciones</li>
                <li>Reciben mensajes de turistas interesados</li>
                <li>Coordinan visitas y experiencias comunitarias</li>
                <li>Ejemplos: Misak (Guambianos), Nasa (Paeces), Yanaconas</li>
              </ul>
            </div>

            <div className="rounded-lg border border-border p-4">
              <h5 className="mb-2 font-medium">Artesanos Locales</h5>
              <p className="mb-2 text-sm text-muted-foreground">Rol: Emprendedores individuales</p>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                <li>Crean perfiles con sus productos y tecnicas</li>
                <li>Publican nuevos trabajos y procesos</li>
                <li>Reciben pedidos y consultas directas</li>
                <li>Ejemplos: Tejedoras, ceramistas, joyeros, cocineros</li>
              </ul>
            </div>

            <div className="rounded-lg border border-border p-4">
              <h5 className="mb-2 font-medium text-chart-3">Entidades Publicas</h5>
              <p className="mb-2 text-sm text-muted-foreground">Rol: Administradores y promotores</p>
              <ul className="list-inside list-disc text-sm text-muted-foreground">
                <li>Verifican y aprueban perfiles de comunidades</li>
                <li>Promueven eventos y festividades</li>
                <li>Acceden a analytics de impacto</li>
                <li>Definen politicas de contenido</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "impacto",
      title: "Evaluacion de Impacto",
      icon: BarChart,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold">KPIs de Medicion</h4>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-2 text-left font-medium">Dimension</th>
                  <th className="py-2 text-left font-medium">Indicador</th>
                  <th className="py-2 text-left font-medium">Meta (Ano 1)</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border">
                  <td className="py-2">Adopcion</td>
                  <td className="py-2">Usuarios activos mensuales</td>
                  <td className="py-2">5,000 turistas</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-2">Integracion</td>
                  <td className="py-2">Comunidades registradas</td>
                  <td className="py-2">50 perfiles activos</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-2">Conexion</td>
                  <td className="py-2">Mensajes turista-comunidad</td>
                  <td className="py-2">10,000 conversaciones</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-2">Offline</td>
                  <td className="py-2">Contenido descargado</td>
                  <td className="py-2">40% sesiones offline</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-2">Impacto</td>
                  <td className="py-2">Visitas coordinadas via app</td>
                  <td className="py-2">2,000 visitas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4 className="font-semibold">Como Resuelve Cada Problema</h4>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg bg-primary/10 p-4">
              <h5 className="mb-2 font-medium text-primary">1. Uso de IA y Digital</h5>
              <p className="text-sm text-muted-foreground">
                IA genera feed personalizado + Chatbot facilita conexiones = Turismo inteligente y moderno
              </p>
            </div>
            <div className="rounded-lg bg-primary/10 p-4">
              <h5 className="mb-2 font-medium text-primary">2. Conectividad Rural</h5>
              <p className="text-sm text-muted-foreground">
                Descarga de perfiles + Modo offline completo = Acceso en zonas sin internet
              </p>
            </div>
            <div className="rounded-lg bg-primary/10 p-4">
              <h5 className="mb-2 font-medium text-primary">3. Gestion de Informacion</h5>
              <p className="text-sm text-muted-foreground">
                Perfiles verificados + Contenido actualizado = Informacion centralizada y confiable
              </p>
            </div>
            <div className="rounded-lg bg-primary/10 p-4">
              <h5 className="mb-2 font-medium text-primary">4. Integracion de Actores</h5>
              <p className="text-sm text-muted-foreground">
                Red social unificada + Conexion directa = Todos los actores en un solo lugar
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
            <h4 className="mb-2 font-semibold text-primary">Impacto Esperado</h4>
            <ul className="list-inside list-disc text-sm text-muted-foreground">
              <li>Aumento de la visibilidad digital y competitividad del Cauca como destino de paz</li>
              <li>Mayor articulacion entre actores publicos, privados y comunitarios</li>
              <li>Impulso a las economias locales mediante la integracion de tecnologia y cultura</li>
              <li>Fortalecimiento de la gobernanza territorial y la identidad del Cauca como territorio inteligente</li>
            </ul>
          </div>
        </div>
      ),
    },
  ]

  return (
    <section id="documentacion" className="py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Informe Tecnico
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
            Documentacion Completa del Proyecto
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Descripcion detallada de la solucion Cauca Conecta, incluyendo arquitectura tecnica, 
            implementacion de IA y evaluacion de impacto.
          </p>
        </div>

        <div className="space-y-4">
          {sections.map((section) => (
            <div
              key={section.id}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <section.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-semibold text-foreground">{section.title}</span>
                </div>
                {expandedSections.includes(section.id) ? (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                )}
              </button>
              {expandedSections.includes(section.id) && (
                <div className="border-t border-border px-6 py-6 text-muted-foreground">
                  {section.content}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
