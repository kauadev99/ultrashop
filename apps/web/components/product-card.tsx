"use client"

import Link from "next/link"
import { Star, Heart, Truck, BadgePercent } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Product {
  id: string
  name: string
  image: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviews: number
  sold?: number
  cashback?: number
  freeShipping?: boolean
}

interface ProductCardProps {
  product: Product
  variant?: "default" | "compact"
}

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const isCompact = variant === "compact"

  return (
    <Link href={`/produto/${product.id}`}>
      <article
        className={cn(
          "group relative flex flex-col h-full rounded-xl md:rounded-2xl bg-card border border-border/50 hover:border-primary/50 overflow-hidden card-hover",
          isCompact && "rounded-xl"
        )}
      >
        {/* Badges */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
          {product.discount && product.discount > 0 && (
            <span className="px-2 py-0.5 rounded-md bg-primary text-primary-foreground text-xs font-bold">
              -{product.discount}%
            </span>
          )}
          {product.cashback && product.cashback > 0 && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-1">
              <BadgePercent className="h-3 w-3" />
              {product.cashback}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 z-10 h-8 w-8 rounded-full bg-background/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.preventDefault()
            // Add to wishlist logic
          }}
        >
          <Heart className="h-4 w-4" />
          <span className="sr-only">Adicionar aos favoritos</span>
        </Button>

        {/* Image */}
        <div
          className={cn(
            "relative aspect-square bg-secondary/50 flex items-center justify-center overflow-hidden",
            isCompact ? "p-4" : "p-6"
          )}
        >
          {/* Placeholder for product image */}
          <div className="w-full h-full rounded-lg bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
            <span className="text-4xl md:text-5xl text-muted-foreground/30 font-bold">
              {product.name.charAt(0)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className={cn("flex flex-col flex-1 p-3", isCompact ? "p-2.5" : "p-3 md:p-4")}>
          {/* Name */}
          <h3
            className={cn(
              "font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors",
              isCompact ? "text-xs md:text-sm" : "text-sm md:text-base"
            )}
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-1.5">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="text-xs text-muted-foreground">
              {product.rating} ({product.reviews.toLocaleString("pt-BR")})
            </span>
            {product.sold && (
              <span className="text-xs text-muted-foreground">
                · {product.sold.toLocaleString("pt-BR")} vendidos
              </span>
            )}
          </div>

          {/* Price */}
          <div className="mt-auto pt-2">
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <p
              className={cn(
                "font-bold text-foreground",
                isCompact ? "text-base md:text-lg" : "text-lg md:text-xl"
              )}
            >
              {formatPrice(product.price)}
            </p>
            <p className="text-xs text-muted-foreground">
              em até 12x de {formatPrice(product.price / 12)}
            </p>
          </div>

          {/* Free Shipping Badge */}
          {product.freeShipping && (
            <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-border/50">
              <Truck className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-xs text-emerald-400 font-medium">Frete grátis</span>
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}
