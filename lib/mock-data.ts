// Minimal mock data to power category listing and product pages.
// Keep IDs as strings for consistency with the cart.

export type Variant = { name: string }
export type Product = {
  id: string
  name: string
  price: number
  img: string
  imgAlt: string
  category: string // slug
  variants?: Variant[]
  description?: string
  images?: string[]
}

export const CATEGORIES: { slug: string; name: string }[] = [
  { slug: "balloons", name: "Balloons" },
  { slug: "birthday-essentials", name: "Birthday Essentials" },
  { slug: "gifts", name: "Gifts" },
  { slug: "decorations", name: "Decorations" },
  { slug: "special-occasions", name: "Special Occasions" },
]

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Gold Number Candle",
    price: 4.99,
    img: "/gold-number-candle.png",
    imgAlt: "Gold number candle",
    category: "birthday-essentials",
    variants: [{ name: "1" }, { name: "2" }, { name: "3" }],
    description:
      "Premium party essential from PartyVilla. Perfect for birthdays, anniversaries, and celebrations. High quality and great value.",
    images: ["/gold-number-candle.png"],
  },
  {
    id: "2",
    name: "Pastel Balloon Pack",
    price: 9.99,
    img: "/pastel-balloons-pack.png",
    imgAlt: "Pastel balloons pack",
    category: "balloons",
    variants: [{ name: "Blue" }, { name: "Pink" }, { name: "Green" }],
    description:
      "Premium party essential from PartyVilla. Perfect for birthdays, anniversaries, and celebrations. High quality and great value.",
    images: ["/pastel-balloons-pack.png"],
  },
  {
    id: "3",
    name: "Happy Birthday Banner",
    price: 7.49,
    img: "/happy-birthday-banner.png",
    imgAlt: "Happy birthday banner",
    category: "decorations",
    description:
      "Premium party essential from PartyVilla. Perfect for birthdays, anniversaries, and celebrations. High quality and great value.",
    images: ["/happy-birthday-banner.png"],
  },
  {
    id: "4",
    name: "Confetti Popper Set",
    price: 5.99,
    img: "/confetti-poppers.png",
    imgAlt: "Confetti poppers",
    category: "decorations",
    description:
      "Premium party essential from PartyVilla. Perfect for birthdays, anniversaries, and celebrations. High quality and great value.",
    images: ["/confetti-poppers.png"],
  },
  {
    id: "5",
    name: "Party Hat Set",
    price: 6.49,
    img: "/party-hats-set.png",
    imgAlt: "Party hats",
    category: "birthday-essentials",
    description:
      "Premium party essential from PartyVilla. Perfect for birthdays, anniversaries, and celebrations. High quality and great value.",
    images: ["/party-hats-set.png"],
  },
  {
    id: "6",
    name: "LED String Lights",
    price: 12.99,
    img: "/led-string-lights.png",
    imgAlt: "LED string lights",
    category: "decorations",
    description:
      "Premium party essential from PartyVilla. Perfect for birthdays, anniversaries, and celebrations. High quality and great value.",
    images: ["/led-string-lights.png"],
  },
]

export function getCategoryName(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? "Category"
}

export function filterProductsByCategory(
  slug: string,
  opts?: { q?: string; min?: number; max?: number; sort?: "relevance" | "price-asc" | "price-desc" },
) {
  const q = (opts?.q ?? "").toLowerCase().trim()
  const min = Number.isFinite(opts?.min) ? (opts?.min as number) : undefined
  const max = Number.isFinite(opts?.max) ? (opts?.max as number) : undefined

  let rows = PRODUCTS.filter((p) => p.category === slug)

  if (q) {
    rows = rows.filter((p) => p.name.toLowerCase().includes(q))
  }
  if (typeof min === "number") {
    rows = rows.filter((p) => p.price >= min)
  }
  if (typeof max === "number") {
    rows = rows.filter((p) => p.price <= max)
  }

  switch (opts?.sort) {
    case "price-asc":
      rows = rows.slice().sort((a, b) => a.price - b.price)
      break
    case "price-desc":
      rows = rows.slice().sort((a, b) => b.price - a.price)
      break
    default:
      // relevance: keep current order
      break
  }

  return rows
}

export function getProductById(id: string) {
  return PRODUCTS.find((p) => p.id === id)
}

export function getTrendingProducts(limit = 6) {
  return PRODUCTS.slice(0, Math.max(0, Math.min(limit, PRODUCTS.length)))
}
