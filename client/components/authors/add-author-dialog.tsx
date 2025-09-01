"use client"
import { useState } from "react"
import type React from "react"

import { mutate } from "swr"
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
import { MUTATION_ADD_AUTHOR, QUERY_AUTHORS } from "@/lib/queries"

export function AddAuthorDialog({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: "", age: "" })

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.age) return
    setLoading(true)
    try {
      await gqlFetch({
        query: MUTATION_ADD_AUTHOR,
        variables: { name: form.name, age: Number(form.age) },
      })
      await mutate(QUERY_AUTHORS)
      setOpen(false)
      setForm({ name: "", age: "" })
    } catch (err) {
      console.error("[v0] add author error", err)
      alert((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className={className + " bg-[var(--brand)] hover:bg-teal-700 text-white"}>Add Author</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a new Author</DialogTitle>
          <DialogDescription>Enter the author’s name and age.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="a-name">Name</Label>
            <Input id="a-name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="a-age">Age</Label>
            <Input
              id="a-age"
              type="number"
              min={0}
              value={form.age}
              onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))}
            />
          </div>
          <Button type="submit" disabled={loading} className="bg-[var(--brand)] hover:bg-teal-700 text-white">
            {loading ? "Adding..." : "Add Author"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
