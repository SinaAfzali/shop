import { bookRecords } from "@/data/books";
import { mapBookRecordToBook } from "@/mappers/book-mapper";

export async function getBooks() {
  return bookRecords.map(mapBookRecordToBook);
}

export async function getFeaturedBooks() {
  const books = await getBooks();
  return books.filter((book) => book.featured);
}

export async function getBookBySlug(slug: string) {
  const record = bookRecords.find((book) => book.slug === slug);
  return record ? mapBookRecordToBook(record) : null;
}

export async function getRelatedBooks(slug: string) {
  const selected = await getBookBySlug(slug);

  if (!selected) {
    return [];
  }

  const books = await getBooks();

  return books
    .filter((book) => book.slug !== slug)
    .filter(
      (book) =>
        book.category === selected.category ||
        book.tags.some((tag) => selected.tags.includes(tag)),
    )
    .slice(0, 3);
}
