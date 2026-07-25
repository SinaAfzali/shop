import type { Book, BookRecord } from "@/types/book";

export function mapBookRecordToBook(record: BookRecord): Book {
  return {
    id: record.id,
    slug: record.slug,
    title: record.title,
    author: record.author,
    category: record.category,
    price: record.price,
    pages: record.pages,
    publisher: record.publisher,
    publishedAt: record.publishedAt,
    coverLabel: record.coverLabel,
    excerpt: record.excerpt,
    description: record.description,
    quote: record.quote,
    tags: record.tags,
    rating: record.rating,
    featured: record.featured,
  };
}
