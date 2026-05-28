"use client"

import { useState } from "react"
import Link from "next/link"
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  BarChart3,
  Settings,
  MessageSquare,
  Truck,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Eye,
  Star,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Bell,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const stats = [
  {
    label: "Vendas do mês",
    value: "R$ 47.890",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    label: "Pedidos",
    value: "234",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingBag,
  },
  {
    label: "Visualizações",
    value: "12.4k",
    change: "-3.1%",
    trend: "down",
    icon: Eye,
  },
  {
    label: "Avaliação",
    value: "4.8",
    change: "+0.2",
    trend: "up",
    icon: Star,
  },
]

const recentOrders = [
  {
    id: "#US12847",
    product: "MacBook Air M3",
    customer: "João Silva",
    date: "Hoje, 14:32",
    status: "pending",
    amount: 8999,
  },
  {
    id: "#US12846",
    product: "AirPods Pro 2",
    customer: "Maria Santos",
    date: "Hoje, 11:15",
    status: "shipped",
    amount: 1799,
  },
  {
    id: "#US12845",
    product: "iPhone 15 Pro",
    customer: "Carlos Lima",
    date: "Ontem, 18:45",
    status: "delivered",
    amount: 7999,
  },
  {
    id: "#US12844",
    product: "Apple Watch S9",
    customer: "Ana Costa",
    date: "Ontem, 09:20",
    status: "delivered",
    amount: 3299,
  },
  {
    id: "#US12843",
    product: "iPad Pro 12.9",
    customer: "Pedro Oliveira",
    date: "22/03/2024",
    status: "cancelled",
    amount: 9999,
  },
]

const topProducts = [
  { name: "MacBook Air M3", sales: 127, revenue: 1142873 },
  { name: "iPhone 15 Pro Max", sales: 98, revenue: 783902 },
  { name: "AirPods Pro 2", sales: 234, revenue: 421266 },
  { name: "Apple Watch S9", sales: 156, revenue: 514644 },
]

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/seller", active: true },
  { icon: Package, label: "Produtos", href: "/seller/produtos" },
  { icon: ShoppingBag, label: "Pedidos", href: "/seller/pedidos" },
  { icon: BarChart3, label: "Relatórios", href: "/seller/relatorios" },
  { icon: MessageSquare, label: "Mensagens", href: "/seller/mensagens", badge: 5 },
  { icon: Truck, label: "Envios", href: "/seller/envios" },
  { icon: Settings, label: "Configurações", href: "/seller/config" },
]

export default function SellerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <span className="px-2 py-1 rounded-md bg-amber-500/20 text-amber-400 text-xs font-medium flex items-center gap-1">
            <Clock className="h-3 w-3" />
            Pendente
          </span>
        )
      case "shipped":
        return (
          <span className="px-2 py-1 rounded-md bg-blue-500/20 text-blue-400 text-xs font-medium flex items-center gap-1">
            <Truck className="h-3 w-3" />
            Enviado
          </span>
        )
      case "delivered":
        return (
          <span className="px-2 py-1 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Entregue
          </span>
        )
      case "cancelled":
        return (
          <span className="px-2 py-1 rounded-md bg-red-500/20 text-red-400 text-xs font-medium flex items-center gap-1">
            <XCircle className="h-3 w-3" />
            Cancelado
          </span>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 ${
          sidebarOpen ? "w-64" : "w-20"
        } bg-card border-r border-border/50 transition-all duration-300`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b border-border/50">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-xl font-black text-primary-foreground">U</span>
              </div>
              {sidebarOpen && (
                <div>
                  <span className="font-bold text-foreground">UltraShop</span>
                  <p className="text-xs text-muted-foreground">Seller Central</p>
                </div>
              )}
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {sidebarItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                  item.active
                    ? "bg-primary/20 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {sidebarOpen && (
                  <>
                    <span className="flex-1 font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            ))}
          </nav>

          {/* User */}
          <div className="p-4 border-t border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="font-semibold text-primary">TS</span>
              </div>
              {sidebarOpen && (
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">TechStore Brasil</p>
                  <p className="text-xs text-muted-foreground">Vendedor Premium</p>
                </div>
              )}
              {sidebarOpen && (
                <Button variant="ghost" size="icon" className="shrink-0">
                  <LogOut className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border/50 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Bem-vindo de volta, TechStore Brasil
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center text-primary-foreground">
                  3
                </span>
              </Button>
              <Link href="/seller/produtos/novo">
                <Button className="gap-2 bg-primary hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                  Novo produto
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl bg-card border border-border/50"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span
                    className={`flex items-center gap-1 text-sm font-medium ${
                      stat.trend === "up" ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Orders */}
            <div className="lg:col-span-2 rounded-xl bg-card border border-border/50">
              <div className="p-4 border-b border-border/50 flex items-center justify-between">
                <h2 className="font-semibold text-foreground">Pedidos recentes</h2>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar pedido..."
                      className="w-48 h-9 pl-9 bg-secondary border-border/50"
                    />
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="h-4 w-4" />
                    Filtrar
                  </Button>
                </div>
              </div>
              <div className="divide-y divide-border/50">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 flex items-center gap-4 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <Package className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">{order.id}</span>
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {order.product} · {order.customer}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">
                        {formatPrice(order.amount)}
                      </p>
                      <p className="text-xs text-muted-foreground">{order.date}</p>
                    </div>
                    <Button variant="ghost" size="icon" className="shrink-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border/50">
                <Link href="/seller/pedidos">
                  <Button variant="ghost" className="w-full gap-2">
                    Ver todos os pedidos
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Top Products */}
            <div className="rounded-xl bg-card border border-border/50">
              <div className="p-4 border-b border-border/50">
                <h2 className="font-semibold text-foreground">Produtos mais vendidos</h2>
                <p className="text-sm text-muted-foreground">Este mês</p>
              </div>
              <div className="divide-y divide-border/50">
                {topProducts.map((product, index) => (
                  <div key={product.name} className="p-4 flex items-center gap-4">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index === 0
                          ? "bg-amber-500/20 text-amber-400"
                          : index === 1
                          ? "bg-gray-400/20 text-gray-400"
                          : index === 2
                          ? "bg-orange-500/20 text-orange-400"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {product.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {product.sales} vendas
                      </p>
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      {formatPrice(product.revenue)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border/50">
                <Link href="/seller/produtos">
                  <Button variant="ghost" className="w-full gap-2">
                    Ver todos os produtos
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
