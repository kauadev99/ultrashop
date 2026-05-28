"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  MapPin,
  ChevronDown,
  Zap,
  Heart,
  Bell,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const categories = [
  "Eletrônicos",
  "Moda",
  "Casa",
  "Beleza",
  "Esportes",
  "Games",
  "Automotivo",
  "Mercado",
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top Bar - Promos */}
      <div className="bg-primary/10 border-b border-primary/20">
        <div className="container mx-auto px-4 py-1.5">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm">
            <Zap className="h-3.5 w-3.5 text-primary animate-pulse" />
            <span className="text-primary font-medium">
              Frete grátis acima de R$ 199 + Cashback de até 15%
            </span>
            <Zap className="h-3.5 w-3.5 text-primary animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center glow-blue-sm">
                <span className="text-xl font-black text-primary-foreground">U</span>
              </div>
            </div>
            <span className="hidden sm:block text-xl font-bold gradient-text">
              UltraShop
            </span>
          </Link>

          {/* Location - Desktop */}
          <button className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <MapPin className="h-4 w-4 text-primary" />
            <div className="text-left">
              <p className="text-xs text-muted-foreground">Enviar para</p>
              <p className="font-medium text-foreground">São Paulo, SP</p>
            </div>
            <ChevronDown className="h-4 w-4" />
          </button>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative group">
              <Input
                type="search"
                placeholder="Buscar produtos, marcas e muito mais..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 pl-4 pr-12 rounded-xl bg-secondary border-border/50 focus:border-primary focus:ring-primary/20 transition-all placeholder:text-muted-foreground"
              />
              <Button
                size="sm"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-8 p-0 rounded-lg bg-primary hover:bg-primary/90"
              >
                <Search className="h-4 w-4" />
                <span className="sr-only">Buscar</span>
              </Button>
            </div>
          </div>

          {/* Actions - Desktop */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/conta">
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
                <User className="h-5 w-5" />
                <div className="text-left hidden lg:block">
                  <p className="text-xs text-muted-foreground">Olá, faça login</p>
                  <p className="font-medium text-sm text-foreground">Minha conta</p>
                </div>
              </Button>
            </Link>

            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Heart className="h-5 w-5" />
              <span className="sr-only">Favoritos</span>
            </Button>

            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center text-primary-foreground">
                3
              </span>
              <span className="sr-only">Notificações</span>
            </Button>

            <Link href="/carrinho">
              <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center text-primary-foreground">
                  2
                </span>
                <span className="sr-only">Carrinho</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <Link href="/carrinho">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center text-primary-foreground">
                  2
                </span>
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Categories Bar - Desktop */}
      <nav className="hidden md:block border-t border-border/40 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1 py-2 overflow-x-auto scrollbar-hide">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground shrink-0">
              <Menu className="h-4 w-4" />
              Categorias
            </Button>
            <div className="w-px h-5 bg-border mx-2" />
            {categories.map((category) => (
              <Link key={category} href={`/categoria/${category.toLowerCase()}`}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground hover:bg-primary/10 shrink-0"
                >
                  {category}
                </Button>
              </Link>
            ))}
            <Link href="/ofertas">
              <Button
                size="sm"
                className="bg-primary/20 text-primary hover:bg-primary/30 shrink-0 gap-1.5"
              >
                <Zap className="h-3.5 w-3.5" />
                Ofertas do Dia
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[120px] bg-background/98 backdrop-blur-lg z-40">
          <div className="container px-4 py-6">
            <div className="flex flex-col gap-4">
              {/* Location */}
              <button className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
                <MapPin className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Enviar para</p>
                  <p className="font-medium">São Paulo, SP</p>
                </div>
                <ChevronDown className="h-4 w-4 ml-auto" />
              </button>

              {/* Account */}
              <Link href="/conta" onClick={() => setIsMenuOpen(false)}>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
                  <User className="h-5 w-5 text-primary" />
                  <div className="text-left">
                    <p className="text-xs text-muted-foreground">Olá, faça login</p>
                    <p className="font-medium">Minha conta</p>
                  </div>
                </div>
              </Link>

              {/* Categories */}
              <div className="mt-4">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                  Categorias
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <Link
                      key={category}
                      href={`/categoria/${category.toLowerCase()}`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="p-3 rounded-xl bg-secondary hover:bg-primary/10 transition-colors text-center">
                        {category}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Offers CTA */}
              <Link href="/ofertas" onClick={() => setIsMenuOpen(false)} className="mt-4">
                <Button className="w-full gap-2 bg-primary hover:bg-primary/90 h-12">
                  <Zap className="h-5 w-5" />
                  Ver Ofertas do Dia
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
