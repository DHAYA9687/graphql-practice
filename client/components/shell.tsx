"use client"
import type { ReactNode } from "react"
import { AppHeader } from "./app-header"

export function Shell({ children, title, description }: { children: ReactNode; title?: string; description?: string }) {
  return (
    <div className="min-h-dvh bg-neutral-50">
      <AppHeader />
      <main className="mx-auto max-w-6xl px-4 py-6">
        {title ? (
          <div className="mb-6">
            <h1 className="text-balance text-2xl font-semibold text-neutral-900">{title}</h1>
            {description ? <p className="mt-1 text-neutral-600">{description}</p> : null}
          </div>
        ) : null}
        {children}
      </main>
      <footer className="mt-10 border-t py-6">
        <div className="mx-auto max-w-6xl px-4 text-sm text-neutral-500">
          © {new Date().getFullYear()} Library Admin
        </div>
      </footer>
    </div>
  )
}
