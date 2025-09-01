"use client"

import { Shell } from "@/components/shell"
import useSWR from "swr"
import { gqlFetch } from "@/lib/graphql"
import { QUERY_AUTHORS, QUERY_BOOKS } from "@/lib/queries"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AddBookDialog } from "@/components/books/add-book-dialog"
import { AddAuthorDialog } from "@/components/authors/add-author-dialog"

type BooksResp = { books: { id: string }[] }
type AuthorsResp = { authors: { id: string }[] }

export default function Page() {
  const { data: books } = useSWR<BooksResp>(QUERY_BOOKS, () => gqlFetch({ query: QUERY_BOOKS }))
  const { data: authors } = useSWR<AuthorsResp>(QUERY_AUTHORS, () => gqlFetch({ query: QUERY_AUTHORS }))

  return (
    <Shell title="Dashboard" description="Overview of your library data. Add new items quickly.">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Books</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold text-neutral-900">{books?.books?.length ?? 0}</p>
            <p className="text-sm text-neutral-600">tracked in your database</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Authors</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-semibold text-neutral-900">{authors?.authors?.length ?? 0}</p>
            <p className="text-sm text-neutral-600">contributors in your catalog</p>
          </CardContent>
        </Card>
        <Card className="border-brand/30">
          <CardHeader>
            <CardTitle className="text-neutral-900">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2">
            <AddBookDialog />
            <AddAuthorDialog />
          </CardContent>
        </Card>
      </div>
    </Shell>
  )
}
