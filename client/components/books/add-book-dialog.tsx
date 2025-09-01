"use client"
import { useState } from "react"
import type React from "react"

import useSWR, { mutate } from "swr"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { gqlFetch } from "@/lib/graphql"
import { MUTATION_ADD_BOOK, QUERY_AUTHORS, QUERY_BOOKS } from "@/lib/queries"
import { cn } from "@/lib/utils"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AddAuthorDialog } from "@/components/authors/add-author-dialog"

type Author = { id: string; name: string }
type AuthorsResp = { authors: Author[] }

export function AddBookDialog({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const { data } = useSWR<AuthorsResp>(QUERY_AUTHORS, async () => gqlFetch<AuthorsResp>({ query: QUERY_AUTHORS }))

  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: "", genre: "", authorId: "" })

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.genre || !form.authorId) return
    setLoading(true)
    try {
      await gqlFetch({
        query: MUTATION_ADD_BOOK,
        variables: { ...form, authorId: form.authorId },
      })
      await mutate(QUERY_BOOKS) // refresh books list
      setOpen(false)
      setForm({ name: "", genre: "", authorId: "" })
    } catch (err) {
      console.error("[v0] add book error", err)
      alert((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className={cn("bg-[var(--brand)] hover:bg-teal-700 text-white", className)}>Add Book</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a new Book</DialogTitle>
          <DialogDescription>Provide book details and pick an author.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="genre">Genre</Label>
            <Input id="genre" value={form.genre} onChange={(e) => setForm((f) => ({ ...f, genre: e.target.value }))} />
          </div>
          <div className="grid gap-2">
            <Label>Author</Label>
            {!data?.authors || data.authors.length === 0 ? (
              <div className="grid gap-2">
                <p className="text-sm text-gray-600">No authors found. Add an author to continue.</p>
                <AddAuthorDialog className="w-full" />
              </div>
            ) : (
              <Select value={form.authorId} onValueChange={(v) => setForm((f) => ({ ...f, authorId: v }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select author" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {data.authors.map((a) => (
                      <SelectItem key={a.id} value={a.id}>
                        {a.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          </div>
          <Button
            type="submit"
            disabled={loading || !form.name || !form.genre || !form.authorId}
            className="bg-[var(--brand)] hover:bg-teal-700 text-white"
          >
            {loading ? "Adding..." : "Add Book"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
