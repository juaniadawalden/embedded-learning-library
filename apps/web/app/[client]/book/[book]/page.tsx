import { notFound, redirect } from "next/navigation";
import { getBook } from "@/lib/content";

export default async function BookEntry({
  params
}: {
  params: Promise<{ client: string; book: string }>;
}) {
  const { client, book: bookSlug } = await params;
  const book = getBook(bookSlug);
  if (!book || book.chapters.length === 0) return notFound();

  redirect(`/${client}/book/${bookSlug}/${book.chapters[0].slug}`);
}
