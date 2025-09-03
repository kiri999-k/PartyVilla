"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CartButton } from "./cart-button"

export function SiteHeader() {
  const pathname = usePathname()
  const onAuthPage = pathname?.startsWith("/auth")

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 md:gap-6 md:py-3.5">
        {/* Brand */}
        <div className="flex min-w-0 items-center">
          <Link href="/" className="shrink-0 text-xl font-semibold tracking-tight whitespace-nowrap mr-4">
            PartyVilla
            <span className="sr-only">Home</span>
          </Link>
        </div>

        {/* Search */}
        <form action="/search" method="get" role="search" className="flex w-full min-w-0 items-center">
          <label htmlFor="q" className="sr-only">
            Search products
          </label>
          <input
            id="q"
            name="q"
            placeholder="Search balloons, candles, gifts..."
            className={cn(
              "w-full min-w-0 rounded-full border border-border bg-background px-4 py-2 text-sm outline-none",
              "focus:ring-2 focus:ring-ring",
            )}
            aria-label="Search products"
          />
        </form>

        {/* Actions */}
        <nav aria-label="Primary" className="ml-auto flex items-center gap-2">
          {!onAuthPage && (
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="/auth">Login / Sign Up</Link>
            </Button>
          )}
          <CartButton />
        </nav>
      </div>
    </header>
  )
}
