"use client"

import { useEffect } from "react"
import useSWR from "swr"

import { PRODUCTS } from "@/lib/mock-data"

const CART_KEY = "partyvilla_cart"

export type CartItem = {
  id: string
  name: string
  price: number
  qty: number
  img?: string
  variant?: string
}

function readCart(): CartItem[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(CART_KEY)
    return raw ? (JSON.parse(raw) as CartItem[]) : []
  } catch {
    return []
  }
}

function writeCart(items: CartItem[]) {
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(items))
  } catch {
    // ignore write errors
  }
}

export function useCart() {
  const { data, mutate } = useSWR<CartItem[]>(CART_KEY, () => readCart(), {
    fallbackData: [],
    revalidateOnFocus: false,
  })

  const items = data ?? []
  // Sync cart items with current product prices
  const syncedItems = items.map((i: CartItem) => {
    const product = PRODUCTS.find((p) => p.id === i.id)
    return product ? { ...i, price: product.price } : i
  })

  useEffect(() => {
    if (JSON.stringify(syncedItems) !== JSON.stringify(items)) {
      setCart(syncedItems)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items])

  const count = syncedItems.reduce((n: number, it: CartItem) => n + (it.qty || 0), 0)
  const subtotal = syncedItems.reduce((s: number, it: CartItem) => s + it.price * it.qty, 0)

  function setCart(next: CartItem[]) {
    writeCart(next)
    void mutate(next, false)
  }

  function addItem(newItem: Omit<CartItem, "qty">, qty = 1) {
    const next = [...syncedItems]
    const idx = next.findIndex((i) => i.id === newItem.id && i.variant === newItem.variant)
    if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + qty }
    else next.push({ ...newItem, qty })
    setCart(next)
  }

  function removeItem(id: string, variant?: string) {
    const next = syncedItems.filter((i: CartItem) => !(i.id === id && i.variant === variant))
    setCart(next)
  }

  function setQuantity(id: string, qty: number, variant?: string) {
    const next = syncedItems.map((i: CartItem) => (i.id === id && i.variant === variant ? { ...i, qty } : i)).filter((i: CartItem) => i.qty > 0)
    setCart(next)
  }

  function clear() {
    setCart([])
  }

  return { items: syncedItems, count, subtotal, addItem, removeItem, setQuantity, clear }
}
