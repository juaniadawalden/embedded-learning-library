import Link from "next/link";
import type { Book } from "@/lib/content";

export function BookCard({ book, clientSlug }: { book: Book; clientSlug: string }) {
  return (
    <Link
      href={`/${clientSlug}/book/${book.slug}`}
      className="group flex flex-col gap-3 animate-fade-up"
    >
      <div
        className="relative flex aspect-[3/4] items-end overflow-hidden rounded-sm p-4 transition-transform duration-300 group-hover:-translate-y-1"
        style={{
          backgroundColor: book.cover,
          backgroundImage:
            "linear-gradient(160deg, rgba(255,255,255,0.14), rgba(0,0,0,0.18))"
        }}
      >
        <span
          className="absolute left-0 top-0 h-full w-[3px]"
          style={{ backgroundColor: "rgba(0,0,0,0.25)" }}
          aria-hidden
        />
        <p className="font-display text-sm leading-snug text-white/95">{book.title}</p>
      </div>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/40">
          {book.category}
        </p>
        <p className="mt-0.5 font-display text-[15px] text-ink group-hover:text-brand">
          {book.title}
        </p>
        <p className="text-sm text-ink/55">{book.author}</p>
      </div>
    </Link>
  );
}
