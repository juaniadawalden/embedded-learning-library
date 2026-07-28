"use client";

import { useMemo, useState } from "react";
import type { Book } from "@/lib/content";
import { BookCard } from "@/components/book-card";

export function LibraryGrid({ books, clientSlug }: { books: Book[]; clientSlug: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(books.map((b) => b.category))),
    [books]
  );

  const filtered = books.filter((b) => {
    const matchesQuery =
      query.trim().length === 0 ||
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = !category || b.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search titles or authors…"
          className="w-full rounded-md border border-rule bg-transparent px-3.5 py-2 text-sm outline-none placeholder:text-ink/40 focus:border-brand sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory(null)}
            className={`rounded-full px-3 py-1 text-xs transition ${
              category === null
                ? "bg-brand text-white"
                : "border border-rule text-ink/60 hover:border-brand hover:text-brand"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3 py-1 text-xs transition ${
                category === c
                  ? "bg-brand text-white"
                  : "border border-rule text-ink/60 hover:border-brand hover:text-brand"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-ink/50">
          Nothing matches "{query}" yet — try a different title or author.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 md:grid-cols-4">
          {filtered.map((book) => (
            <BookCard key={book.slug} book={book} clientSlug={clientSlug} />
          ))}
        </div>
      )}
    </div>
  );
}
