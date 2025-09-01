// import type { NextFetchRequestConfig } from "next/server"

export const GRAPHQL_ENDPOINT = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "http://localhost:5000/graphql"

type GqlRequestOptions<V> = {
  query: string
  variables?: V
  cache?: RequestCache
  next?: any
}

export async function gqlFetch<TData, V = Record<string, unknown>>({
  query,
  variables,
  cache = "no-store",
  next,
}: GqlRequestOptions<V>): Promise<TData> {
  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ query, variables }),
    cache,
    next,
  })
  const json = await res.json()
  if (!res.ok || json.errors) {
    const message = json?.errors?.[0]?.message || res.statusText
    throw new Error(message)
  }
  return json.data as TData
}
