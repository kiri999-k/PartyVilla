export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled"

export type Order = {
  id: string
  customer: string
  date: string // ISO
  items: number
  total: number
  status: OrderStatus
}

export const ORDERS: Order[] = [
  { id: "PV-1001", customer: "Aarav Sharma", date: "2025-08-28T10:00:00Z", items: 3, total: 24.47, status: "Pending" },
  { id: "PV-1002", customer: "Isha Patel", date: "2025-08-27T15:20:00Z", items: 2, total: 17.98, status: "Processing" },
  { id: "PV-1003", customer: "Rahul Singh", date: "2025-08-26T09:12:00Z", items: 5, total: 49.95, status: "Shipped" },
  { id: "PV-1004", customer: "Neha Gupta", date: "2025-08-25T19:35:00Z", items: 1, total: 12.99, status: "Delivered" },
  { id: "PV-1005", customer: "Karan Mehta", date: "2025-08-24T08:50:00Z", items: 4, total: 31.46, status: "Cancelled" },
]

export function getRecentOrders(limit = 5) {
  return ORDERS.slice(0, limit)
}

export function getStatusColor(status: OrderStatus) {
  switch (status) {
    case "Pending":
      return "bg-muted text-foreground"
    case "Processing":
      return "bg-primary text-primary-foreground"
    case "Shipped":
      return "bg-secondary text-secondary-foreground"
    case "Delivered":
      return "bg-emerald-500 text-white"
    case "Cancelled":
      return "bg-destructive text-destructive-foreground"
  }
}
