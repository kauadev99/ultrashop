import Link from "next/link"
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  CreditCard,
  ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const footerLinks = {
  institucional: [
    { label: "Quem somos", href: "/sobre" },
    { label: "Trabalhe conosco", href: "/carreiras" },
    { label: "Imprensa", href: "/imprensa" },
    { label: "Blog", href: "/blog" },
  ],
  atendimento: [
    { label: "Central de Ajuda", href: "/ajuda" },
    { label: "Meus pedidos", href: "/pedidos" },
    { label: "Trocas e devoluções", href: "/trocas" },
    { label: "Fale conosco", href: "/contato" },
  ],
  venda: [
    { label: "Venda na UltraShop", href: "/vender" },
    { label: "Central do Vendedor", href: "/seller" },
    { label: "Taxas e tarifas", href: "/taxas" },
    { label: "Solução de envios", href: "/envios" },
  ],
  legal: [
    { label: "Termos de uso", href: "/termos" },
    { label: "Política de privacidade", href: "/privacidade" },
    { label: "Política de cookies", href: "/cookies" },
    { label: "LGPD", href: "/lgpd" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50">
      {/* Newsletter */}
      <div className="border-b border-border/50">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg md:text-xl font-bold text-foreground">
                Receba ofertas exclusivas
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Cadastre-se e ganhe 10% de desconto na primeira compra
              </p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <Input
                type="email"
                placeholder="Digite seu e-mail"
                className="w-full md:w-80 bg-secondary border-border/50"
              />
              <Button className="bg-primary hover:bg-primary/90 shrink-0">
                Cadastrar
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Logo & Social */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-xl font-black text-primary-foreground">U</span>
              </div>
              <span className="text-xl font-bold gradient-text">UltraShop</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              O marketplace mais tecnológico do Brasil. Milhões de produtos com os melhores preços.
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-secondary hover:bg-primary/20 transition-colors"
                >
                  <social.icon className="h-5 w-5 text-muted-foreground hover:text-primary" />
                  <span className="sr-only">{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Institucional</h4>
            <ul className="space-y-2">
              {footerLinks.institucional.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Atendimento</h4>
            <ul className="space-y-2">
              {footerLinks.atendimento.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Venda conosco</h4>
            <ul className="space-y-2">
              {footerLinks.venda.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Payment & Security */}
      <div className="border-t border-border/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Visa, Mastercard, Elo, Amex, Pix, Boleto
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <span className="text-sm text-muted-foreground">Site 100% seguro</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground text-center md:text-right">
              © 2024 UltraShop. Todos os direitos reservados.
              <br />
              CNPJ: 00.000.000/0001-00
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
