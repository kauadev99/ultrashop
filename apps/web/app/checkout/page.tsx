"use client"

import { useState } from "react"
import Link from "next/link"
import {
  CreditCard,
  Smartphone,
  Building2,
  QrCode,
  MapPin,
  Truck,
  ShieldCheck,
  Lock,
  ChevronRight,
  Check,
  ArrowLeft,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const orderItems = [
  {
    id: "1",
    name: "Apple MacBook Air M3 15\" 256GB",
    price: 8999,
    quantity: 1,
  },
  {
    id: "2",
    name: "AirPods Pro 2ª Geração",
    price: 1799,
    quantity: 2,
  },
  {
    id: "3",
    name: "Capa MacBook Air 15\" - Transparente",
    price: 129,
    quantity: 1,
  },
]

const paymentMethods = [
  { id: "pix", label: "Pix", icon: QrCode, discount: "5% de desconto" },
  { id: "credit", label: "Cartão de Crédito", icon: CreditCard, info: "em até 12x sem juros" },
  { id: "debit", label: "Cartão de Débito", icon: Smartphone, discount: "3% de desconto" },
  { id: "boleto", label: "Boleto Bancário", icon: Building2, info: "vencimento em 3 dias" },
]

export default function CheckoutPage() {
  const [step, setStep] = useState<"address" | "payment" | "review">("address")
  const [selectedPayment, setSelectedPayment] = useState("pix")
  const [address, setAddress] = useState({
    cep: "01310-100",
    street: "Av. Paulista",
    number: "1000",
    complement: "Apto 123",
    neighborhood: "Bela Vista",
    city: "São Paulo",
    state: "SP",
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const shipping = 0
  const pixDiscount = selectedPayment === "pix" ? subtotal * 0.05 : 0
  const debitDiscount = selectedPayment === "debit" ? subtotal * 0.03 : 0
  const total = subtotal + shipping - pixDiscount - debitDiscount
  const cashback = total * 0.08

  const steps = [
    { id: "address", label: "Endereço" },
    { id: "payment", label: "Pagamento" },
    { id: "review", label: "Revisão" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-6 md:py-10">
        <div className="container mx-auto px-4">
          {/* Back link */}
          <Link
            href="/carrinho"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao carrinho
          </Link>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-8">
            {steps.map((s, index) => (
              <div key={s.id} className="flex items-center gap-2 md:gap-4">
                <button
                  onClick={() => setStep(s.id as typeof step)}
                  className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-full transition-all ${
                    step === s.id
                      ? "bg-primary text-primary-foreground"
                      : steps.findIndex((st) => st.id === step) > index
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {steps.findIndex((st) => st.id === step) > index ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <span className="w-5 h-5 rounded-full bg-current/20 flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </span>
                  )}
                  <span className="text-sm font-medium hidden md:block">{s.label}</span>
                </button>
                {index < steps.length - 1 && (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            {step === "address" && "Endereço de entrega"}
            {step === "payment" && "Forma de pagamento"}
            {step === "review" && "Revisar pedido"}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Address Step */}
              {step === "address" && (
                <div className="space-y-4">
                  <div className="p-6 rounded-xl bg-card border border-border/50">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-primary/20">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">Endereço principal</h3>
                        <p className="text-sm text-muted-foreground">
                          {address.street}, {address.number} - {address.city}/{address.state}
                        </p>
                      </div>
                      <div className="ml-auto">
                        <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-muted-foreground">CEP</label>
                        <Input
                          value={address.cep}
                          onChange={(e) => setAddress({ ...address, cep: e.target.value })}
                          className="mt-1 bg-secondary border-border/50"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground">Número</label>
                        <Input
                          value={address.number}
                          onChange={(e) => setAddress({ ...address, number: e.target.value })}
                          className="mt-1 bg-secondary border-border/50"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs text-muted-foreground">Rua</label>
                        <Input
                          value={address.street}
                          onChange={(e) => setAddress({ ...address, street: e.target.value })}
                          className="mt-1 bg-secondary border-border/50"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs text-muted-foreground">Complemento</label>
                        <Input
                          value={address.complement}
                          onChange={(e) => setAddress({ ...address, complement: e.target.value })}
                          className="mt-1 bg-secondary border-border/50"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground">Bairro</label>
                        <Input
                          value={address.neighborhood}
                          onChange={(e) => setAddress({ ...address, neighborhood: e.target.value })}
                          className="mt-1 bg-secondary border-border/50"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs text-muted-foreground">Cidade</label>
                          <Input
                            value={address.city}
                            onChange={(e) => setAddress({ ...address, city: e.target.value })}
                            className="mt-1 bg-secondary border-border/50"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">UF</label>
                          <Input
                            value={address.state}
                            onChange={(e) => setAddress({ ...address, state: e.target.value })}
                            className="mt-1 bg-secondary border-border/50"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button className="w-full p-4 rounded-xl border-2 border-dashed border-border/50 text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors flex items-center justify-center gap-2">
                    <Plus className="h-4 w-4" />
                    Adicionar novo endereço
                  </button>

                  {/* Delivery Options */}
                  <div className="p-6 rounded-xl bg-card border border-border/50">
                    <h3 className="font-semibold text-foreground mb-4">Opções de entrega</h3>
                    
                    <div className="space-y-3">
                      <label className="flex items-center gap-4 p-4 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer">
                        <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        </div>
                        <Truck className="h-5 w-5 text-emerald-400" />
                        <div className="flex-1">
                          <p className="font-medium text-foreground">Entrega Padrão</p>
                          <p className="text-sm text-muted-foreground">3-5 dias úteis</p>
                        </div>
                        <span className="text-emerald-400 font-medium">Grátis</span>
                      </label>

                      <label className="flex items-center gap-4 p-4 rounded-xl border border-border/50 cursor-pointer hover:border-primary/50 transition-colors">
                        <div className="w-5 h-5 rounded-full border-2 border-muted-foreground" />
                        <Truck className="h-5 w-5 text-primary" />
                        <div className="flex-1">
                          <p className="font-medium text-foreground">Entrega Express</p>
                          <p className="text-sm text-muted-foreground">1-2 dias úteis</p>
                        </div>
                        <span className="text-foreground font-medium">R$ 29,90</span>
                      </label>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="w-full h-12 bg-primary hover:bg-primary/90"
                    onClick={() => setStep("payment")}
                  >
                    Continuar para pagamento
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              )}

              {/* Payment Step */}
              {step === "payment" && (
                <div className="space-y-4">
                  <div className="p-6 rounded-xl bg-card border border-border/50">
                    <h3 className="font-semibold text-foreground mb-4">
                      Selecione a forma de pagamento
                    </h3>

                    <div className="space-y-3">
                      {paymentMethods.map((method) => (
                        <label
                          key={method.id}
                          className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            selectedPayment === method.id
                              ? "border-primary bg-primary/5"
                              : "border-border/50 hover:border-primary/50"
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={method.id}
                            checked={selectedPayment === method.id}
                            onChange={() => setSelectedPayment(method.id)}
                            className="sr-only"
                          />
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              selectedPayment === method.id
                                ? "border-primary"
                                : "border-muted-foreground"
                            }`}
                          >
                            {selectedPayment === method.id && (
                              <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                            )}
                          </div>
                          <div
                            className={`p-2 rounded-lg ${
                              selectedPayment === method.id
                                ? "bg-primary/20"
                                : "bg-secondary"
                            }`}
                          >
                            <method.icon className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{method.label}</p>
                            {method.discount && (
                              <p className="text-sm text-emerald-400">{method.discount}</p>
                            )}
                            {method.info && (
                              <p className="text-sm text-muted-foreground">{method.info}</p>
                            )}
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {selectedPayment === "credit" && (
                    <div className="p-6 rounded-xl bg-card border border-border/50">
                      <h3 className="font-semibold text-foreground mb-4">
                        Dados do cartão
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs text-muted-foreground">Número do cartão</label>
                          <Input
                            placeholder="0000 0000 0000 0000"
                            className="mt-1 bg-secondary border-border/50"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">Nome no cartão</label>
                          <Input
                            placeholder="Como está no cartão"
                            className="mt-1 bg-secondary border-border/50"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-xs text-muted-foreground">Validade</label>
                            <Input
                              placeholder="MM/AA"
                              className="mt-1 bg-secondary border-border/50"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground">CVV</label>
                            <Input
                              placeholder="000"
                              className="mt-1 bg-secondary border-border/50"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">Parcelas</label>
                          <select className="w-full mt-1 p-2 rounded-lg bg-secondary border border-border/50 text-foreground">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                              <option key={i} value={i}>
                                {i}x de {formatPrice(total / i)} sem juros
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedPayment === "pix" && (
                    <div className="p-6 rounded-xl bg-card border border-border/50">
                      <div className="flex items-center gap-3 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                        <QrCode className="h-8 w-8 text-emerald-400" />
                        <div>
                          <p className="font-medium text-emerald-400">5% de desconto no Pix!</p>
                          <p className="text-sm text-muted-foreground">
                            O QR Code será gerado após confirmar o pedido
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="lg"
                      className="flex-1 h-12"
                      onClick={() => setStep("address")}
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Voltar
                    </Button>
                    <Button
                      size="lg"
                      className="flex-1 h-12 bg-primary hover:bg-primary/90"
                      onClick={() => setStep("review")}
                    >
                      Revisar pedido
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Review Step */}
              {step === "review" && (
                <div className="space-y-4">
                  {/* Address Summary */}
                  <div className="p-6 rounded-xl bg-card border border-border/50">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-foreground">Endereço de entrega</h3>
                      <button
                        onClick={() => setStep("address")}
                        className="text-sm text-primary hover:underline"
                      >
                        Alterar
                      </button>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div className="text-sm text-muted-foreground">
                        <p className="text-foreground font-medium">
                          {address.street}, {address.number}
                        </p>
                        <p>{address.complement}</p>
                        <p>
                          {address.neighborhood} - {address.city}/{address.state}
                        </p>
                        <p>CEP: {address.cep}</p>
                      </div>
                    </div>
                  </div>

                  {/* Payment Summary */}
                  <div className="p-6 rounded-xl bg-card border border-border/50">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-foreground">Forma de pagamento</h3>
                      <button
                        onClick={() => setStep("payment")}
                        className="text-sm text-primary hover:underline"
                      >
                        Alterar
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      {selectedPayment === "pix" && <QrCode className="h-5 w-5 text-primary" />}
                      {selectedPayment === "credit" && <CreditCard className="h-5 w-5 text-primary" />}
                      {selectedPayment === "debit" && <Smartphone className="h-5 w-5 text-primary" />}
                      {selectedPayment === "boleto" && <Building2 className="h-5 w-5 text-primary" />}
                      <div>
                        <p className="text-foreground font-medium">
                          {paymentMethods.find((m) => m.id === selectedPayment)?.label}
                        </p>
                        {(pixDiscount > 0 || debitDiscount > 0) && (
                          <p className="text-sm text-emerald-400">
                            Desconto de {formatPrice(pixDiscount || debitDiscount)} aplicado
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Items Summary */}
                  <div className="p-6 rounded-xl bg-card border border-border/50">
                    <h3 className="font-semibold text-foreground mb-4">Itens do pedido</h3>
                    <div className="space-y-3">
                      {orderItems.map((item) => (
                        <div key={item.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                              <span className="font-bold text-muted-foreground/30">
                                {item.name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground line-clamp-1">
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

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="lg"
                      className="flex-1 h-12"
                      onClick={() => setStep("payment")}
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Voltar
                    </Button>
                    <Button
                      size="lg"
                      className="flex-1 h-12 bg-primary hover:bg-primary/90 glow-blue-sm"
                    >
                      <Lock className="h-4 w-4 mr-2" />
                      Finalizar pedido
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 p-6 rounded-xl bg-card border border-border/50">
                <h3 className="font-semibold text-foreground mb-4">Resumo do pedido</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Subtotal ({orderItems.length} itens)
                    </span>
                    <span className="text-foreground">{formatPrice(subtotal)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Frete</span>
                    <span className="text-emerald-400">Grátis</span>
                  </div>

                  {pixDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Desconto Pix (5%)</span>
                      <span>-{formatPrice(pixDiscount)}</span>
                    </div>
                  )}

                  {debitDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Desconto Débito (3%)</span>
                      <span>-{formatPrice(debitDiscount)}</span>
                    </div>
                  )}

                  <div className="pt-3 border-t border-border/50">
                    <div className="flex justify-between text-lg font-bold">
                      <span className="text-foreground">Total</span>
                      <span className="text-foreground">{formatPrice(total)}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-sm text-primary font-medium">
                      Você receberá {formatPrice(cashback)} de cashback
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  Compra 100% segura
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
