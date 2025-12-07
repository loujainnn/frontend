"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, ShoppingCart, Heart } from "lucide-react"
import Navbar from "@/components/navbar"
import { products } from "@/lib/products"
import { useCart } from "@/lib/cart-context"

export default function ProductDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { addToCart } = useCart()
  const [product, setProduct] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)
  const [liked, setLiked] = useState(false)

  useEffect(() => {
    const foundProduct = products.find((p) => p.id === params.id)
    setProduct(foundProduct)
  }, [params.id])

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    router.push("/cart")
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <button onClick={() => router.back()} className="flex items-center gap-2 text-primary hover:underline mb-8">
            <ArrowLeft size={20} />
            Back to Products
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-card rounded-lg p-8 border border-border">
            {/* Product Image */}
            <div className="flex items-center justify-center bg-muted rounded-lg h-96">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">{product.category}</p>
                <h1 className="text-4xl font-bold text-card-foreground mb-2">{product.name}</h1>
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-lg text-muted-foreground">★ {product.rating}</span>
                  <span className="text-sm text-muted-foreground">
                    {product.inStock ? "✓ In Stock" : "Out of Stock"}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg leading-relaxed">{product.description}</p>

                <div className="mb-8">
                  <span className="text-5xl font-bold text-primary">${product.price}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium">Quantity:</label>
                  <div className="flex items-center gap-2 border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1 text-muted-foreground hover:bg-muted"
                    >
                      −
                    </button>
                    <span className="px-4 py-1 font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1 text-muted-foreground hover:bg-muted"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
                >
                  <ShoppingCart size={22} />
                  Add to Cart
                </button>

                <button
                  onClick={() => setLiked(!liked)}
                  className="w-full border-2 border-primary text-primary py-3 rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition flex items-center justify-center gap-2"
                >
                  <Heart size={22} fill={liked ? "currentColor" : "none"} />
                  {liked ? "Liked" : "Add to Wishlist"}
                </button>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-card-foreground">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products
                .filter((p) => p.category === product.category && p.id !== product.id)
                .slice(0, 3)
                .map((relatedProduct) => (
                  <div
                    key={relatedProduct.id}
                    onClick={() => router.push(`/products/${relatedProduct.id}`)}
                    className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition border border-border cursor-pointer"
                  >
                    <div className="relative h-48 bg-muted">
                      <img
                        src={relatedProduct.image || "/placeholder.svg"}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2 text-card-foreground">{relatedProduct.name}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">${relatedProduct.price}</span>
                        <span className="text-sm text-muted-foreground">★ {relatedProduct.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
