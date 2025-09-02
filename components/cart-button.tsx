"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"

export function CartButton() {
  const { count } = useCart()

  return (
    <Button asChild size="sm" className="bg-primary text-primary-foreground hover:opacity-90">
      <Link href="/cart" aria-label={`Cart with ${count} item${count === 1 ? "" : "s"}`}>
        Cart{count > 0 ? ` (${count})` : ""}
      </Link>
    </Button>
  )
}
