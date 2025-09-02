"use client"

import useSWR from "swr"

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
  const count = items.reduce((n, it) => n + (it.qty || 0), 0)
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0)

  function setCart(next: CartItem[]) {
    writeCart(next)
    void mutate(next, false)
  }

  function addItem(newItem: Omit<CartItem, "qty">, qty = 1) {
    const next = [...items]
    const idx = next.findIndex((i) => i.id === newItem.id && i.variant === newItem.variant)
    if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + qty }
    else next.push({ ...newItem, qty })
    setCart(next)
  }

  function removeItem(id: string, variant?: string) {
    const next = items.filter((i) => !(i.id === id && i.variant === variant))
    setCart(next)
  }

  function setQuantity(id: string, qty: number, variant?: string) {
    const next = items.map((i) => (i.id === id && i.variant === variant ? { ...i, qty } : i)).filter((i) => i.qty > 0)
    setCart(next)
  }

  function clear() {
    setCart([])
  }

  return { items, count, subtotal, addItem, removeItem, setQuantity, clear }
}
