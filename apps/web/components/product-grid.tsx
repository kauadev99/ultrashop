import { ProductCard } from "@/components/product-card"

const products = [
  {
    id: "7",
    name: "Cadeira Gamer Ergonômica Premium RGB",
    image: "/products/chair.jpg",
    price: 1299,
    originalPrice: 2199,
    discount: 41,
    rating: 4.6,
    reviews: 892,
    sold: 456,
    cashback: 5,
    freeShipping: true,
  },
  {
    id: "8",
    name: "Smart TV Samsung 65\" 4K Neo QLED",
    image: "/products/tv.jpg",
    price: 4999,
    originalPrice: 6999,
    discount: 29,
    rating: 4.8,
    reviews: 1234,
    sold: 789,
    cashback: 8,
    freeShipping: true,
  },
  {
    id: "9",
    name: "Câmera Canon EOS R6 Mark II",
    image: "/products/camera.jpg",
    price: 12999,
    originalPrice: 15999,
    discount: 19,
    rating: 4.9,
    reviews: 234,
    sold: 89,
    cashback: 10,
    freeShipping: true,
  },
  {
    id: "10",
    name: "Drone DJI Mavic 3 Pro",
    image: "/products/drone.jpg",
    price: 14999,
    originalPrice: 18999,
    discount: 21,
    rating: 4.9,
    reviews: 567,
    sold: 234,
    cashback: 12,
    freeShipping: true,
  },
  {
    id: "11",
    name: "Teclado Mecânico Razer BlackWidow V4",
    image: "/products/keyboard.jpg",
    price: 899,
    originalPrice: 1299,
    discount: 31,
    rating: 4.7,
    reviews: 1567,
    sold: 892,
    cashback: 6,
    freeShipping: true,
  },
  {
    id: "12",
    name: "Monitor LG UltraWide 34\" Curvo",
    image: "/products/monitor.jpg",
    price: 2499,
    originalPrice: 3499,
    discount: 29,
    rating: 4.8,
    reviews: 678,
    sold: 345,
    cashback: 7,
    freeShipping: true,
  },
  {
    id: "13",
    name: "Robot Aspirador iRobot Roomba j7+",
    image: "/products/roomba.jpg",
    price: 3999,
    originalPrice: 5499,
    discount: 27,
    rating: 4.6,
    reviews: 890,
    sold: 567,
    cashback: 8,
    freeShipping: true,
  },
  {
    id: "14",
    name: "Kindle Paperwhite Signature Edition",
    image: "/products/kindle.jpg",
    price: 749,
    originalPrice: 999,
    discount: 25,
    rating: 4.9,
    reviews: 2345,
    sold: 1890,
    cashback: 5,
    freeShipping: true,
  },
]

interface ProductGridProps {
  title: string
  subtitle?: string
}

export function ProductGrid({ title, subtitle }: ProductGridProps) {
  return (
    <section className="py-6 md:py-10">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">{title}</h2>
          {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
