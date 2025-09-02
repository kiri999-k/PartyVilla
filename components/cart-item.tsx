"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useCart, type CartItem as ICartItem } from "@/hooks/use-cart"
import { cn } from "@/lib/utils"

export function CartItem({ item }: { item: ICartItem }) {
  const { setQuantity, removeItem } = useCart()

  return (
    <Card className="overflow-hidden">
      <CardContent className="flex items-center gap-4 p-4">
        <div className="h-16 w-16 overflow-hidden rounded border border-border">
          {item.img ? (
            <Image
              src={item.img || "/placeholder.svg"}
              alt={item.name}
              width={64}
              height={64}
              className="h-16 w-16 object-cover"
            />
          ) : (
            <img src="/diverse-products-still-life.png" alt={item.name} className="h-16 w-16 object-cover" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-medium">{item.name}</p>
              {item.variant ? <p className="text-xs text-muted-foreground">Variant: {item.variant}</p> : null}
            </div>
            <p className="text-sm font-semibold">${(item.price * item.qty).toFixed(2)}</p>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <label htmlFor={`qty-${item.id}`} className="sr-only">
              Quantity for {item.name}
            </label>
            <Input
              id={`qty-${item.id}`}
              type="number"
              min={1}
              value={item.qty}
              onChange={(e) => {
                const next = Number.parseInt(e.target.value || "1", 10)
                setQuantity(item.id, Number.isFinite(next) && next > 0 ? next : 1, item.variant)
              }}
              className={cn("h-9 w-20")}
            />
            <Button
              variant="ghost"
              className="text-destructive hover:text-destructive"
              onClick={() => removeItem(item.id, item.variant)}
              aria-label={`Remove ${item.name} from cart`}
            >
              Remove
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
