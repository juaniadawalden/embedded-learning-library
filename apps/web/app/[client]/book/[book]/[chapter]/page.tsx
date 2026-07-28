import { notFound } from "next/navigation";
import { getBook, getBookChaptersWithHtml, getChapterHtml, getClient } from "@/lib/content";
import { ReaderShell } from "@/components/reader-shell";

export default async function ChapterPage({
  params
}: {
  params: Promise<{ client: string; book: string; chapter: string }>;
}) {
  const { client: clientSlug, book: bookSlug, chapter: chapterSlug } = await params;
  const client = getClient(clientSlug);
  const book = getBook(bookSlug);
  if (!client || !book) return notFound();

  const chapterIndex = book.chapters.findIndex((c) => c.slug === chapterSlug);
  if (chapterIndex === -1) return notFound();

  const html = getChapterHtml(bookSlug, chapterSlug);
  const allChapters = getBookChaptersWithHtml(bookSlug);

  return (
    <ReaderShell
      clientSlug={clientSlug}
      clientName={client.name}
      book={book}
      chapterIndex={chapterIndex}
      html={html}
      allChapters={allChapters}
    />
  );
}
