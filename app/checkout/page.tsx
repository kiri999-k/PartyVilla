import type React from "react"
import Link from "next/link"
import { OrderSummary } from "@/components/order-summary"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useCart } from "@/hooks/use-cart"

// Client-side checkout form and actions
function CheckoutClient() {
  "use client"
  const router = useRouter()
  const { items, clear } = useCart()

  if (items.length === 0) {
    return (
      <div className="space-y-4 rounded-lg border border-border bg-card p-6 text-center">
        <h2 className="text-pretty text-xl font-semibold md:text-2xl">Your cart is empty</h2>
        <Button onClick={() => router.push("/")} className="bg-primary text-primary-foreground hover:opacity-90">
          Continue Shopping
        </Button>
      </div>
    )
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // In a real app, submit to backend. Here, simulate success:
    clear()
    router.push("/?order=success")
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <section className="md:col-span-2">
        <form onSubmit={onSubmit} className="space-y-4 rounded-lg border border-border bg-card p-4 md:p-6">
          <h2 className="text-lg font-semibold">Shipping Address</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label htmlFor="fullName" className="text-sm font-medium">
                Full Name
              </label>
              <input
                id="fullName"
                required
                placeholder="John Doe"
                className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="phone" className="text-sm font-medium">
                Phone
              </label>
              <input
                id="phone"
                type="tel"
                required
                placeholder="+91 98765 43210"
                className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="address1" className="text-sm font-medium">
              Address
            </label>
            <input
              id="address1"
              required
              placeholder="House no, Street, Area"
              className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div className="flex flex-col gap-1">
              <label htmlFor="city" className="text-sm font-medium">
                City
              </label>
              <input
                id="city"
                required
                placeholder="Mumbai"
                className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="state" className="text-sm font-medium">
                State
              </label>
              <input
                id="state"
                required
                placeholder="Maharashtra"
                className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="pincode" className="text-sm font-medium">
                Pincode
              </label>
              <input
                id="pincode"
                required
                inputMode="numeric"
                pattern="[0-9]{6}"
                placeholder="400001"
                className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium">Payment Method</h3>
            <div className="grid gap-2 md:grid-cols-3">
              <label className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-background p-2 text-sm">
                <input type="radio" name="payment" defaultChecked value="cod" />
                Cash on Delivery
              </label>
              <label className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-background p-2 text-sm opacity-70">
                <input type="radio" name="payment" value="upi" disabled />
                UPI (coming soon)
              </label>
              <label className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-background p-2 text-sm opacity-70">
                <input type="radio" name="payment" value="card" disabled />
                Card (coming soon)
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button type="submit" className="bg-primary text-primary-foreground hover:opacity-90">
              Place Order
            </Button>
          </div>
        </form>
      </section>

      <aside className="md:col-span-1">
        <OrderSummary ctaTo="/checkout" ctaLabel="Proceed to Payment" />
      </aside>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:space-y-8 md:py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/cart" className="hover:underline">
              Cart
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            Checkout
          </li>
        </ol>
      </nav>

      <h1 className="text-pretty text-2xl font-semibold md:text-3xl">Checkout</h1>
      {/* @ts-expect-error RSC/Client boundary */}
      <CheckoutClient />
    </main>
  )
}
