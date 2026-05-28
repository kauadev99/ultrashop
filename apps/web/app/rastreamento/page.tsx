"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Package,
  Truck,
  CheckCircle2,
  MapPin,
  Clock,
  ArrowLeft,
  Copy,
  ExternalLink,
  Phone,
  MessageCircle,
  Box,
  Building2,
  Home,
  ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const orderDetails = {
  id: "US48291847",
  status: "in_transit",
  estimatedDelivery: "28 de Março, 2024",
  carrier: "UltraLog Express",
  trackingCode: "UL847291847BR",
  items: [
    { name: "Apple MacBook Air M3 15\"", quantity: 1, price: 8999 },
    { name: "AirPods Pro 2ª Geração", quantity: 2, price: 1799 },
  ],
  address: {
    name: "João Silva",
    street: "Av. Paulista, 1000",
    complement: "Apto 123",
    neighborhood: "Bela Vista",
    city: "São Paulo",
    state: "SP",
    cep: "01310-100",
  },
}

const trackingSteps = [
  {
    id: 1,
    title: "Pedido confirmado",
    description: "Seu pedido foi recebido e confirmado",
    location: "UltraShop",
    date: "22/03/2024",
    time: "14:32",
    status: "completed",
    icon: CheckCircle2,
  },
  {
    id: 2,
    title: "Pagamento aprovado",
    description: "Pagamento via Pix confirmado",
    location: "UltraShop",
    date: "22/03/2024",
    time: "14:35",
    status: "completed",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Em preparação",
    description: "Produto sendo separado no centro de distribuição",
    location: "CD São Paulo - Guarulhos",
    date: "23/03/2024",
    time: "09:15",
    status: "completed",
    icon: Box,
  },
  {
    id: 4,
    title: "Coletado pela transportadora",
    description: "Pacote retirado pela UltraLog Express",
    location: "CD São Paulo - Guarulhos",
    date: "23/03/2024",
    time: "16:42",
    status: "completed",
    icon: Truck,
  },
  {
    id: 5,
    title: "Em trânsito",
    description: "Seu pacote está a caminho",
    location: "Filial São Paulo - Centro",
    date: "25/03/2024",
    time: "08:20",
    status: "current",
    icon: Truck,
  },
  {
    id: 6,
    title: "Saiu para entrega",
    description: "Pacote com o entregador na sua região",
    location: "Base Bela Vista",
    date: "—",
    time: "—",
    status: "pending",
    icon: MapPin,
  },
  {
    id: 7,
    title: "Entregue",
    description: "Pedido entregue com sucesso",
    location: "Av. Paulista, 1000",
    date: "—",
    time: "—",
    status: "pending",
    icon: Home,
  },
]

export default function TrackingPage() {
  const [trackingInput, setTrackingInput] = useState("")
  const [copied, setCopied] = useState(false)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const getStepStyles = (status: string) => {
    switch (status) {
      case "completed":
        return {
          line: "bg-emerald-500",
          dot: "bg-emerald-500 border-emerald-500",
          icon: "text-emerald-400",
          bg: "bg-emerald-500/10",
        }
      case "current":
        return {
          line: "bg-primary",
          dot: "bg-primary border-primary animate-pulse",
          icon: "text-primary",
          bg: "bg-primary/10",
        }
      default:
        return {
          line: "bg-border",
          dot: "bg-secondary border-border",
          icon: "text-muted-foreground",
          bg: "bg-secondary",
        }
    }
  }

  const currentStep = trackingSteps.findIndex((s) => s.status === "current")
  const progress = ((currentStep + 1) / trackingSteps.length) * 100

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-6 md:py-10">
        <div className="container mx-auto px-4">
          {/* Search Box */}
          <div className="max-w-2xl mx-auto mb-10">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-2">
              Rastreie seu pedido
            </h1>
            <p className="text-muted-foreground text-center mb-6">
              Digite o número do pedido ou código de rastreamento
            </p>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Ex: US48291847 ou UL847291847BR"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                className="h-12 bg-secondary border-border/50"
              />
              <Button size="lg" className="h-12 px-6 bg-primary hover:bg-primary/90">
                Rastrear
              </Button>
            </div>
          </div>

          {/* Order Card */}
          <div className="max-w-4xl mx-auto">
            {/* Back Link */}
            <Link
              href="/pedidos"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Ver todos os pedidos
            </Link>

            {/* Order Header */}
            <div className="p-6 rounded-t-xl bg-card border border-border/50 border-b-0">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold text-foreground">
                      Pedido #{orderDetails.id}
                    </h2>
                    <span className="px-2.5 py-1 rounded-lg bg-primary/20 text-primary text-xs font-medium flex items-center gap-1">
                      <Truck className="h-3.5 w-3.5" />
                      Em trânsito
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Previsão de entrega:{" "}
                    <span className="text-foreground font-medium">
                      {orderDetails.estimatedDelivery}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Phone className="h-4 w-4" />
                    Suporte
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Chat
                  </Button>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="px-6 py-4 bg-secondary/50 border-x border-border/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">
                  Progresso da entrega
                </span>
                <span className="text-sm font-medium text-foreground">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Tracking Timeline */}
            <div className="p-6 bg-card border border-border/50 border-t-0">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-foreground">Histórico de rastreamento</h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {orderDetails.carrier}
                  </span>
                  <span className="text-sm text-muted-foreground">·</span>
                  <button
                    onClick={() => copyToClipboard(orderDetails.trackingCode)}
                    className="flex items-center gap-1 text-sm text-primary hover:underline"
                  >
                    {orderDetails.trackingCode}
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  {copied && (
                    <span className="text-xs text-emerald-400">Copiado!</span>
                  )}
                </div>
              </div>

              <div className="relative">
                {trackingSteps.map((step, index) => {
                  const styles = getStepStyles(step.status)
                  const isLast = index === trackingSteps.length - 1

                  return (
                    <div key={step.id} className="flex gap-4">
                      {/* Timeline */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${styles.dot} ${styles.bg}`}
                        >
                          <step.icon className={`h-5 w-5 ${styles.icon}`} />
                        </div>
                        {!isLast && (
                          <div
                            className={`w-0.5 flex-1 min-h-[60px] ${
                              step.status === "completed"
                                ? "bg-emerald-500"
                                : step.status === "current"
                                ? "bg-gradient-to-b from-primary to-border"
                                : "bg-border"
                            }`}
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className={`flex-1 pb-8 ${isLast ? "pb-0" : ""}`}>
                        <div
                          className={`p-4 rounded-xl ${
                            step.status === "current"
                              ? "bg-primary/10 border border-primary/20"
                              : step.status === "completed"
                              ? "bg-secondary/50"
                              : "bg-secondary/30"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h4
                                className={`font-medium ${
                                  step.status === "pending"
                                    ? "text-muted-foreground"
                                    : "text-foreground"
                                }`}
                              >
                                {step.title}
                              </h4>
                              <p className="text-sm text-muted-foreground mt-0.5">
                                {step.description}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">
                                  {step.location}
                                </span>
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <p
                                className={`text-sm font-medium ${
                                  step.status === "pending"
                                    ? "text-muted-foreground"
                                    : "text-foreground"
                                }`}
                              >
                                {step.date}
                              </p>
                              <p className="text-xs text-muted-foreground">{step.time}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Order Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {/* Items */}
              <div className="p-6 rounded-xl bg-card border border-border/50">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Itens do pedido
                </h3>
                <div className="space-y-3">
                  {orderDetails.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                          <span className="text-lg font-bold text-muted-foreground/30">
                            {item.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Qtd: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <p className="font-medium text-foreground">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address */}
              <div className="p-6 rounded-xl bg-card border border-border/50">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  Endereço de entrega
                </h3>
                <div className="p-4 rounded-lg bg-secondary/50">
                  <p className="font-medium text-foreground">{orderDetails.address.name}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {orderDetails.address.street}
                    <br />
                    {orderDetails.address.complement}
                    <br />
                    {orderDetails.address.neighborhood}
                    <br />
                    {orderDetails.address.city} - {orderDetails.address.state}
                    <br />
                    CEP: {orderDetails.address.cep}
                  </p>
                </div>

                <div className="mt-4 p-3 rounded-lg bg-primary/10 border border-primary/20 flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Entrega estimada
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {orderDetails.estimatedDelivery} - Entre 9h e 18h
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 p-6 rounded-xl bg-card border border-border/50">
              <h3 className="font-semibold text-foreground mb-4">Precisa de ajuda?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span>Alterar endereço</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <span>Falar com suporte</span>
                </Button>
                <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                  <ExternalLink className="h-5 w-5 text-primary" />
                  <span>Rastrear no site</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
