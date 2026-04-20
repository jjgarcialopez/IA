import { Mountain, Mail, MapPin, Phone } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Mountain className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-card-foreground">Cauca Pocket-Hub</span>
                <span className="text-xs text-muted-foreground">Colombia Destinos de Paz</span>
              </div>
            </Link>
            <p className="mb-4 max-w-md text-sm text-muted-foreground">
              Plataforma de inteligencia turística modular y offline para el departamento del Cauca. 
              Conectando turistas con comunidades locales a través de tecnología innovadora.
            </p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Popayán, Cauca - Colombia</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contacto@caucapockethub.co</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+57 (2) 829 97 29</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="mb-4 font-semibold text-card-foreground">Navegación</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#inicio" className="hover:text-primary">Inicio</Link></li>
              <li><Link href="#solucion" className="hover:text-primary">Solución</Link></li>
              <li><Link href="#arquitectura" className="hover:text-primary">Arquitectura</Link></li>
              <li><Link href="#impacto" className="hover:text-primary">Impacto</Link></li>
              <li><Link href="#prompts" className="hover:text-primary">Prompts IA</Link></li>
              <li><Link href="#prototipo" className="hover:text-primary">Prototipos</Link></li>
            </ul>
          </div>

          {/* Academic */}
          <div>
            <h4 className="mb-4 font-semibold text-card-foreground">Información Académica</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><strong>Curso:</strong> Electiva de Profundización II</li>
              <li><strong>Programa:</strong> Ingeniería de Sistemas</li>
              <li><strong>Docente:</strong> Yaditza Suárez de la Cruz</li>
              <li><strong>Corte:</strong> 2</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 Cauca Pocket-Hub. Proyecto académico - Unicomfacauca
          </p>
          <div className="flex items-center gap-4">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-20%20at%2009.01.44-varMaMLOl5MFYxERbuADNvSZWYAubz.jpeg"
              alt="Unicomfacauca Logo"
              className="h-12 rounded object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
