"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
  Search,
  Bell,
  TrendingUp,
  Heart,
  Eye,
  Star,
  MapPin,
  Plus,
  Filter,
  Download,
  Calendar,
  Store,
  Image,
  Video,
  Upload,
  DollarSign,
  TrendingUpIcon,
  Wallet,
} from "lucide-react"
import { Button } from "@/components/ui/button"

type Tab = "dashboard" | "contenido" | "mensajes" | "analytics" | "monetizacion"

const communities = [
  {
    id: "1",
    name: "Comunidad Misak",
    location: "Silvia",
    type: "Indigena",
    followers: 2340,
    posts: 45,
    rating: 4.9,
    status: "active",
    earnings: 12450000,
    mediaFiles: 156,
  },
  {
    id: "2",
    name: "Asociacion Nasa",
    location: "Tierradentro",
    type: "Indigena",
    followers: 1890,
    posts: 32,
    rating: 4.8,
    status: "active",
    earnings: 8920000,
    mediaFiles: 98,
  },
  {
    id: "3",
    name: "Artesanas de Popayan",
    location: "Popayan",
    type: "Artesanos",
    followers: 1560,
    posts: 67,
    rating: 4.7,
    status: "active",
    earnings: 6780000,
    mediaFiles: 234,
  },
]

export function WebPrototype() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard")
  const [selectedCommunity, setSelectedCommunity] = useState(communities[0])

  const navItems = [
    { id: "dashboard" as Tab, label: "Dashboard", icon: LayoutDashboard },
    { id: "contenido" as Tab, label: "Contenido", icon: Image },
    { id: "mensajes" as Tab, label: "Mensajes", icon: MessageSquare },
    { id: "monetizacion" as Tab, label: "Ganancias", icon: DollarSign },
    { id: "analytics" as Tab, label: "Analytics", icon: BarChart3 },
  ]

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        {[
          {
            label: "Comunidades Activas",
            value: "52",
            change: "+5",
            icon: Users,
            color: "bg-blue-500",
          },
          {
            label: "Ventas Realizadas",
            value: "1,240",
            change: "+18%",
            icon: ShoppingCart,
            color: "bg-green-500",
          },
          {
            label: "Ingresos Generados",
            value: "$28.15M",
            change: "+22%",
            icon: DollarSign,
            color: "bg-emerald-500",
          },
          {
            label: "Archivos Multimedia",
            value: "2,456",
            change: "+145",
            icon: Image,
            color: "bg-purple-500",
          },
        ].map((stat, index) => (
          <div key={index} className="rounded-xl bg-card p-4 border border-border">
            <div className="flex items-center justify-between">
              <div className={`p-2 rounded-lg ${stat.color} text-white`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <span className="flex items-center gap-1 text-xs text-primary">
                <TrendingUp className="h-3 w-3" />
                {stat.change}
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-card p-6 border border-border">
          <h3 className="mb-4 font-semibold text-foreground">
            Comunidades con mas Ingresos
          </h3>
          <div className="space-y-3">
            {communities.map((community) => (
              <div
                key={community.id}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-sm font-bold text-primary">
                    {community.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-foreground">
                      {community.name}
                    </span>
                    <span className="text-primary font-bold">
                      ${(community.earnings / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{
                        width: `${
                          (community.earnings / 12450000) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-card p-6 border border-border">
          <h3 className="mb-4 font-semibold text-foreground">
            Contenido por Tipo
          </h3>
          <div className="space-y-3">
            {[
              { type: "Imágenes de productos", count: 1240, icon: Image },
              {
                type: "Videos de experiencias",
                count: 456,
                icon: Video,
              },
              {
                type: "Tours descargables",
                count: 89,
                icon: Download,
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                <div className="flex items-center gap-3">
                  <item.icon className="h-5 w-5 text-primary" />
                  <span className="text-sm text-foreground">{item.type}</span>
                </div>
                <span className="font-bold text-foreground">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const renderContenido = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Gestor de Contenido</h2>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Subir Contenido
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Sube Imágenes",
            description: "Fotos de tus productos, tienda y comunidad",
            icon: Image,
            count: 1240,
            color: "text-blue-500",
          },
          {
            title: "Sube Videos",
            description: "Tours virtuales, talleres, experiencias",
            icon: Video,
            count: 456,
            color: "text-purple-500",
          },
          {
            title: "Crea Contenido Offline",
            description: "Tours descargables sin conexión",
            icon: Download,
            count: 89,
            color: "text-green-500",
          },
        ].map((option, idx) => (
          <div
            key={idx}
            className="p-6 rounded-xl border-2 border-dashed border-border hover:border-primary transition cursor-pointer bg-card"
          >
            <option.icon className={`h-8 w-8 ${option.color} mb-3`} />
            <h3 className="font-semibold text-foreground mb-1">{option.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {option.description}
            </p>
            <p className="text-xs text-primary font-semibold">
              {option.count} archivos
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-card p-6 border border-border">
        <h3 className="mb-4 font-semibold text-foreground">Tus Ultimos Archivos</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium">
                  Archivo
                </th>
                <th className="text-left py-2 text-muted-foreground font-medium">
                  Tipo
                </th>
                <th className="text-left py-2 text-muted-foreground font-medium">
                  Descargas
                </th>
                <th className="text-left py-2 text-muted-foreground font-medium">
                  Ingresos
                </th>
                <th className="text-left py-2 text-muted-foreground font-medium">
                  Fecha
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  name: "Mercado Silvia - Fotos",
                  type: "Imágenes",
                  downloads: 342,
                  earnings: 12840,
                  date: "Hace 2 días",
                },
                {
                  name: "Tour Hipogeos Tierradentro",
                  type: "Video",
                  downloads: 189,
                  earnings: 28350,
                  date: "Hace 5 días",
                },
                {
                  name: "Taller de Tejido Misak",
                  type: "Video",
                  downloads: 267,
                  earnings: 20010,
                  date: "Hace 1 semana",
                },
              ].map((file, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted transition">
                  <td className="py-3 text-foreground">{file.name}</td>
                  <td className="py-3 text-muted-foreground">{file.type}</td>
                  <td className="py-3">
                    <span className="text-primary font-medium">{file.downloads}</span>
                  </td>
                  <td className="py-3 font-semibold text-green-600">
                    ${file.earnings.toLocaleString()}
                  </td>
                  <td className="py-3 text-muted-foreground">{file.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderMensajes = () => (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Mensajes Nuevos", value: "23", color: "text-blue-500" },
          {
            label: "Consultas sobre Productos",
            value: "12",
            color: "text-purple-500",
          },
          {
            label: "Solicitudes de Tours",
            value: "8",
            color: "text-green-500",
          },
          {
            label: "Tiempo de Respuesta Promedio",
            value: "2.3h",
            color: "text-orange-500",
          },
        ].map((stat, idx) => (
          <div key={idx} className="rounded-xl bg-card p-4 border border-border">
            <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-card p-6 border border-border">
        <h3 className="mb-4 font-semibold text-foreground">Mensajes Recientes</h3>
        <div className="space-y-3">
          {[
            {
              from: "Carlos Martinez",
              message:
                "Hola, me gustaria visitar el mercado del martes",
              time: "Hace 10 min",
              status: "nuevo",
            },
            {
              from: "Ana Lopez",
              message: "Quisiera comprar un chumbe tradicional",
              time: "Hace 25 min",
              status: "respondido",
            },
            {
              from: "Pedro Ramirez",
              message: "Ofrecen tours por la finca?",
              time: "Hace 1 hora",
              status: "nuevo",
            },
          ].map((msg, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg border border-border hover:bg-muted transition flex items-start justify-between"
            >
              <div className="flex-1">
                <p className="font-medium text-foreground">{msg.from}</p>
                <p className="text-sm text-muted-foreground mt-1">{msg.message}</p>
              </div>
              <div className="text-right ml-4">
                <p className="text-xs text-muted-foreground">{msg.time}</p>
                {msg.status === "nuevo" && (
                  <div className="mt-2 px-2 py-1 rounded text-xs bg-accent/20 text-accent font-semibold">
                    Nuevo
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderMonetizacion = () => (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            label: "Ingresos Este Mes",
            value: "$4,285,000",
            change: "+24%",
            icon: DollarSign,
          },
          {
            label: "Personas Beneficiadas",
            value: "127",
            change: "+8",
            icon: Users,
          },
          {
            label: "Ventas Totales",
            value: "342",
            change: "+42",
            icon: ShoppingCart,
          },
        ].map((stat, idx) => (
          <div key={idx} className="rounded-xl bg-card p-6 border border-border">
            <div className="flex items-center justify-between mb-2">
              <stat.icon className="h-5 w-5 text-primary" />
              <span className="text-xs text-primary font-semibold">{stat.change}</span>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">
              {stat.value}
            </p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-card p-6 border border-border">
          <h3 className="mb-4 font-semibold text-foreground flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            Modelo de Ingresos
          </h3>
          <div className="space-y-3">
            {[
              {
                source: "Venta de Productos",
                percentage: 45,
                amount: "$1,928,250",
              },
              {
                source: "Tours y Experiencias",
                percentage: 35,
                amount: "$1,499,750",
              },
              {
                source: "Contenido Descargable",
                percentage: 15,
                amount: "$642,750",
              },
              {
                source: "Comisiones Reducidas",
                percentage: 5,
                amount: "$214,250",
              },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">
                    {item.source}
                  </span>
                  <span className="text-sm text-primary font-bold">
                    {item.amount}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-2 bg-primary transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 p-6 border border-primary">
          <h3 className="mb-4 font-semibold text-foreground">
            Beneficios para Productores
          </h3>
          <ul className="space-y-3 text-sm">
            {[
              "0% de comisión los primeros 3 meses",
              "Acceso a 10,000+ turistas potenciales",
              "Herramientas gratis para vender online",
              "Soporte en español 24/7",
              "Pagos directos a tu cuenta bancaria",
              "Sin contrato de exclusividad",
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-xl bg-card p-6 border border-border">
        <h3 className="mb-4 font-semibold text-foreground">Historial de Pagos</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium">
                  Fecha
                </th>
                <th className="text-left py-2 text-muted-foreground font-medium">
                  Descripción
                </th>
                <th className="text-left py-2 text-muted-foreground font-medium">
                  Monto
                </th>
                <th className="text-left py-2 text-muted-foreground font-medium">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  date: "2024-04-15",
                  description: "Pago de ventas abril",
                  amount: "$4,285,000",
                  status: "Completado",
                },
                {
                  date: "2024-03-15",
                  description: "Pago de ventas marzo",
                  amount: "$3,456,000",
                  status: "Completado",
                },
                {
                  date: "2024-02-15",
                  description: "Pago de ventas febrero",
                  amount: "$2,892,000",
                  status: "Completado",
                },
              ].map((payment, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted transition">
                  <td className="py-3 text-muted-foreground">{payment.date}</td>
                  <td className="py-3 text-foreground">{payment.description}</td>
                  <td className="py-3 font-bold text-green-600">
                    {payment.amount}
                  </td>
                  <td className="py-3">
                    <span className="px-2 py-1 rounded-full bg-green-500/20 text-green-700 text-xs font-semibold">
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Visitas al Perfil",
            value: "2,340",
            change: "+18%",
            icon: Eye,
          },
          {
            label: "Interacciones",
            value: "456",
            change: "+12%",
            icon: Heart,
          },
          {
            label: "Tasa de Conversion",
            value: "3.2%",
            change: "+0.5%",
            icon: TrendingUpIcon,
          },
          {
            label: "Alcance Organico",
            value: "12.5K",
            change: "+25%",
            icon: Users,
          },
        ].map((metric, idx) => (
          <div key={idx} className="rounded-xl bg-card p-4 border border-border">
            <div className="flex items-center justify-between mb-2">
              <metric.icon className="h-5 w-5 text-primary" />
              <span className="text-xs text-primary font-semibold">
                {metric.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{metric.value}</p>
            <p className="text-sm text-muted-foreground">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-card p-6 border border-border">
          <h3 className="mb-4 font-semibold text-foreground">
            Engagement por Tipo de Contenido
          </h3>
          <div className="space-y-3">
            {[
              { type: "Imágenes de productos", engagement: 78 },
              { type: "Videos de experiencias", engagement: 92 },
              { type: "Testimonios de clientes", engagement: 65 },
              { type: "Tours descargables", engagement: 88 },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-foreground">{item.type}</span>
                  <span className="font-bold text-primary">{item.engagement}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${item.engagement}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-card p-6 border border-border">
          <h3 className="mb-4 font-semibold text-foreground">
            Ubicacion de Visitantes
          </h3>
          <div className="space-y-2">
            {[
              { location: "Bogotá", percentage: 28, count: 856 },
              { location: "Medellín", percentage: 18, count: 547 },
              { location: "Cali", percentage: 15, count: 456 },
              { location: "Cauca (Local)", percentage: 22, count: 670 },
              { location: "Otros", percentage: 17, count: 515 },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-muted transition"
              >
                <span className="text-sm text-foreground">{item.location}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-2 rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-primary"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-foreground w-12 text-right">
                    {item.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="bg-background min-h-screen text-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 p-6">
          <div className="lg:col-span-1">
            <div className="sticky top-6 bg-card rounded-2xl border border-border p-4 space-y-4">
              <div className="p-4 rounded-xl bg-primary/10 border border-primary">
                <p className="text-sm font-semibold text-foreground mb-2">
                  Panel de Administración
                </p>
                <p className="text-xs text-muted-foreground">
                  Gestor de contenido multimedia para comunidades del Cauca
                </p>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition text-sm font-medium ${
                      activeTab === item.id
                        ? "bg-primary/20 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground mb-3">Comunidad Activa</p>
                <select
                  value={selectedCommunity.id}
                  onChange={(e) =>
                    setSelectedCommunity(
                      communities.find((c) => c.id === e.target.value) ||
                        communities[0]
                    )
                  }
                  className="w-full p-2 rounded-lg bg-muted text-foreground text-sm border border-border"
                >
                  {communities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-card rounded-2xl border border-border p-6">
              {activeTab === "dashboard" && renderDashboard()}
              {activeTab === "contenido" && renderContenido()}
              {activeTab === "mensajes" && renderMensajes()}
              {activeTab === "monetizacion" && renderMonetizacion()}
              {activeTab === "analytics" && renderAnalytics()}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Check({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  )
}

function ShoppingCart({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
  )
}
