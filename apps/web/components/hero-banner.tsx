"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const banners = [
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    subtitle: "O futuro na palma da sua mão",
    description: "A partir de R$ 6.999 em até 12x sem juros",
    cta: "Comprar agora",
    href: "/produto/iphone-15-pro-max",
    gradient: "from-blue-600/20 via-purple-600/10 to-transparent",
    accentColor: "text-blue-400",
  },
  {
    id: 2,
    title: "Semana do Cashback",
    subtitle: "Até 25% de volta",
    description: "Em milhares de produtos selecionados",
    cta: "Ver ofertas",
    href: "/ofertas/cashback",
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    accentColor: "text-emerald-400",
  },
  {
    id: 3,
    title: "PlayStation 5",
    subtitle: "A próxima geração chegou",
    description: "Console + 2 jogos por apenas R$ 3.499",
    cta: "Garantir o meu",
    href: "/produto/playstation-5",
    gradient: "from-indigo-600/20 via-violet-600/10 to-transparent",
    accentColor: "text-indigo-400",
  },
]

export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % banners.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)

  return (
    <section className="relative overflow-hidden">
      <div className="container mx-auto px-4 py-6 md:py-10">
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-card border border-border/50">
          {/* Background gradient */}
          <div className={`absolute inset-0 bg-gradient-to-r ${banners[currentSlide].gradient}`} />
          
          {/* Animated glow effect */}
          <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-6 md:p-12 lg:p-16 min-h-[280px] md:min-h-[400px]">
            {/* Content */}
            <div className="text-center md:text-left max-w-xl">
              <p className={`text-sm md:text-base font-medium ${banners[currentSlide].accentColor} mb-2`}>
                {banners[currentSlide].subtitle}
              </p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
                {banners[currentSlide].title}
              </h2>
              <p className="text-muted-foreground text-base md:text-lg mb-6">
                {banners[currentSlide].description}
              </p>
              <Link href={banners[currentSlide].href}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-blue-sm">
                  {banners[currentSlide].cta}
                </Button>
              </Link>
            </div>

            {/* Product visual placeholder - In real app would be actual product images */}
            <div className="hidden md:block relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-3xl bg-gradient-to-br from-primary/30 to-primary/5 border border-primary/20 flex items-center justify-center">
                <div className="text-6xl lg:text-8xl font-black text-primary/30">
                  {currentSlide + 1}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            onClick={prevSlide}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-background/50 hover:bg-background/80 backdrop-blur-sm"
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Anterior</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={nextSlide}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-background/50 hover:bg-background/80 backdrop-blur-sm"
          >
            <ChevronRight className="h-5 w-5" />
            <span className="sr-only">Próximo</span>
          </Button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              >
                <span className="sr-only">Slide {index + 1}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
