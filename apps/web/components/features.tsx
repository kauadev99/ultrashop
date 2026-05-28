import { Shield, Truck, RefreshCw, Headphones, CreditCard, BadgePercent } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "Entrega Ultra Rápida",
    description: "Receba em até 24h nas principais capitais",
  },
  {
    icon: BadgePercent,
    title: "Cashback Garantido",
    description: "Até 15% de volta em todas as compras",
  },
  {
    icon: Shield,
    title: "Compra Segura",
    description: "Seus dados protegidos com criptografia",
  },
  {
    icon: RefreshCw,
    title: "Troca Grátis",
    description: "30 dias para trocar ou devolver",
  },
  {
    icon: CreditCard,
    title: "Parcele em 12x",
    description: "Sem juros em milhares de produtos",
  },
  {
    icon: Headphones,
    title: "Suporte 24h",
    description: "Atendimento humanizado sempre",
  },
]

export function Features() {
  return (
    <section className="py-6 md:py-10 border-y border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center gap-2 md:gap-3">
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                <feature.icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{feature.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
