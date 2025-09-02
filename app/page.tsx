import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CategoryShortcuts } from "@/components/category-shortcuts"
import { ProductCard } from "@/components/product-card"
import { getTrendingProducts } from "@/lib/mock-data"

export default function Page() {
  const categories = [
    { name: "Balloons", href: "/category/balloons", imgAlt: "Colorful balloons", img: "/balloons-assortment.png" },
    {
      name: "Birthday Essentials",
      href: "/category/birthday-essentials",
      imgAlt: "Birthday candles and hats",
      img: "/birthday-essentials.png",
    },
    { name: "Gifts", href: "/category/gifts", imgAlt: "Gift boxes and toys", img: "/gifts-and-keepsakes.png" },
    {
      name: "Decorations",
      href: "/category/decorations",
      imgAlt: "Party banners and ribbons",
      img: "/party-decorations.png",
    },
    {
      name: "Special Occasions",
      href: "/category/special-occasions",
      imgAlt: "Anniversary and wedding decor",
      img: "/special-occasions-party-decor.png",
    },
  ]

  const trending = getTrendingProducts(6)

  return (
    <main className="space-y-10 md:space-y-12">
      <CategoryShortcuts categories={categories} />

      {/* Hero */}
      <section className="relative overflow-hidden rounded-xl bg-card text-card-foreground">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16 md:py-20">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <h1 className="text-pretty text-4xl font-bold tracking-tight md:text-5xl">Welcome to PartyVilla</h1>
              <p className="text-muted-foreground text-base leading-relaxed md:text-lg">
                Your one-stop shop for balloons, birthday essentials, gifts, and festive decorations. Make every
                celebration memorable with our handpicked party supplies.
              </p>
              <div className="flex items-center gap-3">
                <Button asChild className="bg-primary text-primary-foreground hover:opacity-90">
                  <Link href="/shop">Shop Now</Link>
                </Button>
                <Button asChild variant="secondary" className="text-secondary-foreground">
                  <Link href="/categories">Browse Categories</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/festive-celebration-with-balloons-and-confetti.png"
                alt="Festive celebration with balloons and confetti"
                className="h-auto w-full rounded-lg border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-6xl px-4">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-pretty text-2xl font-semibold md:text-3xl">Featured Categories</h2>
          <Button asChild variant="link" className="text-primary">
            <Link href="/categories" aria-label="View all categories">
              View all
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => (
            <Link key={cat.name} href={cat.href} className="focus:outline-none">
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardContent className="p-0">
                  <img
                    src={cat.img || "/placeholder.svg?height=128&width=240&query=category"}
                    alt={cat.imgAlt}
                    className="h-32 w-full rounded-t-lg object-cover"
                  />
                </CardContent>
                <CardHeader className="p-4">
                  <CardTitle className="text-base">{cat.name}</CardTitle>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="mx-auto max-w-6xl px-4">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-pretty text-2xl font-semibold md:text-3xl">Trending Now</h2>
          <Button asChild variant="link" className="text-primary">
            <Link href="/shop" aria-label="View all products">
              View all
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  )
}
