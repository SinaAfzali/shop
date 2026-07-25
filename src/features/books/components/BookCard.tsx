import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import Box from "@mui/material/Box";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import AppButton from "@/components/ui/AppButton";
import AppCard from "@/components/ui/AppCard";
import AddToCartButton from "@/features/cart/components/AddToCartButton";
import BookCover from "@/features/books/components/BookCover";
import { formatPrice } from "@/helpers/format";
import { getBookDetailsHref } from "@/helpers/routes";
import type { Book } from "@/types/book";

type BookCardProps = {
  book: Book;
};

export default function BookCard({ book }: BookCardProps) {
  const detailsHref = getBookDetailsHref(book.slug);

  return (
    <AppCard>
      <CardContent sx={{ p: 2.25 }}>
        <Box sx={{ display: "grid", gap: 2 }}>
          <BookCover label={book.coverLabel} title={book.title} />
          <Box sx={{ display: "grid", gap: 1 }}>
            <Chip
              label={book.category}
              color="warning"
              size="small"
              sx={{ width: "fit-content" }}
            />
            <Link href={detailsHref}>
              <Typography
                variant="h5"
                sx={{ fontWeight: 900, lineHeight: 1.35 }}
              >
                {book.title}
              </Typography>
            </Link>
            <Typography color="text.secondary">{book.author}</Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
              {book.excerpt}
            </Typography>
            <Typography sx={{ fontWeight: 900 }}>
              {formatPrice(book.price)}
            </Typography>
          </Box>
          <Box
            sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.25 }}
          >
            <AddToCartButton book={book} fullWidth />
            <AppButton
              href={detailsHref}
              fullWidth
              variant="outlined"
              endIcon={<ArrowBackRoundedIcon />}
            >
              جزئیات
            </AppButton>
          </Box>
        </Box>
      </CardContent>
    </AppCard>
  );
}
