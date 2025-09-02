import type { ReactNode } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[240px_1fr] md:gap-6">
        <AdminSidebar />
        <section className="py-4 md:py-6">{children}</section>
      </div>
    </div>
  )
}
