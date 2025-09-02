import Link from "next/link"
import { notFound } from "next/navigation"
import { ProductCard } from "@/components/product-card"
import { ProductGallery } from "@/components/product-gallery"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import { CATEGORIES, getProductById, filterProductsByCategory } from "@/lib/mock-data"
import { useState } from "react"

// Client interop for Add to Cart, variant, qty
function AddToCartClient({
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
  "use client"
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

type PageProps = { params: { id: string } }

export default function ProductPage({ params }: PageProps) {
  const product = getProductById(params.id)
  if (!product) return notFound()

  const related = filterProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 3)
  const variantOptions = product.variants?.map((v) => v.name)

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 md:py-8">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/category/${product.category}`} className="hover:underline">
              {CATEGORIES.find((c) => c.slug === product.category)?.name ?? "Category"}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Product */}
      <section className="grid gap-8 md:grid-cols-2">
        <ProductGallery images={product.images ?? [product.img]} alt={product.imgAlt} />

        <div className="space-y-5">
          <h1 className="text-pretty text-2xl font-semibold md:text-3xl">{product.name}</h1>
          <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>

          <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          {/* Add to Cart */}
          {/* Using a small client sub-component to manage variant/qty state */}
          {/* This keeps the page as an RSC and avoids useEffect fetching */}
          {/* eslint-disable-next-line react/jsx-pascal-case */}
          <AddToCartClient
            id={product.id}
            name={product.name}
            price={product.price}
            img={product.img}
            variantOptions={variantOptions}
          />
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-pretty text-xl font-semibold md:text-2xl">You might also like</h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={{ id: p.id, name: p.name, price: p.price, img: p.img, imgAlt: p.imgAlt }}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
