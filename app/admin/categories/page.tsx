import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CATEGORIES, PRODUCTS } from "@/lib/mock-data"

export default function AdminCategoriesPage() {
  const rows = CATEGORIES.map((c) => ({
    name: c.name,
    slug: c.slug,
    count: PRODUCTS.filter((p) => p.category === c.slug).length,
  }))

  return (
    <main className="space-y-6">
      <header>
        <h1 className="text-pretty text-2xl font-semibold md:text-3xl">Categories</h1>
        <p className="text-sm text-muted-foreground">Manage product categories and counts.</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Categories</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead className="text-right">Products</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.slug}>
                  <TableCell className="font-medium">{r.name}</TableCell>
                  <TableCell>{r.slug}</TableCell>
                  <TableCell className="text-right">{r.count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  )
}
