"use client"

import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import { ShoppingCart } from "lucide-react"

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  rating: number
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition border border-border">
      <div className="relative h-48 bg-muted">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
        <h3 className="font-semibold text-lg mb-2 text-card-foreground">
          <Link href={`/products/${product.id}`} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-primary">${product.price}</span>
          <span className="text-sm text-muted-foreground">★ {product.rating}</span>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-secondary text-secondary-foreground py-2 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  )
}
