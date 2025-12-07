"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ShoppingCart, User, LogOut, Home, Search } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export default function Navbar() {
  const [user, setUser] = useState(null)
  const { cartItems } = useCart()
  const router = useRouter()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("user")
    setUser(null)
    router.push("/")
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery)}`)
      setSearchOpen(false)
      setSearchQuery("")
    }
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold hover:opacity-80 transition">
            <Home size={28} />
            <span>ShopHub</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xs mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-primary-foreground text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-foreground hover:text-primary"
                >
                  <Search size={18} />
                </button>
              </div>
            </form>
          </div>

          {/* Right Navigation */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Mobile Search Toggle */}
            <button onClick={() => setSearchOpen(!searchOpen)} className="md:hidden hover:opacity-80 transition">
              <Search size={20} />
            </button>

            {!user ? (
              <>
                <Link
                  href="/auth/login"
                  className="flex items-center gap-2 hover:opacity-80 transition text-sm md:text-base"
                >
                  <User size={20} />
                  <span className="hidden sm:inline">Login</span>
                </Link>
                <Link
                  href="/auth/signup"
                  className="px-3 md:px-4 py-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition text-sm md:text-base"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 hover:opacity-80 transition text-sm md:text-base"
                >
                  <User size={20} />
                  <span className="hidden sm:inline text-truncate">{user.name}</span>
                </Link>
                <button onClick={handleLogout} className="hover:opacity-80 transition">
                  <LogOut size={20} />
                </button>
              </>
            )}

            <Link href="/cart" className="flex items-center gap-2 hover:opacity-80 transition relative">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {searchOpen && (
          <form onSubmit={handleSearch} className="mt-4 md:hidden">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-primary-foreground text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-foreground hover:text-primary"
              >
                <Search size={18} />
              </button>
            </div>
          </form>
        )}
      </div>
    </nav>
  )
}
