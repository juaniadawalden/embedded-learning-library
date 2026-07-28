import Link from "next/link";
import { getAllClientSlugs, getClient } from "@/lib/content";

export default function Home() {
  const slugs = getAllClientSlugs();

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-8 px-6 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
          Demo picker
        </p>
        <h1 className="mt-3 font-display text-3xl">Embedded Learning Library</h1>
        <p className="mt-3 text-ink/70">
          Pick a client configuration to see the same library and reader re-skin itself.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        {slugs.map((slug) => {
          const client = getClient(slug)!;
          return (
            <Link
              key={slug}
              href={`/${slug}`}
              className="rounded-md border border-rule px-5 py-3 text-sm transition hover:border-brand hover:text-brand"
              style={{ ["--hover" as string]: client.primaryColor }}
            >
              {client.name}
            </Link>
          );
        })}
      </div>
    </main>
  );
}
