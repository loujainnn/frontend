import Link from "next/link"
import Navbar from "@/components/navbar"
import { Home } from "lucide-react"

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-3xl font-bold text-card-foreground mb-2">Page Not Found</h2>
          <p className="text-lg text-muted-foreground mb-8">Sorry, the page you're looking for doesn't exist.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
          >
            <Home size={20} />
            Back to Home
          </Link>
        </div>
      </main>
    </>
  )
}
