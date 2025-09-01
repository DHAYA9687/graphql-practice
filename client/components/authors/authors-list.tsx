"use client"
import { useState } from "react"
import useSWR from "swr"
import { QUERY_AUTHORS } from "@/lib/queries"
import { gqlFetch } from "@/lib/graphql"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Book = { id: string; name: string; genre: string }
type Author = { id: string; name: string; age?: number; books?: Book[] }
type AuthorsResp = { authors: Author[] }

export function AuthorsList() {
  const { data, isLoading, error } = useSWR<AuthorsResp>(QUERY_AUTHORS, async () =>
    gqlFetch<AuthorsResp>({ query: QUERY_AUTHORS }),
  )

  const [openId, setOpenId] = useState<string | null>(null)

  if (isLoading) return <p className="text-sm text-gray-600">Loading authors…</p>
  if (error) return <p className="text-sm text-red-600">Failed to load: {(error as Error).message}</p>

  const authors = data?.authors ?? []

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Authors</CardTitle>
      </CardHeader>
      <CardContent>
        {authors.length === 0 ? (
          <p className="text-gray-600">No authors yet.</p>
        ) : (
          <ul className="divide-y">
            {authors.map((a) => {
              const count = a.books?.length ?? 0
              const isOpen = openId === a.id
              return (
                <li key={a.id} className="py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{a.name}</p>
                      <p className="text-sm text-gray-600">{a.age ? `${a.age} years old` : "—"}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-sm text-gray-600">
                        {count} {count === 1 ? "book" : "books"}
                      </div>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`author-${a.id}-books`}
                        onClick={() => setOpenId(isOpen ? null : a.id)}
                        className="text-sm text-teal-700 hover:text-teal-800 hover:underline focus:outline-none focus:ring-2 focus:ring-teal-600 rounded"
                      >
                        {isOpen ? "Hide books" : "Show books"}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div id={`author-${a.id}-books`} className="mt-3 pl-4 border-l border-gray-200">
                      {count === 0 ? (
                        <p className="text-sm text-gray-600">No books for this author yet.</p>
                      ) : (
                        <ul className="space-y-2">
                          {a.books!.map((b) => (
                            <li key={b.id} className="flex items-start justify-between gap-4">
                              <div>
                                <p className="font-medium text-gray-900">{b.name}</p>
                                <p className="text-sm text-gray-600">Genre: {b.genre}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
