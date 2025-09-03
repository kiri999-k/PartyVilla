"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import { ShoppingCart } from "lucide-react"

export function CartButton() {
  const { count } = useCart()

  return (
    <Button asChild size="sm" className="bg-primary text-primary-foreground hover:opacity-90 flex items-center">
      <Link href="/cart" aria-label={`Cart with ${count} item${count === 1 ? "" : "s"}`}>
        <ShoppingCart className="h-4 w-4 mr-1.5 sm:mr-2" />
        <span className="hidden xs:inline">Cart</span>
        {count > 0 && (
          <span className="ml-1 text-xs font-semibold bg-white text-primary rounded-full px-1.5 py-0.5 min-w-5 inline-flex items-center justify-center">
            {count}
          </span>
        )}
      </Link>
    </Button>
  )
}
