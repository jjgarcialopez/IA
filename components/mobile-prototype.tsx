"use client"

import { useState } from "react"
import {
  Home,
  Search,
  Download,
  MessageSquare,
  User,
  MapPin,
  Wifi,
  WifiOff,
  Heart,
  MessageCircle,
  Share2,
  ShoppingCart,
  Send,
  Users,
  Store,
  Calendar,
  ChevronRight,
  ArrowLeft,
  Check,
  Image as ImageIcon,
  Video,
  DollarSign,
} from "lucide-react"
import { Button } from "@/components/ui/button"

type Screen = "feed" | "explore" | "offline" | "messages" | "profile" | "community-detail" | "shop"

interface Post {
  id: string
  author: string
  authorType: "comunidad" | "artesano" | "emprendedor"
  location: string
  avatar: string
  content: string
  mediaType?: "image" | "video"
  mediaCount?: number
  price?: number
  likes: number
  comments: number
  time: string
  isLiked: boolean
  isFollowing: boolean
}

const initialPosts: Post[] = [
  {
    id: "1",
    author: "Comunidad Misak - Silvia",
    authorType: "comunidad",
    location: "Silvia, Cauca",
    avatar: "M",
    content: "Este martes es dia de mercado! Vengan a conocer nuestras artesanias tradicionales y compartan con nuestra comunidad. Abierto 6am-5pm.",
    mediaType: "image",
    mediaCount: 3,
    likes: 234,
    comments: 45,
    time: "Hace 2 horas",
    isLiked: false,
    isFollowing: true,
  },
  {
    id: "2",
    author: "Maria Pillimue - Tejedora",
    authorType: "artesano",
    location: "Guambia, Silvia",
    avatar: "MP",
    content: "Nuevos chumbes (fajas tradicionales) disponibles! Cada uno tarda 3 meses tejiendo. Puedo enviar a cualquier parte de Colombia. Encarga el tuyo!",
    mediaType: "image",
    mediaCount: 4,
    price: 85000,
    likes: 189,
    comments: 32,
    time: "Hace 5 horas",
    isLiked: true,
    isFollowing: true,
  },
  {
    id: "3",
    author: "Tierradentro Ancestral",
    authorType: "comunidad",
    location: "San Andres, Inza",
    avatar: "T",
    content: "Tour virtual de los hipogeos NASA. Conoce la historia desde tu casa. Disponible OFFLINE para descargar. Tambien hacemos visitas presenciales!",
    mediaType: "video",
    mediaCount: 2,
    likes: 156,
    comments: 28,
    time: "Hace 8 horas",
    isLiked: false,
    isFollowing: false,
  },
  {
    id: "4",
    author: "Cafe Tierradentro",
    authorType: "emprendedor",
    location: "Inza",
    avatar: "C",
    content: "Cafe de nuestras fincas ahora con envio a domicilio! Cada compra apoya directamente a 15 familias cafetaleras locales.",
    mediaType: "image",
    mediaCount: 2,
    price: 28000,
    likes: 167,
    comments: 22,
    time: "Hace 12 horas",
    isLiked: false,
    isFollowing: false,
  },
]

const communities = [
  {
    id: "1",
    name: "Comunidad Misak",
    type: "Mercado Tradicional",
    location: "Silvia",
    followers: 2340,
    description: "Vendemos artesanias hechas a mano por 200 mujeres Misak",
    isFollowing: true,
    media: 45,
    sales: 234,
  },
  {
    id: "2",
    name: "Tierradentro Ancestral",
    type: "Tours Culturales",
    location: "San Andres, Inza",
    followers: 1890,
    description: "Guias locales NASA para hipogeos y sitios arqueologicos",
    isFollowing: false,
    media: 32,
    sales: 189,
  },
  {
    id: "3",
    name: "Artesanos de Popayan",
    type: "Tienda Online",
    location: "Popayan",
    followers: 1560,
    description: "Productos de barro, textiles y arte tradicional",
    isFollowing: false,
    media: 67,
    sales: 156,
  },
  {
    id: "4",
    name: "Caficultores Inza",
    type: "Cafe Directo",
    location: "Inza",
    followers: 1230,
    description: "Cafe de finca directamente del productor al consumidor",
    isFollowing: false,
    media: 28,
    sales: 94,
  },
]

export function MobilePrototype() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("feed")
  const [isOffline, setIsOffline] = useState(false)
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set(["2"]))
  const [followedCommunities, setFollowedCommunities] = useState<Set<string>>(
    new Set(["1"])
  )
  const [cart, setCart] = useState<Array<{ id: string; price: number }>>([])

  const toggleLike = (postId: string) => {
    const newLiked = new Set(likedPosts)
    if (newLiked.has(postId)) {
      newLiked.delete(postId)
    } else {
      newLiked.add(postId)
    }
    setLikedPosts(newLiked)
  }

  const toggleFollow = (communityId: string) => {
    const newFollowed = new Set(followedCommunities)
    if (newFollowed.has(communityId)) {
      newFollowed.delete(communityId)
    } else {
      newFollowed.add(communityId)
    }
    setFollowedCommunities(newFollowed)
  }

  const addToCart = (postId: string, price: number) => {
    setCart([...cart, { id: postId, price }])
  }

  const renderFeed = () => (
    <div className="space-y-4 pb-20">
      {initialPosts.map((post) => (
        <div key={post.id} className="border-b border-border bg-card">
          <div className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white text-sm font-bold">
                  {post.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {post.author}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {post.location} • {post.time}
                  </p>
                </div>
              </div>
              {!followedCommunities.has(post.id) && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toggleFollow(post.id)}
                  className="h-8 px-3 text-xs"
                >
                  Seguir
                </Button>
              )}
            </div>

            <p className="text-sm text-foreground mb-3">{post.content}</p>

            <div className="mb-3 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 aspect-video flex items-center justify-center border border-border">
              <div className="text-center">
                {post.mediaType === "image" && (
                  <>
                    <ImageIcon className="h-12 w-12 mx-auto text-primary/50 mb-2" />
                    <p className="text-xs text-muted-foreground">
                      {post.mediaCount} imágenes
                    </p>
                  </>
                )}
                {post.mediaType === "video" && (
                  <>
                    <Video className="h-12 w-12 mx-auto text-accent/50 mb-2" />
                    <p className="text-xs text-muted-foreground">
                      {post.mediaCount} videos
                    </p>
                  </>
                )}
              </div>
            </div>

            {post.price && (
              <div className="mb-3 p-3 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Precio directo</p>
                  <p className="font-bold text-accent">
                    ${post.price.toLocaleString()}
                  </p>
                </div>
                <Button
                  size="sm"
                  className="h-8"
                  onClick={() => addToCart(post.id, post.price)}
                >
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  Agregar
                </Button>
              </div>
            )}

            <div className="flex gap-4 text-xs text-muted-foreground">
              <button
                onClick={() => toggleLike(post.id)}
                className="flex items-center gap-1 hover:text-primary transition"
              >
                <Heart
                  className={`h-4 w-4 ${
                    likedPosts.has(post.id)
                      ? "fill-red-500 text-red-500"
                      : ""
                  }`}
                />
                {post.likes}
              </button>
              <button className="flex items-center gap-1 hover:text-primary transition">
                <MessageCircle className="h-4 w-4" />
                {post.comments}
              </button>
              <button className="flex items-center gap-1 hover:text-primary transition">
                <Share2 className="h-4 w-4" />
              </button>
              {isOffline && (
                <button className="flex items-center gap-1 text-accent ml-auto">
                  <Download className="h-4 w-4" />
                  Descargar
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  const renderExplore = () => (
    <div className="space-y-4 pb-20">
      <div className="p-4 space-y-2">
        <h2 className="font-bold text-foreground">Explora por Tipo</h2>
        <div className="grid grid-cols-2 gap-2">
          {[
            "Artesanías",
            "Tours",
            "Café",
            "Alimentos",
            "Hospedaje",
            "Experiencias",
          ].map((type) => (
            <button
              key={type}
              className="p-3 rounded-lg bg-primary/10 text-primary font-medium text-sm hover:bg-primary/20 transition"
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4">
        <h2 className="font-bold text-foreground mb-3">Comunidades Verificadas</h2>
        <div className="space-y-3">
          {communities.map((community) => (
            <div
              key={community.id}
              onClick={() => setCurrentScreen("community-detail")}
              className="p-3 rounded-lg border border-border bg-card hover:border-primary/50 transition cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {community.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {community.type} • {community.location}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={followedCommunities.has(community.id) ? "default" : "outline"}
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFollow(community.id)
                  }}
                  className="h-7 px-2 text-xs"
                >
                  {followedCommunities.has(community.id) ? "Siguiendo" : "Seguir"}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                {community.description}
              </p>
              <div className="flex gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {community.followers}
                </span>
                <span className="flex items-center gap-1">
                  <ImageIcon className="h-3 w-3" />
                  {community.media}
                </span>
                <span className="flex items-center gap-1">
                  <ShoppingCart className="h-3 w-3" />
                  {community.sales} ventas
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderOffline = () => (
    <div className="space-y-4 pb-20 p-4">
      <div className="p-4 rounded-lg bg-accent/10 border border-accent">
        <div className="flex items-center gap-2 mb-2">
          <WifiOff className="h-5 w-5 text-accent" />
          <p className="font-semibold text-foreground">Modo Offline Activo</p>
        </div>
        <p className="text-xs text-muted-foreground">
          Puedes ver contenido descargado sin conexión a internet
        </p>
      </div>

      <div>
        <h3 className="font-semibold text-foreground mb-3">Contenido Descargado</h3>
        <div className="space-y-2">
          {[
            {
              title: "Mercado Misak - Silvia (3 imágenes)",
              size: "12 MB",
            },
            {
              title: "Hipogeos de Tierradentro (2 videos)",
              size: "85 MB",
            },
            {
              title: "Chumbes de Maria Pillimue (4 imágenes)",
              size: "18 MB",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-card border border-border flex items-center justify-between"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.size}</p>
              </div>
              <Check className="h-5 w-5 text-primary" />
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-lg bg-primary/10 border border-primary">
        <p className="text-sm text-foreground font-medium mb-2">
          Tip: Descarga contenido en WiFi para ahorrar datos
        </p>
        <p className="text-xs text-muted-foreground">
          Guarda tours, catálogos de artesanos y experiencias para ver sin internet
        </p>
      </div>
    </div>
  )

  const renderMessages = () => (
    <div className="space-y-2 pb-20">
      {[
        {
          name: "Comunidad Misak",
          lastMessage: "Claro! El domingo tambien abrimos",
          time: "2 min",
          unread: true,
        },
        {
          name: "Maria Pillimue",
          lastMessage: "Puedo hacer un descuento si pides 2 chumbes",
          time: "1 hora",
          unread: false,
        },
        {
          name: "Cafe Tierradentro",
          lastMessage: "Tu pedido llegará el martes",
          time: "3 horas",
          unread: false,
        },
      ].map((msg, idx) => (
        <div
          key={idx}
          className="p-4 border-b border-border hover:bg-muted transition cursor-pointer"
        >
          <div className="flex items-center justify-between mb-2">
            <p
              className={`text-sm font-medium ${
                msg.unread ? "text-foreground font-bold" : "text-muted-foreground"
              }`}
            >
              {msg.name}
            </p>
            <p className="text-xs text-muted-foreground">{msg.time}</p>
          </div>
          <p className="text-xs text-muted-foreground truncate">
            {msg.lastMessage}
          </p>
        </div>
      ))}
    </div>
  )

  const renderShop = () => (
    <div className="space-y-4 pb-20 p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-foreground">Tu Carrito</h2>
        <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-sm font-bold">
          {cart.length}
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="p-8 text-center">
          <ShoppingCart className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
          <p className="text-muted-foreground">Tu carrito está vacío</p>
        </div>
      ) : (
        <>
          {cart.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg border border-border bg-card flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-medium text-foreground">Producto {idx + 1}</p>
                <p className="text-xs text-muted-foreground">${item.price.toLocaleString()}</p>
              </div>
              <button className="text-muted-foreground hover:text-destructive">
                ×
              </button>
            </div>
          ))}
          <div className="border-t border-border pt-4 mt-4">
            <div className="flex justify-between mb-4">
              <p className="font-semibold text-foreground">Total:</p>
              <p className="font-bold text-accent">
                ${cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()}
              </p>
            </div>
            <Button className="w-full" size="lg">
              Comprar ahora
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-2">
              El dinero va directamente a los productores
            </p>
          </div>
        </>
      )}
    </div>
  )

  const renderProfile = () => (
    <div className="space-y-4 pb-20">
      <div className="bg-gradient-to-r from-primary/20 to-accent/20 p-6 pt-4">
        <div className="flex items-start justify-between mb-4">
          <button
            onClick={() => setCurrentScreen("feed")}
            className="p-2 hover:bg-background/50 rounded-lg transition"
          >
            <ArrowLeft className="h-5 w-5 text-foreground" />
          </button>
        </div>
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white text-xl font-bold">
            J
          </div>
          <div className="flex-1">
            <p className="font-bold text-foreground">Juan Mendez</p>
            <p className="text-sm text-muted-foreground">Bogotá, Colombia</p>
            <p className="text-xs text-muted-foreground mt-1">
              Viajero y apasionado por la cultura local
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-3">
        <div className="p-4 rounded-lg bg-card border border-border">
          <p className="text-xs text-muted-foreground mb-1">Compras Realizadas</p>
          <p className="text-2xl font-bold text-foreground">12</p>
          <p className="text-xs text-muted-foreground mt-2">
            Apoyo directo a 34 productores locales
          </p>
        </div>

        <div className="p-4 rounded-lg bg-card border border-border">
          <p className="text-xs text-muted-foreground mb-1">Dinero Invertido</p>
          <p className="text-2xl font-bold text-accent">$850,000</p>
          <p className="text-xs text-muted-foreground mt-2">
            100% va a comunidades del Cauca
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button className="p-3 rounded-lg bg-primary/10 text-primary font-medium text-sm hover:bg-primary/20 transition">
            Mis Descargas
          </button>
          <button className="p-3 rounded-lg bg-primary/10 text-primary font-medium text-sm hover:bg-primary/20 transition">
            Mis Favoritos
          </button>
        </div>
      </div>
    </div>
  )

  const renderCommunityDetail = () => (
    <div className="pb-20">
      <div className="bg-gradient-to-r from-primary/30 to-accent/30 p-6 space-y-4">
        <button
          onClick={() => setCurrentScreen("explore")}
          className="p-2 hover:bg-background/50 rounded-lg transition w-fit"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>

        <div>
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white text-lg font-bold mb-3">
            M
          </div>
          <h2 className="font-bold text-foreground text-lg">Comunidad Misak</h2>
          <p className="text-sm text-muted-foreground">
            Mercado Tradicional • Silvia, Cauca
          </p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-3 gap-2">
          <div className="p-3 rounded-lg bg-card border border-border text-center">
            <p className="text-2xl font-bold text-primary">2,340</p>
            <p className="text-xs text-muted-foreground">Seguidores</p>
          </div>
          <div className="p-3 rounded-lg bg-card border border-border text-center">
            <p className="text-2xl font-bold text-accent">45</p>
            <p className="text-xs text-muted-foreground">Publicaciones</p>
          </div>
          <div className="p-3 rounded-lg bg-card border border-border text-center">
            <p className="text-2xl font-bold text-primary">234</p>
            <p className="text-xs text-muted-foreground">Ventas</p>
          </div>
        </div>

        <Button className="w-full">Seguir Comunidad</Button>

        <div className="p-4 rounded-lg bg-primary/10 border border-primary">
          <p className="text-sm font-semibold text-foreground mb-2">
            Impacto Económico
          </p>
          <p className="text-xs text-muted-foreground">
            200 artesanos Misak se benefician directamente de esta plataforma. Cada compra apoya empleos en la comunidad.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-semibold text-foreground text-sm">Productos y Servicios</p>
          {["Artesanías textiles", "Tours guiados", "Talleres culturales"].map(
            (item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-card border border-border flex items-center gap-2"
              >
                <Store className="h-4 w-4 text-primary" />
                <span className="text-sm text-foreground">{item}</span>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="bg-background text-foreground">
      <div className="mx-auto max-w-md rounded-3xl border-8 border-gray-800 shadow-2xl overflow-hidden bg-card relative">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-7 bg-gray-800 rounded-b-3xl z-50"></div>

        <div className="pt-8">
          <div className="bg-card sticky top-0 z-40 border-b border-border p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isOffline ? (
                <div className="flex items-center gap-1 text-xs bg-accent/20 text-accent px-2 py-1 rounded">
                  <WifiOff className="h-3 w-3" />
                  Offline
                </div>
              ) : (
                <div className="flex items-center gap-1 text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                  <Wifi className="h-3 w-3" />
                  Online
                </div>
              )}
            </div>
            <h1 className="font-bold text-sm">Cauca Conecta</h1>
            <button
              onClick={() => setIsOffline(!isOffline)}
              className="p-1.5 hover:bg-muted rounded transition"
            >
              <Bell className="h-4 w-4" />
            </button>
          </div>

          {currentScreen === "feed" && renderFeed()}
          {currentScreen === "explore" && renderExplore()}
          {currentScreen === "offline" && renderOffline()}
          {currentScreen === "messages" && renderMessages()}
          {currentScreen === "profile" && renderProfile()}
          {currentScreen === "community-detail" && renderCommunityDetail()}
          {currentScreen === "shop" && renderShop()}

          <div className="fixed bottom-0 left-4 right-4 mb-2 flex gap-1 bg-card border-t border-border rounded-2xl p-2">
            {[
              { id: "feed" as Screen, icon: Home, label: "Inicio" },
              { id: "explore" as Screen, icon: Search, label: "Explorar" },
              { id: "offline" as Screen, icon: Download, label: "Offline" },
              { id: "messages" as Screen, icon: MessageSquare, label: "Mensajes" },
              { id: "shop" as Screen, icon: ShoppingCart, label: "Carrito" },
              { id: "profile" as Screen, icon: User, label: "Perfil" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentScreen(item.id)}
                className={`flex-1 flex flex-col items-center gap-0.5 py-2 px-1 rounded-lg transition ${
                  currentScreen === item.id
                    ? "bg-primary/20 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
