import Link from "next/link"
import {
  Smartphone,
  Shirt,
  Home,
  Sparkles,
  Dumbbell,
  Gamepad2,
  Car,
  ShoppingBasket,
} from "lucide-react"

const categories = [
  { name: "Eletrônicos", icon: Smartphone, href: "/categoria/eletronicos", color: "from-blue-500/20 to-blue-600/10" },
  { name: "Moda", icon: Shirt, href: "/categoria/moda", color: "from-pink-500/20 to-pink-600/10" },
  { name: "Casa", icon: Home, href: "/categoria/casa", color: "from-amber-500/20 to-amber-600/10" },
  { name: "Beleza", icon: Sparkles, href: "/categoria/beleza", color: "from-purple-500/20 to-purple-600/10" },
  { name: "Esportes", icon: Dumbbell, href: "/categoria/esportes", color: "from-green-500/20 to-green-600/10" },
  { name: "Games", icon: Gamepad2, href: "/categoria/games", color: "from-red-500/20 to-red-600/10" },
  { name: "Automotivo", icon: Car, href: "/categoria/automotivo", color: "from-slate-500/20 to-slate-600/10" },
  { name: "Mercado", icon: ShoppingBasket, href: "/categoria/mercado", color: "from-emerald-500/20 to-emerald-600/10" },
]

export function CategoryGrid() {
  return (
    <section className="py-6 md:py-10">
      <div className="container mx-auto px-4">
        <h2 className="text-lg md:text-xl font-bold text-foreground mb-4 md:mb-6">
          Navegue por categoria
        </h2>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2 md:gap-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group flex flex-col items-center gap-2 md:gap-3 p-3 md:p-4 rounded-xl md:rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all card-hover"
            >
              <div className={`p-3 md:p-4 rounded-xl bg-gradient-to-br ${category.color} group-hover:scale-110 transition-transform`}>
                <category.icon className="h-5 w-5 md:h-6 md:w-6 text-foreground" />
              </div>
              <span className="text-xs md:text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
