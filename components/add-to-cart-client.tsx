"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"

export function AddToCartClient({
  id,
  name,
  price,
  img,
  variantOptions,
}: {
  id: string
  name: string
  price: number
  img: string
  variantOptions?: string[]
}) {
  const { addItem } = useCart()
  const [variant, setVariant] = useState<string | undefined>(variantOptions?.[0])
  const [qty, setQty] = useState(1)

  function onAdd() {
    addItem({ id, name, price, img, variant }, qty)
  }

  return (
    <div className="space-y-3">
      {variantOptions && variantOptions.length > 0 && (
        <div className="flex flex-col gap-1">
          <label htmlFor="variant" className="text-sm font-medium">
            Variant
          </label>
          <select
            id="variant"
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
            className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          >
            {variantOptions.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex items-center gap-2">
        <label htmlFor="qty" className="sr-only">
          Quantity
        </label>
        <input
          id="qty"
          type="number"
          min={1}
          value={qty}
          onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
          className="w-20 rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
        <Button onClick={onAdd} className="bg-primary text-primary-foreground hover:opacity-90">
          Add to Cart
        </Button>
      </div>
    </div>
  )
}
