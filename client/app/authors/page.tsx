"use client"

import { Shell } from "@/components/shell"
import { AuthorsList } from "@/components/authors/authors-list"
import { AddAuthorDialog } from "@/components/authors/add-author-dialog"

export default function AuthorsPage() {
  return (
    <Shell title="Authors" description="Manage authors and their works.">
      <div className="mb-4 flex items-center justify-between">
        <div />
        <AddAuthorDialog />
      </div>
      <AuthorsList />
    </Shell>
  )
}
