"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import Link from "next/link"
import { formatCurrency } from "@/lib/currency"

type Product = {
  id: string | number
  name: string
  price: number
  img: string
  imgAlt: string
  variant?: string
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const { id, name, price, img, imgAlt, variant } = product

  function onAdd() {
    addItem(
      {
        id: String(id),
        name,
        price,
        img,
        variant,
      },
      1,
    )
  }

  return (
    <Card className="group h-full transition-shadow hover:shadow-md">
      <CardContent className="p-0">
        <Link href={`/product/${id}`}>
          <img
            src={img || "/placeholder.svg?height=192&width=320&query=product image"}
            alt={imgAlt}
            className="h-48 w-full rounded-t-lg object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
          />
        </Link>
      </CardContent>
      <CardHeader className="space-y-2 p-4">
        <Link href={`/product/${id}`} className="block">
          <CardTitle className="line-clamp-2 text-base hover:underline">{name}</CardTitle>
        </Link>
        <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2">
          <p aria-label={`Price ${formatCurrency(price)}`} className="font-medium">
            {formatCurrency(price)}
          </p>
          <Button
            size="sm"
            className="bg-primary text-primary-foreground hover:opacity-90 w-full xs:w-auto"
            aria-label={`Add ${name} to cart`}
            onClick={onAdd}
          >
            Add to Cart
          </Button>
        </div>
      </CardHeader>
    </Card>
  )
}
