import { Header } from "@/components/header"
import { HeroBanner } from "@/components/hero-banner"
import { CategoryGrid } from "@/components/category-grid"
import { FlashDeals } from "@/components/flash-deals"
import { ProductGrid } from "@/components/product-grid"
import { Features } from "@/components/features"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <HeroBanner />
        <Features />
        <CategoryGrid />
        <FlashDeals />
        <ProductGrid 
          title="Mais vendidos" 
          subtitle="Os produtos que estão bombando na UltraShop" 
        />
        <ProductGrid 
          title="Baseado no seu histórico" 
          subtitle="Produtos selecionados especialmente para você" 
        />
      </main>

      <Footer />
    </div>
  )
}
