"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCart } from "@/hooks/use-cart"
import { formatCurrency } from "@/lib/currency"

export function OrderSummary({ ctaTo = "/checkout", ctaLabel = "Checkout" }: { ctaTo?: string; ctaLabel?: string }) {
  const { subtotal, items } = useCart()

  const shipping = items.length > 0 ? 3.99 : 0
  const total = subtotal + shipping

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Shipping</span>
          <span>{shipping === 0 ? "—" : formatCurrency(shipping)}</span>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3 font-semibold">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
        <Button asChild className="mt-2 w-full bg-primary text-primary-foreground hover:opacity-90">
          <Link href={ctaTo}>{ctaLabel}</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
