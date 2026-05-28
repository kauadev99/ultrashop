"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Star,
  Heart,
  Share2,
  Truck,
  Shield,
  RefreshCw,
  Minus,
  Plus,
  ShoppingCart,
  Zap,
  ChevronRight,
  Check,
  BadgePercent,
  MapPin,
  Store,
  ThumbsUp,
  MessageCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const product = {
  id: "1",
  name: "Apple MacBook Air M3 15\" 256GB SSD 8GB RAM - Space Gray",
  price: 8999,
  originalPrice: 12999,
  discount: 31,
  rating: 4.9,
  reviews: 2340,
  sold: 1847,
  cashback: 10,
  images: [1, 2, 3, 4, 5],
  seller: {
    name: "TechStore Brasil",
    rating: 4.8,
    sales: 50000,
    positive: 98,
  },
  specifications: [
    { label: "Processador", value: "Apple M3 8-core" },
    { label: "Memória RAM", value: "8GB" },
    { label: "Armazenamento", value: "256GB SSD" },
    { label: "Tela", value: "15.3\" Liquid Retina" },
    { label: "Bateria", value: "Até 18 horas" },
    { label: "Sistema", value: "macOS Sonoma" },
  ],
  colors: ["Space Gray", "Prata", "Meia-noite", "Estelar"],
}

const reviews = [
  {
    id: 1,
    user: "João M.",
    rating: 5,
    date: "15/03/2024",
    comment: "Produto excepcional! Entrega super rápida e embalagem perfeita. Recomendo muito!",
    helpful: 124,
  },
  {
    id: 2,
    user: "Maria S.",
    rating: 5,
    date: "12/03/2024",
    comment: "Melhor compra que já fiz. Performance incrível e bateria que dura o dia todo.",
    helpful: 89,
  },
  {
    id: 3,
    user: "Carlos R.",
    rating: 4,
    date: "10/03/2024",
    comment: "Muito bom, apenas achei o preço um pouco alto, mas a qualidade compensa.",
    helpful: 56,
  },
]

export default function ProductPage() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/categoria/eletronicos" className="hover:text-primary">Eletrônicos</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/categoria/notebooks" className="hover:text-primary">Notebooks</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>

        {/* Product Section */}
        <div className="container mx-auto px-4 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Images */}
            <div className="lg:col-span-5">
              <div className="sticky top-24">
                {/* Main Image */}
                <div className="aspect-square rounded-2xl bg-card border border-border/50 overflow-hidden mb-4 flex items-center justify-center">
                  <div className="w-4/5 h-4/5 rounded-xl bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                    <span className="text-8xl font-bold text-muted-foreground/20">
                      {selectedImage + 1}
                    </span>
                  </div>
                </div>

                {/* Thumbnails */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl border-2 transition-all flex items-center justify-center ${
                        selectedImage === index
                          ? "border-primary bg-primary/10"
                          : "border-border/50 bg-card hover:border-primary/50"
                      }`}
                    >
                      <span className="text-lg font-semibold text-muted-foreground">
                        {index + 1}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="lg:col-span-4">
              {/* Badges */}
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-bold">
                  -{product.discount}%
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-1">
                  <BadgePercent className="h-3.5 w-3.5" />
                  {product.cashback}% cashback
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 text-xs font-medium">
                  Mais vendido
                </span>
              </div>

              {/* Title */}
              <h1 className="text-xl md:text-2xl font-bold text-foreground mb-3 text-pretty">
                {product.name}
              </h1>

              {/* Rating & Sold */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium text-foreground">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">
                    ({product.reviews.toLocaleString("pt-BR")} avaliações)
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.sold.toLocaleString("pt-BR")} vendidos
                </span>
              </div>

              {/* Price */}
              <div className="p-4 rounded-xl bg-card border border-border/50 mb-4">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="text-xs text-emerald-400 font-medium">
                    Economia de {formatPrice(product.originalPrice - product.price)}
                  </span>
                </div>
                <p className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                  {formatPrice(product.price)}
                </p>
                <p className="text-sm text-muted-foreground">
                  em até <span className="text-foreground font-medium">12x de {formatPrice(product.price / 12)}</span> sem juros
                </p>
                <p className="text-sm text-primary font-medium mt-2">
                  ou {formatPrice(product.price * 0.95)} à vista no Pix (5% off)
                </p>
              </div>

              {/* Color Selection */}
              <div className="mb-4">
                <p className="text-sm font-medium text-foreground mb-2">
                  Cor: <span className="text-muted-foreground">{product.colors[selectedColor]}</span>
                </p>
                <div className="flex gap-2">
                  {product.colors.map((color, index) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(index)}
                      className={`px-4 py-2 rounded-lg text-sm transition-all ${
                        selectedColor === index
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-4">
                <p className="text-sm font-medium text-foreground mb-2">Quantidade:</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-lg border border-border/50 bg-secondary">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    23 unidades disponíveis
                  </span>
                </div>
              </div>

              {/* Specifications */}
              <div className="p-4 rounded-xl bg-card border border-border/50">
                <h3 className="font-semibold text-foreground mb-3">Especificações principais</h3>
                <div className="grid grid-cols-2 gap-3">
                  {product.specifications.map((spec) => (
                    <div key={spec.label}>
                      <p className="text-xs text-muted-foreground">{spec.label}</p>
                      <p className="text-sm font-medium text-foreground">{spec.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Purchase Box */}
            <div className="lg:col-span-3">
              <div className="sticky top-24 space-y-4">
                {/* Delivery */}
                <div className="p-4 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Enviar para</span>
                    <span className="text-sm font-medium text-foreground">São Paulo, SP</span>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <Truck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-emerald-400">Frete Grátis</p>
                      <p className="text-xs text-muted-foreground">
                        Chegará entre 3 e 5 dias úteis
                      </p>
                    </div>
                  </div>
                </div>

                {/* Seller */}
                <div className="p-4 rounded-xl bg-card border border-border/50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Store className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{product.seller.name}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="text-emerald-400 font-medium">{product.seller.positive}% positivo</span>
                        <span>·</span>
                        <span>{product.seller.sales.toLocaleString("pt-BR")}+ vendas</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Ver loja
                  </Button>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <Button
                    size="lg"
                    className="w-full h-12 gap-2 bg-primary hover:bg-primary/90 glow-blue-sm"
                  >
                    <Zap className="h-5 w-5" />
                    Comprar agora
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full h-12 gap-2 border-primary text-primary hover:bg-primary/10"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Adicionar ao carrinho
                  </Button>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="lg"
                      className="flex-1 h-12 gap-2"
                      onClick={() => setIsFavorite(!isFavorite)}
                    >
                      <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                      {isFavorite ? "Favoritado" : "Favoritar"}
                    </Button>
                    <Button variant="outline" size="icon" className="h-12 w-12">
                      <Share2 className="h-5 w-5" />
                      <span className="sr-only">Compartilhar</span>
                    </Button>
                  </div>
                </div>

                {/* Guarantees */}
                <div className="p-4 rounded-xl bg-card border border-border/50 space-y-3">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Compra Garantida</p>
                      <p className="text-xs text-muted-foreground">Seu dinheiro de volta se houver problema</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <RefreshCw className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Devolução grátis</p>
                      <p className="text-xs text-muted-foreground">30 dias para devolver</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="border-t border-border/50 py-10">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                Avaliações dos compradores
              </h2>
              <Button variant="outline" size="sm">
                Ver todas
              </Button>
            </div>

            {/* Rating Summary */}
            <div className="flex flex-col md:flex-row gap-6 mb-8">
              <div className="flex items-center gap-4 p-6 rounded-xl bg-card border border-border/50">
                <div className="text-center">
                  <p className="text-5xl font-bold text-foreground">{product.rating}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= Math.round(product.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {product.reviews.toLocaleString("pt-BR")} avaliações
                  </p>
                </div>
              </div>

              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Qualidade", value: 4.9 },
                  { label: "Custo-benefício", value: 4.7 },
                  { label: "Atendimento", value: 4.8 },
                  { label: "Entrega", value: 4.9 },
                ].map((item) => (
                  <div key={item.label} className="p-4 rounded-xl bg-card border border-border/50 text-center">
                    <p className="text-2xl font-bold text-foreground">{item.value}</p>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Review Cards */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="p-4 md:p-6 rounded-xl bg-card border border-border/50">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="font-semibold text-primary">{review.user.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{review.user}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-3 w-3 ${
                                  star <= review.rating
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Compra verificada
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{review.comment}</p>
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
                      <ThumbsUp className="h-3.5 w-3.5" />
                      Útil ({review.helpful})
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
                      <MessageCircle className="h-3.5 w-3.5" />
                      Responder
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
