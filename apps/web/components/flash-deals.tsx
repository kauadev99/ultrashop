"use client"

import { useState, useEffect } from "react"
import { Zap, Clock } from "lucide-react"
import { ProductCard } from "@/components/product-card"

const flashDeals = [
  {
    id: "1",
    name: "MacBook Air M3",
    image: "/products/macbook.jpg",
    price: 8999,
    originalPrice: 12999,
    discount: 31,
    rating: 4.9,
    reviews: 2340,
    sold: 1847,
    cashback: 10,
    freeShipping: true,
  },
  {
    id: "2",
    name: "AirPods Pro 2ª Geração",
    image: "/products/airpods.jpg",
    price: 1799,
    originalPrice: 2599,
    discount: 31,
    rating: 4.8,
    reviews: 5621,
    sold: 4102,
    cashback: 8,
    freeShipping: true,
  },
  {
    id: "3",
    name: "Samsung Galaxy S24 Ultra",
    image: "/products/galaxy.jpg",
    price: 5499,
    originalPrice: 7999,
    discount: 31,
    rating: 4.7,
    reviews: 1892,
    sold: 923,
    cashback: 12,
    freeShipping: true,
  },
  {
    id: "4",
    name: "Sony WH-1000XM5",
    image: "/products/headphones.jpg",
    price: 1899,
    originalPrice: 2799,
    discount: 32,
    rating: 4.9,
    reviews: 3456,
    sold: 2341,
    cashback: 7,
    freeShipping: true,
  },
  {
    id: "5",
    name: "Nintendo Switch OLED",
    image: "/products/switch.jpg",
    price: 2199,
    originalPrice: 2999,
    discount: 27,
    rating: 4.8,
    reviews: 4521,
    sold: 3892,
    cashback: 5,
    freeShipping: true,
  },
  {
    id: "6",
    name: "Apple Watch Series 9",
    image: "/products/watch.jpg",
    price: 3299,
    originalPrice: 4499,
    discount: 27,
    rating: 4.9,
    reviews: 2187,
    sold: 1456,
    cashback: 9,
    freeShipping: true,
  },
]

export function FlashDeals() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 32,
    seconds: 47,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return { hours: 5, minutes: 32, seconds: 47 } // Reset
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-6 md:py-10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/20 glow-blue-sm">
              <Zap className="h-5 w-5 md:h-6 md:w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                Ofertas Relâmpago
              </h2>
              <p className="text-sm text-muted-foreground">
                Produtos com até 70% de desconto
              </p>
            </div>
          </div>

          {/* Countdown */}
          <div className="flex items-center gap-2 p-3 rounded-xl bg-card border border-border/50">
            <Clock className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Termina em:</span>
            <div className="flex items-center gap-1 font-mono">
              <span className="px-2 py-1 rounded-lg bg-primary/20 text-primary font-bold">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span className="text-primary">:</span>
              <span className="px-2 py-1 rounded-lg bg-primary/20 text-primary font-bold">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span className="text-primary">:</span>
              <span className="px-2 py-1 rounded-lg bg-primary/20 text-primary font-bold">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {flashDeals.map((product) => (
            <ProductCard key={product.id} product={product} variant="compact" />
          ))}
        </div>
      </div>
    </section>
  )
}
