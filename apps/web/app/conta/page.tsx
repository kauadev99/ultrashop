"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Smartphone,
  Apple,
  Chrome,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
  }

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
            Bem-vindo de volta
          </h1>
          <p className="text-muted-foreground mb-8">
            Entre na sua conta para continuar comprando
          </p>

          {/* Social Login */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <Button variant="outline" className="h-12">
              <Chrome className="h-5 w-5" />
              <span className="sr-only">Google</span>
            </Button>
            <Button variant="outline" className="h-12">
              <Apple className="h-5 w-5" />
              <span className="sr-only">Apple</span>
            </Button>
            <Button variant="outline" className="h-12">
              <Smartphone className="h-5 w-5" />
              <span className="sr-only">Celular</span>
            </Button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                ou entre com e-mail
              </span>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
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
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-foreground">Senha</label>
                <Link
                  href="/recuperar-senha"
                  className="text-sm text-primary hover:underline"
                >
                  Esqueceu a senha?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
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
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="h-4 w-4 rounded border-border bg-secondary"
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground">
                Lembrar de mim
              </label>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full h-12 bg-primary hover:bg-primary/90 glow-blue-sm"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Entrando...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Entrar
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Não tem uma conta?{" "}
            <Link href="/cadastro" className="text-primary hover:underline font-medium">
              Cadastre-se grátis
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Image/Branding */}
      <div className="hidden lg:flex lg:flex-1 bg-card border-l border-border/50 items-center justify-center p-12">
        <div className="max-w-lg text-center">
          <div className="w-32 h-32 mx-auto mb-8 rounded-3xl bg-primary/20 flex items-center justify-center glow-blue">
            <span className="text-6xl font-black text-primary">U</span>
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">
            Milhões de produtos com os melhores preços
          </h2>
          <p className="text-muted-foreground mb-8">
            Cashback em todas as compras, entrega ultra rápida e a melhor experiência de compra do Brasil.
          </p>
          <div className="flex items-center justify-center gap-8 text-sm">
            <div>
              <p className="text-3xl font-bold text-primary">15%</p>
              <p className="text-muted-foreground">Cashback</p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div>
              <p className="text-3xl font-bold text-primary">24h</p>
              <p className="text-muted-foreground">Entrega</p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div>
              <p className="text-3xl font-bold text-primary">10M+</p>
              <p className="text-muted-foreground">Produtos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
