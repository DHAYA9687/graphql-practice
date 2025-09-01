"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/books", label: "Books" },
  { href: "/authors", label: "Authors" },
]

export function AppHeader() {
  const pathname = usePathname()
  return (
    <header className="w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div aria-hidden className="h-6 w-6 rounded bg-[var(--brand)]" />
            <span className="font-semibold text-neutral-900">Library Admin</span>
          </Link>
          <nav className="hidden gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded px-3 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900",
                  pathname === l.href && "text-neutral-900 underline decoration-[var(--brand)] underline-offset-4",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button className="hidden md:inline-flex bg-[var(--brand)] hover:bg-teal-700 text-white">New</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
