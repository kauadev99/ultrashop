"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  User,
  Phone,
  Check,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState(1)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 2) {
      setStep(step + 1)
      return
    }
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
  }

  const benefits = [
    "Cashback em todas as compras",
    "Ofertas exclusivas para membros",
    "Rastreamento em tempo real",
    "Atendimento prioritário",
    "Devolução grátis em 30 dias",
  ]

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-12 bg-background">
        <div className="mx-auto w-full max-w-md">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center glow-blue-sm">
              <span className="text-xl font-black text-primary-foreground">U</span>
            </div>
            <span className="text-xl font-bold gradient-text">UltraShop</span>
          </Link>

          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Crie sua conta
          </h1>
          <p className="text-muted-foreground mb-8">
            Cadastre-se grátis e aproveite todos os benefícios
          </p>

          {/* Progress Steps */}
          <div className="flex items-center gap-2 mb-8">
            <div className={`flex-1 h-1 rounded-full ${step >= 1 ? "bg-primary" : "bg-secondary"}`} />
            <div className={`flex-1 h-1 rounded-full ${step >= 2 ? "bg-primary" : "bg-secondary"}`} />
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Nome
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="Seu nome"
                        className="h-12 pl-10 bg-secondary border-border/50"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Sobrenome
                    </label>
                    <Input
                      type="text"
                      placeholder="Seu sobrenome"
                      className="h-12 bg-secondary border-border/50"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    E-mail
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="seu@email.com"
                      className="h-12 pl-10 bg-secondary border-border/50"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Celular
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="tel"
                      placeholder="(00) 00000-0000"
                      className="h-12 pl-10 bg-secondary border-border/50"
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    CPF
                  </label>
                  <Input
                    type="text"
                    placeholder="000.000.000-00"
                    className="h-12 bg-secondary border-border/50"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Data de nascimento
                  </label>
                  <Input
                    type="date"
                    className="h-12 bg-secondary border-border/50"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Mínimo 8 caracteres"
                      className="h-12 pl-10 pr-12 bg-secondary border-border/50"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  <div className="mt-2 grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-1 rounded-full ${
                          i <= 2 ? "bg-amber-400" : "bg-secondary"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Use letras, números e caracteres especiais
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">
                    Confirmar senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Repita a senha"
                      className="h-12 pl-10 bg-secondary border-border/50"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="terms"
                    className="h-4 w-4 rounded border-border bg-secondary mt-0.5"
                    required
                  />
                  <label htmlFor="terms" className="text-sm text-muted-foreground">
                    Li e aceito os{" "}
                    <Link href="/termos" className="text-primary hover:underline">
                      Termos de Uso
                    </Link>{" "}
                    e a{" "}
                    <Link href="/privacidade" className="text-primary hover:underline">
                      Política de Privacidade
                    </Link>
                  </label>
                </div>

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="newsletter"
                    className="h-4 w-4 rounded border-border bg-secondary mt-0.5"
                  />
                  <label htmlFor="newsletter" className="text-sm text-muted-foreground">
                    Quero receber ofertas e novidades por e-mail
                  </label>
                </div>
              </>
            )}

            <div className="flex gap-3">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="flex-1 h-12"
                  onClick={() => setStep(step - 1)}
                >
                  Voltar
                </Button>
              )}
              <Button
                type="submit"
                size="lg"
                className="flex-1 h-12 bg-primary hover:bg-primary/90 glow-blue-sm"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Criando conta...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    {step < 2 ? "Continuar" : "Criar conta"}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </Button>
            </div>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Já tem uma conta?{" "}
            <Link href="/conta" className="text-primary hover:underline font-medium">
              Entrar
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Benefits */}
      <div className="hidden lg:flex lg:flex-1 bg-card border-l border-border/50 items-center justify-center p-12">
        <div className="max-w-lg">
          <h2 className="text-3xl font-bold text-foreground mb-6 text-balance">
            Vantagens de ser membro UltraShop
          </h2>
          <div className="space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Check className="h-4 w-4 text-primary" />
                </div>
                <p className="text-foreground">{benefit}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 rounded-2xl bg-primary/10 border border-primary/20">
            <p className="text-sm text-muted-foreground mb-2">
              Oferta de boas-vindas
            </p>
            <p className="text-2xl font-bold text-foreground mb-1">
              10% de desconto
            </p>
            <p className="text-muted-foreground">
              na sua primeira compra com o cupom{" "}
              <span className="text-primary font-mono font-bold">WELCOME10</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
