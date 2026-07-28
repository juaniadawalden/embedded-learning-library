"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Book } from "@/lib/content";

type ChapterWithHtml = { slug: string; title: string; html: string };

export function ReaderShell({
  clientSlug,
  clientName,
  book,
  chapterIndex,
  html,
  allChapters
}: {
  clientSlug: string;
  clientName: string;
  book: Book;
  chapterIndex: number;
  html: string;
  allChapters: ChapterWithHtml[];
}) {
  const router = useRouter();
  const articleRef = useRef<HTMLDivElement>(null);

  const [tocOpen, setTocOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [progress, setProgress] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const chapter = book.chapters[chapterIndex];
  const prevChapter = book.chapters[chapterIndex - 1];
  const nextChapter = book.chapters[chapterIndex + 1];

  const storageKey = `ell:${clientSlug}:${book.slug}`;
  const bookmarkKey = `${storageKey}:bookmarks`;

  // Restore dark-mode preference and bookmark state on mount.
  useEffect(() => {
    const savedTheme = localStorage.getItem("ell:theme");
    if (savedTheme === "dark") setDark(true);

    const bookmarks: string[] = JSON.parse(localStorage.getItem(bookmarkKey) || "[]");
    setBookmarked(bookmarks.includes(chapter.slug));

    // Automatic save of reading position.
    localStorage.setItem(storageKey, chapter.slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.slug]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("ell:theme", dark ? "dark" : "light");
  }, [dark]);

  // Reading progress indicator, based on scroll through the article.
  useEffect(() => {
    function onScroll() {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      setProgress(total > 0 ? scrolled / total : 1);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [chapter.slug]);

  function toggleBookmark() {
    const bookmarks: string[] = JSON.parse(localStorage.getItem(bookmarkKey) || "[]");
    const next = bookmarks.includes(chapter.slug)
      ? bookmarks.filter((s) => s !== chapter.slug)
      : [...bookmarks, chapter.slug];
    localStorage.setItem(bookmarkKey, JSON.stringify(next));
    setBookmarked(next.includes(chapter.slug));
  }

  const searchResults = useMemo(() => {
    if (query.trim().length < 2) return [];
    const q = query.toLowerCase();
    return allChapters
      .map((c) => {
        const text = c.html.replace(/<[^>]+>/g, " ");
        const idx = text.toLowerCase().indexOf(q);
        if (idx === -1) return null;
        const snippet = text.slice(Math.max(0, idx - 40), idx + 60).trim();
        return { slug: c.slug, title: c.title, snippet };
      })
      .filter(Boolean) as { slug: string; title: string; snippet: string }[];
  }, [query, allChapters]);

  function goTo(chapterSlug: string) {
    router.push(`/${clientSlug}/book/${book.slug}/${chapterSlug}`);
    setTocOpen(false);
    setSearchOpen(false);
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Progress ribbon — the signature element, echoing a physical bookmark ribbon */}
      <div className="fixed left-0 top-0 z-40 h-[3px] w-full bg-rule">
        <div
          className="h-full bg-brand transition-[width] duration-150"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <header className="sticky top-[3px] z-30 border-b border-rule bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3.5">
          <Link
            href={`/${clientSlug}/book/${book.slug}`}
            className="flex min-w-0 items-center gap-2 text-sm text-ink/60 hover:text-brand"
          >
            <span aria-hidden>←</span>
            <span className="truncate">{book.title}</span>
          </Link>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search this book"
              className="rounded-md px-2.5 py-1.5 text-sm text-ink/60 hover:bg-brand-quiet hover:text-brand"
            >
              Search
            </button>
            <button
              onClick={toggleBookmark}
              aria-label="Bookmark this chapter"
              className={`rounded-md px-2.5 py-1.5 text-sm hover:bg-brand-quiet ${
                bookmarked ? "text-brand" : "text-ink/60 hover:text-brand"
              }`}
            >
              {bookmarked ? "★ Saved" : "☆ Save"}
            </button>
            <button
              onClick={() => setDark((v) => !v)}
              aria-label="Toggle dark mode"
              className="rounded-md px-2.5 py-1.5 text-sm text-ink/60 hover:bg-brand-quiet hover:text-brand"
            >
              {dark ? "Light" : "Dark"}
            </button>
            <button
              onClick={() => setTocOpen((v) => !v)}
              aria-label="Table of contents"
              className="rounded-md px-2.5 py-1.5 text-sm text-ink/60 hover:bg-brand-quiet hover:text-brand"
            >
              Contents
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="mx-auto max-w-3xl px-6 pb-4">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search within ${book.title}…`}
              className="w-full rounded-md border border-rule bg-transparent px-3.5 py-2 text-sm outline-none focus:border-brand"
            />
            {searchResults.length > 0 && (
              <ul className="mt-2 max-h-56 overflow-y-auto rounded-md border border-rule">
                {searchResults.map((r) => (
                  <li key={r.slug}>
                    <button
                      onClick={() => goTo(r.slug)}
                      className="block w-full px-3.5 py-2.5 text-left text-sm hover:bg-brand-quiet"
                    >
                      <span className="font-medium text-brand">{r.title}</span>
                      <span className="ml-2 text-ink/50">…{r.snippet}…</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {query.trim().length >= 2 && searchResults.length === 0 && (
              <p className="mt-2 text-sm text-ink/45">No matches in this book.</p>
            )}
          </div>
        )}
      </header>

      {tocOpen && (
        <div className="mx-auto max-w-3xl border-b border-rule px-6 py-4">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40">
            Contents
          </p>
          <ol className="flex flex-col gap-1.5">
            {book.chapters.map((c, i) => (
              <li key={c.slug}>
                <button
                  onClick={() => goTo(c.slug)}
                  className={`text-left text-sm ${
                    i === chapterIndex ? "text-brand" : "text-ink/70 hover:text-brand"
                  }`}
                >
                  {i + 1}. {c.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}

      <main ref={articleRef} className="mx-auto max-w-3xl px-6 py-14">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40">
          Chapter {chapterIndex + 1} of {book.chapters.length}
        </p>
        <article
          className="book-copy max-w-prose"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <nav className="mt-16 flex items-center justify-between border-t border-rule pt-6 text-sm">
          {prevChapter ? (
            <button
              onClick={() => goTo(prevChapter.slug)}
              className="text-ink/60 hover:text-brand"
            >
              ◀ {prevChapter.title}
            </button>
          ) : (
            <span />
          )}
          <button
            onClick={() => setTocOpen(true)}
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40 hover:text-brand"
          >
            Contents
          </button>
          {nextChapter ? (
            <button
              onClick={() => goTo(nextChapter.slug)}
              className="text-right text-ink/60 hover:text-brand"
            >
              {nextChapter.title} ▶
            </button>
          ) : (
            <span />
          )}
        </nav>
      </main>
    </div>
  );
}
