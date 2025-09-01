"use client"
import useSWR from "swr"
import { QUERY_BOOKS } from "@/lib/queries"
import { gqlFetch } from "@/lib/graphql"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import React from "react"

type Book = { id: string; name: string; genre?: string; author?: { id: string; name: string; age?: number } }
type BooksResp = { books: Book[] }

export function BooksTable() {
  const [openId, setOpenId] = useState<string | null>(null)

  const { data, isLoading, error } = useSWR<BooksResp>(QUERY_BOOKS, async () =>
    gqlFetch<BooksResp>({ query: QUERY_BOOKS }),
  )

  if (isLoading) return <p className="text-sm text-neutral-600">Loading books…</p>
  if (error) return <p className="text-sm text-red-600">Failed to load: {(error as Error).message}</p>

  const books = data?.books ?? []

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Books</CardTitle>
      </CardHeader>
      <CardContent>
        {books.length === 0 ? (
          <p className="text-neutral-600">No books yet.</p>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b text-neutral-500">
                <tr>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Genre</th>
                  <th className="py-2 pr-4">Author</th>
                </tr>
              </thead>
              <tbody>
                {books.map((b) => {
                  const isOpen = openId === b.id
                  return (
                    <React.Fragment key={b.id}>
                      <tr className="border-b last:border-0">
                        <td className="py-2 pr-4 font-medium text-neutral-900">{b.name}</td>
                        <td className="py-2 pr-4">{b.genre || "-"}</td>
                        <td className="py-2 pr-4">
                          {b.author?.name ? (
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              aria-controls={`book-${b.id}-author`}
                              onClick={() => setOpenId(isOpen ? null : b.id)}
                              className="rounded text-teal-700 hover:text-teal-800 hover:underline focus:outline-none focus:ring-2 focus:ring-teal-600"
                            >
                              {b.author.name}
                            </button>
                          ) : (
                            "-"
                          )}
                        </td>
                      </tr>

                      {isOpen && b.author && (
                        <tr>
                          <td colSpan={3} className="py-2">
                            <div
                              id={`book-${b.id}-author`}
                              className="mt-2 rounded-md border border-gray-200 bg-white p-3"
                            >
                              <p className="text-sm text-gray-700">
                                <span className="font-medium text-gray-900">Author:</span> {b.author.name}
                              </p>
                              <p className="text-sm text-gray-700">
                                <span className="font-medium text-gray-900">Age:</span> {b.author.age ?? "—"}
                              </p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
