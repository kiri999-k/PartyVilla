import { AdminMetricCard } from "@/components/admin-metric-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getRecentOrders, getStatusColor } from "@/lib/mock-orders"
import { PRODUCTS } from "@/lib/mock-data"
import { formatCurrency } from "@/lib/currency"

export default function AdminDashboardPage() {
  const orders = getRecentOrders(5)
  const totalProducts = PRODUCTS.length
  const monthlySales = orders.reduce((s, o) => s + o.total, 0)
  const pending = orders.filter((o) => o.status === "Pending").length

  return (
    <main className="space-y-6">
      <header className="space-y-1">
        <h1 className="text-pretty text-2xl font-semibold md:text-3xl">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">Quick overview of key metrics and recent orders.</p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AdminMetricCard title="Products" value={`${totalProducts}`} sub="Total active products" />
        <AdminMetricCard title="Monthly Sales" value={formatCurrency(monthlySales)} sub="From recent orders" />
        <AdminMetricCard title="Pending Orders" value={`${pending}`} />
        <AdminMetricCard title="Conversion" value="2.4%" sub="Demo metric" />
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="font-medium">{o.id}</TableCell>
                    <TableCell>{o.customer}</TableCell>
                    <TableCell>{new Date(o.date).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">{formatCurrency(o.total)}</TableCell>
                    <TableCell>
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-xs ${getStatusColor(o.status)}`}>
                        {o.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
