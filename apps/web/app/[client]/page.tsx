import { notFound } from "next/navigation";
import { getAllBooks, getClient } from "@/lib/content";
import { SiteHeader } from "@/components/site-header";
import { LibraryGrid } from "@/components/library-grid";

export default async function LibraryPage({
  params
}: {
  params: Promise<{ client: string }>;
}) {
  const { client: clientSlug } = await params;
  const client = getClient(clientSlug);
  if (!client) return notFound();

  const books = getAllBooks();

  return (
    <>
      <SiteHeader client={client} clientSlug={clientSlug} />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h1 className="font-display text-2xl">Library</h1>
            <p className="mt-1 text-sm text-ink/55">{books.length} titles available</p>
          </div>
        </div>
        <LibraryGrid books={books} clientSlug={clientSlug} />
      </main>
    </>
  );
}
