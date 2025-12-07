"use client"

import { useEffect } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import { AlertCircle, Home } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[v0] Error caught:", error)
  }, [error])

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <AlertCircle size={64} className="mx-auto text-destructive mb-6" />
          <h1 className="text-3xl font-bold text-card-foreground mb-2">Something Went Wrong</h1>
          <p className="text-muted-foreground mb-8">An unexpected error occurred. Please try again.</p>
          <div className="flex gap-4">
            <button
              onClick={reset}
              className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="flex-1 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition flex items-center justify-center gap-2"
            >
              <Home size={20} />
              Home
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
