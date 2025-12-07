"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Navbar from "@/components/navbar"
import ProductGrid from "@/components/product-grid"
import Footer from "@/components/footer"

export default function Home() {
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const search = searchParams.get("search")
    if (search) {
      setSearchQuery(search)
    }
  }, [searchParams])

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-secondary py-12 md:py-20">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Premium Products Store</h1>
            <p className="text-lg text-primary-foreground/90 mb-8">Discover quality items at great prices</p>
          </div>
        </section>

        {/* Products Section */}
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold mb-8 text-foreground">Featured Products</h2>
          <ProductGrid searchQuery={searchQuery} />
        </section>
      </main>
      <Footer />
    </>
  )
}
