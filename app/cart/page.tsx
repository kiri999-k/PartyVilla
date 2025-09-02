import Link from "next/link"
import { CartLineItem } from "@/components/cart-line-item"
import { OrderSummary } from "@/components/order-summary"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"

// Client wrapper to read cart (useCart is client-side)
function CartClient() {
  "use client"
  const { items, clear } = useCart()

  if (items.length === 0) {
    return (
      <div className="space-y-4 rounded-lg border border-border bg-card p-6 text-center">
        <h1 className="text-pretty text-xl font-semibold md:text-2xl">Your cart is empty</h1>
        <p className="text-sm text-muted-foreground">Browse our categories and start adding items to your cart.</p>
        <Button asChild className="bg-primary text-primary-foreground hover:opacity-90">
          <Link href="/">Continue Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <section className="md:col-span-2 space-y-3">
        {items.map((it) => (
          <CartLineItem key={`${it.id}-${it.variant ?? "default"}`} item={it} />
        ))}
        <div className="flex justify-end">
          <Button variant="ghost" size="sm" onClick={clear}>
            Clear Cart
          </Button>
        </div>
      </section>
      <aside className="md:col-span-1">
        <OrderSummary />
      </aside>
    </div>
  )
}

export default function CartPage() {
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
          <li aria-current="page" className="text-foreground">
            Cart
          </li>
        </ol>
      </nav>

      <h1 className="text-pretty text-2xl font-semibold md:text-3xl">Your Cart</h1>
      {/* @ts-expect-error RSC/Client boundary */}
      <CartClient />
    </main>
  )
}
