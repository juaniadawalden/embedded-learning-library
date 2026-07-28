import fs from "fs";
import path from "path";
import books from "@content/books.json";
import clients from "@branding/clients.json";

export type Book = {
  slug: string;
  title: string;
  author: string;
  category: string;
  cover: string;
  description: string;
  chapters: { slug: string; title: string }[];
};

export type ClientBranding = {
  name: string;
  logo: string;
  primaryColor: string;
  primaryColorQuiet: string;
  backgroundColor: string;
  inkColor: string;
  ruleColor: string;
  fontDisplay: string;
  fontSans: string;
};

const clientMap = clients as Record<string, ClientBranding>;
const bookList = books as Book[];

export function getClient(slug: string): ClientBranding | null {
  return clientMap[slug] ?? null;
}

export function getAllClientSlugs(): string[] {
  return Object.keys(clientMap);
}

export function getAllBooks(): Book[] {
  return bookList;
}

export function getBook(slug: string): Book | undefined {
  return bookList.find((b) => b.slug === slug);
}

export function getChapterHtml(bookSlug: string, chapterSlug: string): string {
  const filePath = path.join(
    process.cwd(),
    "..",
    "..",
    "packages",
    "content",
    bookSlug,
    `${chapterSlug}.html`
  );
  return fs.readFileSync(filePath, "utf-8");
}

export function getBookChaptersWithHtml(bookSlug: string) {
  const book = getBook(bookSlug);
  if (!book) return [];
  return book.chapters.map((c) => ({
    slug: c.slug,
    title: c.title,
    html: getChapterHtml(bookSlug, c.slug)
  }));
}
