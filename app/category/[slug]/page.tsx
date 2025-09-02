import Link from "next/link"

import { ProductCard } from "@/components/product-card"
import { getCategoryName, filterProductsByCategory } from "@/lib/mock-data"

type PageProps = {
  params: { slug: string }
  searchParams?: Record<string, string | string[] | undefined>
}

function toStringParam(v: unknown): string | undefined {
  if (typeof v === "string") return v
  if (Array.isArray(v)) return v[0]
  return undefined
}

export default function CategoryPage({ params, searchParams }: PageProps) {
  const slug = params.slug
  const q = toStringParam(searchParams?.q) || ""
  const sort = (toStringParam(searchParams?.sort) as "relevance" | "price-asc" | "price-desc") || "relevance"
  const min = Number(toStringParam(searchParams?.min) || "")
  const max = Number(toStringParam(searchParams?.max) || "")
  const minNum = Number.isFinite(min) ? min : undefined
  const maxNum = Number.isFinite(max) ? max : undefined

  const name = getCategoryName(slug)
  const products = filterProductsByCategory(slug, { q, min: minNum, max: maxNum, sort })

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:space-y-8 md:py-8">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {name}
          </li>
        </ol>
      </nav>

      {/* Heading + count */}
      <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
        <h1 className="text-pretty text-2xl font-semibold md:text-3xl">{name}</h1>
        <p className="text-sm text-muted-foreground">
          {products.length} item{products.length === 1 ? "" : "s"}
        </p>
      </div>

      {/* Filters */}
      <section aria-label="Filters" className="rounded-lg border border-border bg-card p-3 md:p-4">
        <form method="get" className="grid gap-3 md:grid-cols-4 md:items-end md:gap-4">
          {/* Search */}
          <div className="flex flex-col gap-1">
            <label htmlFor="q" className="text-sm font-medium">
              Search
            </label>
            <input
              id="q"
              name="q"
              defaultValue={q}
              placeholder={`Search ${name.toLowerCase()}...`}
              className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Min price */}
          <div className="flex flex-col gap-1">
            <label htmlFor="min" className="text-sm font-medium">
              Min price
            </label>
            <input
              id="min"
              name="min"
              type="number"
              min={0}
              step="0.01"
              defaultValue={Number.isFinite(min) ? String(min) : ""}
              className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Max price */}
          <div className="flex flex-col gap-1">
            <label htmlFor="max" className="text-sm font-medium">
              Max price
            </label>
            <input
              id="max"
              name="max"
              type="number"
              min={0}
              step="0.01"
              defaultValue={Number.isFinite(max) ? String(max) : ""}
              className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Sort */}
          <div className="flex flex-col gap-1">
            <label htmlFor="sort" className="text-sm font-medium">
              Sort by
            </label>
            <select
              id="sort"
              name="sort"
              defaultValue={sort}
              className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {/* Actions */}
          <div className="md:col-span-4">
            <button
              type="submit"
              className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 md:w-auto"
            >
              Apply
            </button>
            <Link
              href={`/category/${slug}`}
              className="ml-2 inline-block text-sm text-primary underline-offset-2 hover:underline"
            >
              Reset
            </Link>
          </div>
        </form>
      </section>

      {/* Results */}
      {products.length === 0 ? (
        <p className="text-sm text-muted-foreground">No products match your filters.</p>
      ) : (
        <section aria-label="Products">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {products.map((p) => (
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
