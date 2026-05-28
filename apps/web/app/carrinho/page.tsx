"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Trash2,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  Tag,
  ChevronRight,
  Heart,
  ArrowLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const initialCartItems = [
  {
    id: "1",
    name: "Apple MacBook Air M3 15\" 256GB SSD 8GB RAM - Space Gray",
    price: 8999,
    originalPrice: 12999,
    quantity: 1,
    image: "/products/macbook.jpg",
    seller: "TechStore Brasil",
    freeShipping: true,
  },
  {
    id: "2",
    name: "AirPods Pro 2ª Geração com Estojo MagSafe",
    price: 1799,
    originalPrice: 2599,
    quantity: 2,
    image: "/products/airpods.jpg",
    seller: "TechStore Brasil",
    freeShipping: true,
  },
  {
    id: "3",
    name: "Capa Protetora MacBook Air 15\" - Transparente",
    price: 129,
    originalPrice: 199,
    quantity: 1,
    image: "/products/case.jpg",
    seller: "Acessórios Premium",
    freeShipping: false,
  },
]

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [couponCode, setCouponCode] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const originalTotal = cartItems.reduce(
    (sum, item) => sum + item.originalPrice * item.quantity,
    0
  )
  const savings = originalTotal - subtotal
  const shipping = subtotal >= 199 ? 0 : 29.9
  const couponDiscount = appliedCoupon ? subtotal * 0.1 : 0
  const cashback = (subtotal - couponDiscount) * 0.08
  const total = subtotal + shipping - couponDiscount

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === "ULTRA10") {
      setAppliedCoupon("ULTRA10")
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-6 md:py-10">
        <div className="container mx-auto px-4">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Continuar comprando
          </Link>

          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Carrinho de Compras
            <span className="text-muted-foreground font-normal text-lg ml-2">
              ({cartItems.length} {cartItems.length === 1 ? "item" : "itens"})
            </span>
          </h1>

          {cartItems.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
                <Tag className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Seu carrinho está vazio
              </h2>
              <p className="text-muted-foreground mb-6">
                Adicione produtos para continuar comprando
              </p>
              <Link href="/">
                <Button className="bg-primary hover:bg-primary/90">
                  Explorar produtos
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 md:p-6 rounded-xl bg-card border border-border/50"
                  >
                    <div className="flex gap-4">
                      {/* Image */}
                      <div className="shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-lg bg-secondary flex items-center justify-center">
                        <span className="text-2xl font-bold text-muted-foreground/30">
                          {item.name.charAt(0)}
                        </span>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Link
                              href={`/produto/${item.id}`}
                              className="font-medium text-foreground hover:text-primary line-clamp-2 text-sm md:text-base"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-muted-foreground mt-1">
                              Vendido por {item.seller}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="shrink-0 text-muted-foreground hover:text-destructive"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Remover</span>
                          </Button>
                        </div>

                        {item.freeShipping && (
                          <div className="flex items-center gap-1.5 mt-2">
                            <Truck className="h-3.5 w-3.5 text-emerald-400" />
                            <span className="text-xs text-emerald-400 font-medium">
                              Frete grátis
                            </span>
                          </div>
                        )}

                        <div className="flex items-end justify-between mt-4">
                          {/* Quantity */}
                          <div className="flex items-center rounded-lg border border-border/50 bg-secondary">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.id, 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            {item.originalPrice > item.price && (
                              <p className="text-xs text-muted-foreground line-through">
                                {formatPrice(item.originalPrice * item.quantity)}
                              </p>
                            )}
                            <p className="text-lg font-bold text-foreground">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Move to wishlist */}
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                        <Heart className="h-4 w-4" />
                        Mover para favoritos
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-4">
                  {/* Coupon */}
                  <div className="p-4 rounded-xl bg-card border border-border/50">
                    <h3 className="font-semibold text-foreground mb-3">
                      Cupom de desconto
                    </h3>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Digite o código"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="bg-secondary border-border/50"
                        disabled={!!appliedCoupon}
                      />
                      <Button
                        variant="outline"
                        onClick={applyCoupon}
                        disabled={!!appliedCoupon || !couponCode}
                      >
                        Aplicar
                      </Button>
                    </div>
                    {appliedCoupon && (
                      <div className="mt-3 p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between">
                        <span className="text-sm text-emerald-400 font-medium">
                          Cupom {appliedCoupon} aplicado!
                        </span>
                        <button
                          onClick={() => setAppliedCoupon(null)}
                          className="text-xs text-muted-foreground hover:text-foreground"
                        >
                          Remover
                        </button>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">
                      Dica: Use ULTRA10 para 10% de desconto
                    </p>
                  </div>

                  {/* Summary */}
                  <div className="p-4 rounded-xl bg-card border border-border/50">
                    <h3 className="font-semibold text-foreground mb-4">
                      Resumo do pedido
                    </h3>

                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="text-foreground">{formatPrice(subtotal)}</span>
                      </div>

                      {savings > 0 && (
                        <div className="flex justify-between text-emerald-400">
                          <span>Economia</span>
                          <span>-{formatPrice(savings)}</span>
                        </div>
                      )}

                      {appliedCoupon && (
                        <div className="flex justify-between text-emerald-400">
                          <span>Cupom ({appliedCoupon})</span>
                          <span>-{formatPrice(couponDiscount)}</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Frete</span>
                        <span className={shipping === 0 ? "text-emerald-400" : "text-foreground"}>
                          {shipping === 0 ? "Grátis" : formatPrice(shipping)}
                        </span>
                      </div>

                      <div className="pt-3 border-t border-border/50">
                        <div className="flex justify-between text-lg font-bold">
                          <span className="text-foreground">Total</span>
                          <span className="text-foreground">{formatPrice(total)}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          em até 12x de {formatPrice(total / 12)} sem juros
                        </p>
                      </div>

                      <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                        <p className="text-sm text-primary font-medium">
                          Você receberá {formatPrice(cashback)} de cashback
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <Link href="/checkout">
                    <Button
                      size="lg"
                      className="w-full h-12 bg-primary hover:bg-primary/90 glow-blue-sm gap-2"
                    >
                      Finalizar compra
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>

                  {/* Security */}
                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    Compra 100% segura
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
