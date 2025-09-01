"use client"

import { Shell } from "@/components/shell"
import { BooksTable } from "@/components/books/books-table"
import { AddBookDialog } from "@/components/books/add-book-dialog"

export default function BooksPage() {
  return (
    <Shell title="Books" description="Manage your book catalog.">
      <div className="mb-4 flex items-center justify-between">
        <div />
        <AddBookDialog />
      </div>
      <BooksTable />
    </Shell>
  )
}
