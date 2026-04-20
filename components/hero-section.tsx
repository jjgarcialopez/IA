"use client"

import { Button } from "@/components/ui/button"
import { Users, MapPin, Wifi, WifiOff, Heart, Download, ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 lg:py-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%2322c55e%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50"></div>
      
      <div className="container relative mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <MapPin className="h-4 w-4" />
              Colombia Destinos de Paz
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              <span className="text-primary">Cauca Conecta</span>
              <br />
              <span className="text-muted-foreground">Red Social de Turismo Comunitario</span>
            </h1>
            
            <p className="max-w-xl text-lg text-muted-foreground text-pretty">
              La primera red social que conecta turistas con comunidades locales, artesanos y experiencias autenticas del Cauca. 
              <strong className="text-foreground"> Funciona incluso sin internet</strong> para que descubras cada rincon de nuestra tierra.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2">
                <Download className="h-5 w-5" />
                Descargar App
              </Button>
              <Button size="lg" variant="outline" className="gap-2" asChild>
                <a href="#prototipo">
                  Ver Prototipo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
                  <WifiOff className="h-4 w-4 text-emerald-600" />
                </div>
                <span>Modo Offline</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                  <Users className="h-4 w-4 text-blue-600" />
                </div>
                <span>+50 Comunidades</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-100">
                  <Heart className="h-4 w-4 text-rose-600" />
                </div>
                <span>Turismo Responsable</span>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <div className="relative mx-auto w-[280px] rounded-[3rem] border-8 border-foreground/90 bg-foreground/90 p-2 shadow-2xl">
                <div className="absolute left-1/2 top-0 h-6 w-24 -translate-x-1/2 rounded-b-xl bg-foreground/90"></div>
                <div className="h-[500px] overflow-hidden rounded-[2rem] bg-background">
                  <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between bg-primary px-4 py-2 text-primary-foreground">
                      <span className="text-xs font-medium">Cauca Conecta</span>
                      <div className="flex items-center gap-1">
                        <Wifi className="h-3 w-3" />
                        <span className="text-xs">100%</span>
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-3 overflow-hidden p-3">
                      <div className="rounded-xl border border-border bg-card p-3 shadow-sm">
                        <div className="mb-2 flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/20"></div>
                          <div>
                            <p className="text-xs font-semibold text-foreground">Comunidad Silvia</p>
                            <p className="text-[10px] text-muted-foreground">Hace 2 horas</p>
                          </div>
                        </div>
                        <div className="mb-2 h-24 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20"></div>
                        <p className="text-xs text-muted-foreground">Visita nuestro mercado de artesanias Guambiano este fin de semana</p>
                      </div>
                      
                      <div className="rounded-xl border border-border bg-card p-3 shadow-sm">
                        <div className="mb-2 flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-accent/30"></div>
                          <div>
                            <p className="text-xs font-semibold text-foreground">Maria - Artesana</p>
                            <p className="text-[10px] text-muted-foreground">Hace 5 horas</p>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground">Nuevos tejidos disponibles, tecnica ancestral Misak</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-around border-t border-border bg-card py-2">
                      <div className="flex flex-col items-center">
                        <div className="h-5 w-5 rounded bg-primary/20"></div>
                        <span className="text-[8px] text-muted-foreground">Inicio</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="h-5 w-5 rounded bg-muted"></div>
                        <span className="text-[8px] text-muted-foreground">Explorar</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="h-5 w-5 rounded bg-muted"></div>
                        <span className="text-[8px] text-muted-foreground">Offline</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="h-5 w-5 rounded bg-muted"></div>
                        <span className="text-[8px] text-muted-foreground">Perfil</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-8 top-20 rounded-xl border border-border bg-card p-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
                    <WifiOff className="h-4 w-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">Modo Offline</p>
                    <p className="text-[10px] text-muted-foreground">Sin conexion</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-32 rounded-xl border border-border bg-card p-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                    <Users className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">+500 conexiones</p>
                    <p className="text-[10px] text-muted-foreground">Esta semana</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
