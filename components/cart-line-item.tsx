"use client"

import { useCart, type CartItem } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/currency"

export function CartLineItem({ item }: { item: CartItem }) {
  const { setQuantity, removeItem } = useCart()

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border p-3">
      <img
        src={item.img || "/placeholder.svg?height=64&width=64&query=cart item"}
        alt={item.name}
        className="h-16 w-16 rounded-md object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{item.name}</p>
            {item.variant && <p className="text-xs text-muted-foreground">Variant: {item.variant}</p>}
          </div>
          <p className="shrink-0 text-sm font-semibold">{formatCurrency(item.price * item.qty)}</p>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <label className="sr-only" htmlFor={`qty-${item.id}-${item.variant ?? "default"}`}>
            Quantity
          </label>
          <input
            id={`qty-${item.id}-${item.variant ?? "default"}`}
            type="number"
            min={1}
            value={item.qty}
            onChange={(e) => {
              const v = Math.max(1, Number(e.target.value) || 1)
              setQuantity(item.id, v, item.variant)
            }}
            className="w-20 rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => removeItem(item.id, item.variant)}
            aria-label={`Remove ${item.name}`}
          >
            Remove
          </Button>
        </div>
      </div>
    </div>
  )
}
