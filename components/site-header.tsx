"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CartButton } from "./cart-button"
import { Menu, Search, X } from "lucide-react"
import { useState } from "react"

export function SiteHeader() {
  const pathname = usePathname()
  const onAuthPage = pathname?.startsWith("/auth")
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:gap-6 md:py-3.5">
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden flex items-center justify-center p-1 rounded-md"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
        
        {/* Brand */}
        <div className="flex items-center">
          <Link href="/" className="text-xl font-semibold tracking-tight whitespace-nowrap">
            PartyVilla
            <span className="sr-only">Home</span>
          </Link>
        </div>

        {/* Desktop Search */}
        <form 
          action="/search" 
          method="get" 
          role="search" 
          className="hidden md:flex w-full max-w-md items-center mx-4"
        >
          <label htmlFor="desktop-search" className="sr-only">
            Search products
          </label>
          <input
            id="desktop-search"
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
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Mobile Search Toggle */}
          <button 
            className="p-2 md:hidden"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label={isSearchOpen ? "Close search" : "Open search"}
          >
            <Search className="h-5 w-5" />
          </button>
          
          {!onAuthPage && (
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link href="/auth">Login</Link>
            </Button>
          )}
          <CartButton />
        </div>
      </div>
      
      {/* Mobile Search - Expandable */}
      {isSearchOpen && (
        <div className="px-4 py-2 border-t border-border md:hidden">
          <form action="/search" method="get" role="search" className="flex w-full items-center">
            <label htmlFor="mobile-search" className="sr-only">
              Search products
            </label>
            <input
              id="mobile-search"
              name="q"
              placeholder="Search products..."
              className={cn(
                "w-full min-w-0 rounded-full border border-border bg-background px-4 py-2 text-sm outline-none",
                "focus:ring-2 focus:ring-ring",
              )}
              autoFocus
              aria-label="Search products"
            />
          </form>
        </div>
      )}
      
      {/* Mobile Menu - Expandable */}
      {isMobileMenuOpen && (
        <div className="border-t border-border md:hidden">
          <nav className="flex flex-col py-2">
            <Link href="/" className="px-4 py-2 hover:bg-accent">
              Home
            </Link>
            <Link href="/category/balloons" className="px-4 py-2 hover:bg-accent">
              Balloons
            </Link>
            <Link href="/category/birthday-essentials" className="px-4 py-2 hover:bg-accent">
              Birthday Essentials
            </Link>
            <Link href="/category/gifts" className="px-4 py-2 hover:bg-accent">
              Gifts
            </Link>
            <Link href="/category/decorations" className="px-4 py-2 hover:bg-accent">
              Decorations
            </Link>
            <Link href="/category/special-occasions" className="px-4 py-2 hover:bg-accent">
              Special Occasions
            </Link>
            {!onAuthPage && (
              <Link href="/auth" className="px-4 py-2 hover:bg-accent">
                Login / Sign Up
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
