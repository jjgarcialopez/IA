"use client"

import { useState } from "react"
import { Smartphone, Monitor } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MobilePrototype } from "./mobile-prototype"
import { WebPrototype } from "./web-prototype"

export function PrototypeSection() {
  const [activeView, setActiveView] = useState<"mobile" | "web">("mobile")

  return (
    <section id="prototipo" className="py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-accent/20 px-4 py-2 text-sm font-medium text-accent-foreground">
            Prototipos Interactivos
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
            Explora los Prototipos
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Interactúa con los prototipos funcionales de la aplicación móvil y la versión web de Cauca Pocket-Hub.
          </p>
        </div>

        {/* Toggle */}
        <div className="mb-8 flex justify-center gap-2">
          <Button
            variant={activeView === "mobile" ? "default" : "outline"}
            onClick={() => setActiveView("mobile")}
            className={`gap-2 ${activeView === "mobile" ? "bg-primary text-primary-foreground" : ""}`}
          >
            <Smartphone className="h-4 w-4" />
            App Móvil
          </Button>
          <Button
            variant={activeView === "web" ? "default" : "outline"}
            onClick={() => setActiveView("web")}
            className={`gap-2 ${activeView === "web" ? "bg-primary text-primary-foreground" : ""}`}
          >
            <Monitor className="h-4 w-4" />
            Versión Web
          </Button>
        </div>

        {/* Prototype Display */}
        <div className="flex justify-center">
          {activeView === "mobile" ? <MobilePrototype /> : <WebPrototype />}
        </div>

        {/* Instructions */}
        <div className="mx-auto mt-8 max-w-2xl rounded-xl bg-card p-6">
          <h4 className="mb-3 font-semibold text-card-foreground">
            {activeView === "mobile" ? "Instrucciones - App Móvil" : "Instrucciones - Versión Web"}
          </h4>
          {activeView === "mobile" ? (
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Inicio:</strong> Ve las recomendaciones personalizadas y módulos populares</li>
              <li>• <strong>Explorar:</strong> Busca y filtra módulos por categoría</li>
              <li>• <strong>Carrito:</strong> Gestiona los módulos que deseas descargar</li>
              <li>• <strong>Chat:</strong> Interactúa con Pachamama, el asistente IA</li>
              <li>• <strong>Perfil:</strong> Configura preferencias y modo offline</li>
            </ul>
          ) : (
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Dashboard:</strong> Panel de control con estadísticas y accesos rápidos</li>
              <li>• <strong>Módulos:</strong> Gestión completa de contenido descargable</li>
              <li>• <strong>Comunidades:</strong> Directorio de artesanos y empresarios</li>
              <li>• <strong>Analytics:</strong> Datos de uso y métricas de impacto</li>
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
