"use client"

import { useState } from "react"
import Link from "next/link"
import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  ShoppingBag,
  BarChart3,
  Settings,
  Shield,
  TrendingUp,
  TrendingDown,
  DollarSign,
  UserPlus,
  Eye,
  Activity,
  Bell,
  Search,
  ChevronRight,
  MoreHorizontal,
  ArrowUpRight,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const stats = [
  {
    label: "Receita total",
    value: "R$ 2.847.890",
    change: "+18.2%",
    trend: "up",
    icon: DollarSign,
    description: "vs. mês anterior",
  },
  {
    label: "Pedidos",
    value: "12.847",
    change: "+12.5%",
    trend: "up",
    icon: ShoppingBag,
    description: "vs. mês anterior",
  },
  {
    label: "Novos usuários",
    value: "3.492",
    change: "+24.3%",
    trend: "up",
    icon: UserPlus,
    description: "vs. mês anterior",
  },
  {
    label: "Visitas",
    value: "847.2k",
    change: "-2.1%",
    trend: "down",
    icon: Eye,
    description: "vs. mês anterior",
  },
]

const revenueData = [
  { month: "Jan", value: 1800000 },
  { month: "Fev", value: 2100000 },
  { month: "Mar", value: 1950000 },
  { month: "Abr", value: 2400000 },
  { month: "Mai", value: 2200000 },
  { month: "Jun", value: 2847890 },
]

const topSellers = [
  {
    name: "TechStore Brasil",
    revenue: 487250,
    orders: 892,
    rating: 4.9,
    growth: 23.5,
  },
  {
    name: "Moda Express",
    revenue: 324180,
    orders: 1245,
    rating: 4.7,
    growth: 18.2,
  },
  {
    name: "Casa & Decoração",
    revenue: 218450,
    orders: 567,
    rating: 4.8,
    growth: 15.8,
  },
  {
    name: "Esporte Total",
    revenue: 189320,
    orders: 423,
    rating: 4.6,
    growth: -5.2,
  },
  {
    name: "Beleza Premium",
    revenue: 156780,
    orders: 789,
    rating: 4.8,
    growth: 28.9,
  },
]

const recentActivity = [
  {
    type: "order",
    message: "Novo pedido #US48291 - R$ 2.499,00",
    time: "2 min atrás",
  },
  {
    type: "seller",
    message: "Nova loja cadastrada: GameZone Brasil",
    time: "15 min atrás",
  },
  {
    type: "user",
    message: "1.247 novos usuários nas últimas 24h",
    time: "1 hora atrás",
  },
  {
    type: "alert",
    message: "Pico de tráfego detectado - 45k usuários online",
    time: "2 horas atrás",
  },
  {
    type: "order",
    message: "Meta de vendas diária atingida (R$ 500k)",
    time: "3 horas atrás",
  },
]

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin", active: true },
  { icon: Users, label: "Usuários", href: "/admin/usuarios" },
  { icon: Store, label: "Vendedores", href: "/admin/vendedores" },
  { icon: Package, label: "Produtos", href: "/admin/produtos" },
  { icon: ShoppingBag, label: "Pedidos", href: "/admin/pedidos" },
  { icon: BarChart3, label: "Analytics", href: "/admin/analytics" },
  { icon: Shield, label: "Segurança", href: "/admin/seguranca" },
  { icon: Settings, label: "Configurações", href: "/admin/config" },
]

export default function AdminDashboard() {
  const [timeRange, setTimeRange] = useState("30d")

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(price)
  }

  const maxRevenue = Math.max(...revenueData.map((d) => d.value))

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border/50">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b border-border/50">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-xl font-black text-primary-foreground">U</span>
              </div>
              <div>
                <span className="font-bold text-foreground">UltraShop</span>
                <p className="text-xs text-muted-foreground">Admin Panel</p>
              </div>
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
                <span className="flex-1 font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Admin User */}
          <div className="p-4 border-t border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">Admin Master</p>
                <p className="text-xs text-muted-foreground">Super Admin</p>
              </div>
              <Button variant="ghost" size="icon" className="shrink-0">
                <LogOut className="h-4 w-4" />
              </Button>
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
                Visão geral da plataforma UltraShop
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar..."
                  className="w-64 h-10 pl-9 bg-secondary border-border/50"
                />
              </div>
              <Button variant="outline" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[10px] font-bold flex items-center justify-center text-white">
                  7
                </span>
              </Button>
              {/* Time Range Selector */}
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="h-10 px-3 rounded-lg bg-secondary border border-border/50 text-sm text-foreground"
              >
                <option value="7d">Últimos 7 dias</option>
                <option value="30d">Últimos 30 dias</option>
                <option value="90d">Últimos 90 dias</option>
                <option value="1y">Último ano</option>
              </select>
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
                className="p-5 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-primary/10">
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
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Revenue Chart */}
            <div className="lg:col-span-2 rounded-xl bg-card border border-border/50 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-semibold text-foreground">Receita mensal</h2>
                  <p className="text-sm text-muted-foreground">
                    Total: R$ 13.297.890 nos últimos 6 meses
                  </p>
                </div>
                <Button variant="outline" size="sm" className="gap-1">
                  Exportar
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </div>

              {/* Simple Bar Chart */}
              <div className="h-64 flex items-end justify-between gap-2">
                {revenueData.map((data) => (
                  <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-primary/20 hover:bg-primary/30 rounded-t-lg transition-colors relative group"
                      style={{
                        height: `${(data.value / maxRevenue) * 100}%`,
                        minHeight: "20px",
                      }}
                    >
                      <div
                        className="absolute inset-x-0 bottom-0 bg-primary rounded-t-lg transition-all"
                        style={{ height: "100%" }}
                      />
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-popover text-popover-foreground px-2 py-1 rounded text-xs font-medium whitespace-nowrap">
                        {formatPrice(data.value)}
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{data.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Feed */}
            <div className="rounded-xl bg-card border border-border/50">
              <div className="p-4 border-b border-border/50 flex items-center justify-between">
                <h2 className="font-semibold text-foreground">Atividade recente</h2>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="divide-y divide-border/50">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="p-4 flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        activity.type === "order"
                          ? "bg-emerald-400"
                          : activity.type === "seller"
                          ? "bg-blue-400"
                          : activity.type === "user"
                          ? "bg-amber-400"
                          : "bg-red-400"
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">{activity.message}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border/50">
                <Button variant="ghost" className="w-full gap-2">
                  Ver todas atividades
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Top Sellers Table */}
          <div className="rounded-xl bg-card border border-border/50">
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-foreground">Top vendedores</h2>
                <p className="text-sm text-muted-foreground">
                  Ranking por receita no mês atual
                </p>
              </div>
              <Link href="/admin/vendedores">
                <Button variant="outline" size="sm" className="gap-1">
                  Ver todos
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                      #
                    </th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                      Vendedor
                    </th>
                    <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                      Receita
                    </th>
                    <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                      Pedidos
                    </th>
                    <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                      Avaliação
                    </th>
                    <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                      Crescimento
                    </th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {topSellers.map((seller, index) => (
                    <tr
                      key={seller.name}
                      className="border-b border-border/50 hover:bg-secondary/50 transition-colors"
                    >
                      <td className="p-4">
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
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                            <Store className="h-5 w-5 text-primary" />
                          </div>
                          <span className="font-medium text-foreground">
                            {seller.name}
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-right font-medium text-foreground">
                        {formatPrice(seller.revenue)}
                      </td>
                      <td className="p-4 text-right text-muted-foreground">
                        {seller.orders.toLocaleString("pt-BR")}
                      </td>
                      <td className="p-4 text-right">
                        <span className="text-amber-400">{seller.rating}</span>
                      </td>
                      <td className="p-4 text-right">
                        <span
                          className={`flex items-center justify-end gap-1 ${
                            seller.growth >= 0 ? "text-emerald-400" : "text-red-400"
                          }`}
                        >
                          {seller.growth >= 0 ? (
                            <TrendingUp className="h-4 w-4" />
                          ) : (
                            <TrendingDown className="h-4 w-4" />
                          )}
                          {Math.abs(seller.growth)}%
                        </span>
                      </td>
                      <td className="p-4">
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
