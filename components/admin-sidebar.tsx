"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/categories", label: "Categories" },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="border-b border-border bg-card md:sticky md:top-[56px] md:h-[calc(100dvh-56px)] md:w-60 md:border-r">
      <nav className="flex gap-2 overflow-x-auto p-3 md:flex-col md:gap-1 md:overflow-visible">
        {links.map((l) => {
          const active = pathname === l.href
          return (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm transition-colors",
                active ? "bg-primary text-primary-foreground" : "hover:bg-muted",
              )}
            >
              {l.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
