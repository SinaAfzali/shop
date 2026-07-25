import Box from "@mui/material/Box";
import BookCard from "@/features/books/components/BookCard";
import type { Book } from "@/types/book";

type BookGridProps = {
  books: Book[];
};

export default function BookGrid({ books }: BookGridProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" },
        gap: 2.5,
      }}
    >
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </Box>
  );
}
