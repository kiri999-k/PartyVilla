"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [active, setActive] = useState(0)
  const main = images[active] || "/diverse-products-still-life.png"

  return (
    <div className="w-full">
      <div className="rounded-lg border border-border">
        <img src={main || "/placeholder.svg"} alt={alt} className="h-auto w-full rounded-lg object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {images.map((src, idx) => (
            <button
              key={src + idx}
              type="button"
              onClick={() => setActive(idx)}
              className={cn(
                "overflow-hidden rounded-md border border-border transition-transform",
                idx === active ? "ring-2 ring-ring" : "hover:scale-[1.02]",
              )}
              aria-label={`Show image ${idx + 1}`}
            >
              <img
                src={src || "/placeholder.svg"}
                alt={`${alt} thumbnail ${idx + 1}`}
                className="h-16 w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
