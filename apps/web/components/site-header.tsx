import Link from "next/link";
import type { ClientBranding } from "@/lib/content";

export function SiteHeader({
  client,
  clientSlug
}: {
  client: ClientBranding;
  clientSlug: string;
}) {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link href={`/${clientSlug}`} className="flex items-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: "var(--ell-brand)" }}
            aria-hidden
          />
          <span className="font-display text-lg tracking-tight">{client.name}</span>
        </Link>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/40">
          Library
        </span>
      </div>
    </header>
  );
}
