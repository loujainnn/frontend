"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { LogOut, Package, UserIcon, Mail, MapPin } from "lucide-react"
import Navbar from "@/components/navbar"

interface Order {
  id: string
  date: string
  items: Array<{ id: string; name: string; price: number; quantity: number }>
  total: number
  shippingInfo: {
    name: string
    email: string
    phone: string
    address: string
    city: string
    state: string
    zipCode: string
  }
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [isClient, setIsClient] = useState(false)
  const [activeTab, setActiveTab] = useState<"profile" | "orders">("profile")

  useEffect(() => {
    setIsClient(true)
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      router.push("/auth/login")
      return
    }

    setUser(JSON.parse(storedUser))

    const storedOrders = localStorage.getItem("orders")
    if (storedOrders) {
      setOrders(JSON.parse(storedOrders))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  if (!isClient || !user) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-background flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary rounded-lg p-8 mb-8 text-primary-foreground">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2">Welcome, {user.name}!</h1>
                <p className="text-primary-foreground/90">Manage your account and orders</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-border">
            <button
              onClick={() => setActiveTab("profile")}
              className={`pb-4 px-4 font-semibold transition ${
                activeTab === "profile"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="flex items-center gap-2">
                <UserIcon size={20} />
                Profile
              </div>
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`pb-4 px-4 font-semibold transition ${
                activeTab === "orders"
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="flex items-center gap-2">
                <Package size={20} />
                Orders ({orders.length})
              </div>
            </button>
          </div>

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Account Info */}
              <div className="bg-card rounded-lg border border-border p-8">
                <h2 className="text-2xl font-bold mb-6 text-card-foreground">Account Information</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Full Name</label>
                    <div className="flex items-center gap-2 text-lg text-card-foreground">
                      <UserIcon size={20} className="text-primary" />
                      <span>{user.name}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Email Address</label>
                    <div className="flex items-center gap-2 text-lg text-card-foreground">
                      <Mail size={20} className="text-primary" />
                      <span>{user.email}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Member Since</label>
                    <p className="text-lg text-card-foreground">{new Date().toLocaleDateString()}</p>
                  </div>

                  <button className="w-full mt-6 border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition">
                    Edit Profile
                  </button>
                </div>
              </div>

              {/* Account Stats */}
              <div className="space-y-6">
                <div className="bg-card rounded-lg border border-border p-6">
                  <h3 className="text-xl font-bold mb-4 text-card-foreground">Account Stats</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total Orders</span>
                      <span className="text-2xl font-bold text-primary">{orders.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total Spent</span>
                      <span className="text-2xl font-bold text-primary">
                        ${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-accent/10 rounded-lg border border-accent p-6">
                  <h3 className="text-xl font-bold mb-4 text-card-foreground">Loyalty Benefits</h3>
                  <p className="text-muted-foreground mb-4">
                    Earn points on every purchase and redeem them for discounts!
                  </p>
                  <div className="bg-background rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Points Earned</span>
                      <span className="font-bold text-primary">
                        {Math.floor(orders.reduce((sum, order) => sum + order.total, 0))}
                      </span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{
                          width: `${Math.min(
                            (Math.floor(orders.reduce((sum, order) => sum + order.total, 0)) % 100) * 100,
                            100,
                          )}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div>
              {orders.length === 0 ? (
                <div className="bg-card rounded-lg border border-border p-12 text-center">
                  <Package size={48} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-2xl font-bold text-card-foreground mb-2">No Orders Yet</h3>
                  <p className="text-muted-foreground mb-6">Start shopping to see your orders here.</p>
                  <button
                    onClick={() => router.push("/")}
                    className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-card rounded-lg border border-border p-6 hover:shadow-lg transition"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4 pb-4 border-b border-border">
                        <div>
                          <h3 className="text-lg font-bold text-card-foreground">{order.id}</h3>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Order Total</p>
                          <p className="text-2xl font-bold text-primary">${order.total.toFixed(2)}</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="font-semibold text-card-foreground mb-3">Items</h4>
                        <div className="space-y-2">
                          {order.items.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm text-card-foreground">
                              <span>
                                {item.name} x{item.quantity}
                              </span>
                              <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border">
                        <h4 className="font-semibold text-card-foreground mb-3">Shipping Address</h4>
                        <div className="flex items-start gap-2 text-sm text-muted-foreground">
                          <MapPin size={16} className="mt-1 flex-shrink-0" />
                          <div>
                            <p>{order.shippingInfo.name}</p>
                            <p>{order.shippingInfo.address}</p>
                            <p>
                              {order.shippingInfo.city}, {order.shippingInfo.state} {order.shippingInfo.zipCode}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-3">
                        <button className="flex-1 border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition">
                          View Details
                        </button>
                        <button className="flex-1 border-2 border-border text-muted-foreground py-2 rounded-lg font-semibold hover:bg-muted transition">
                          Reorder
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
