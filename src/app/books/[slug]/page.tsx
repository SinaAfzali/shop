import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import Box from "@mui/material/Box";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppButton from "@/components/ui/AppButton";
import AppCard from "@/components/ui/AppCard";
import AddToCartButton from "@/features/cart/components/AddToCartButton";
import BookCover from "@/features/books/components/BookCover";
import BookGrid from "@/features/books/components/BookGrid";
import { formatNumber, formatPrice } from "@/helpers/format";
import {
  getBookBySlug,
  getBooks,
  getRelatedBooks,
} from "@/services/book-service";

type BookDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const books = await getBooks();

  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: BookDetailsPageProps) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);

  if (!book) {
    return { title: "کتاب پیدا نشد" };
  }

  return {
    title: `${book.title} | کتاب‌خانه خیال`,
    description: book.excerpt,
  };
}

export default async function BookDetailsPage({
  params,
}: BookDetailsPageProps) {
  const { slug } = await params;
  const [book, relatedBooks] = await Promise.all([
    getBookBySlug(slug),
    getRelatedBooks(slug),
  ]);

  if (!book) {
    notFound();
  }

  return (
    <Box component="main">
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
        <Box sx={{ display: "grid", gap: { xs: 5, md: 8 } }}>
          <AppButton
            href="/"
            intent="quiet"
            startIcon={<ArrowForwardRoundedIcon />}
            sx={{ width: "fit-content" }}
          >
            بازگشت به قفسه‌ها
          </AppButton>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.1fr" },
              gap: { xs: 3, md: 5 },
              alignItems: "start",
            }}
          >
            <BookCover label={book.coverLabel} title={book.title} />

            <Box sx={{ display: "grid", gap: 2.5 }}>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                <Chip color="warning" label={book.category} />
                <Chip
                  variant="outlined"
                  label={`${formatNumber(book.pages)} صفحه`}
                />
                <Chip
                  variant="outlined"
                  label={`امتیاز ${formatNumber(book.rating)}`}
                />
              </Box>

              <Box>
                <Typography variant="h1">{book.title}</Typography>
                <Typography
                  color="text.secondary"
                  sx={{ mt: 1.5, fontSize: "1.1rem" }}
                >
                  {book.author}
                </Typography>
              </Box>

              <AppCard>
                <CardContent sx={{ p: 3 }}>
                  <Typography sx={{ lineHeight: 2.2, fontSize: "1.08rem" }}>
                    {book.description}
                  </Typography>
                  <Typography
                    sx={{
                      mt: 2.5,
                      p: 2,
                      borderRight: "4px solid",
                      borderColor: "warning.main",
                      bgcolor: "rgba(208, 154, 45, 0.1)",
                      borderRadius: 2,
                      fontWeight: 800,
                    }}
                  >
                    «{book.quote}»
                  </Typography>
                </CardContent>
              </AppCard>

              <Box sx={{ display: "grid", gap: 1 }}>
                <Typography sx={{ fontWeight: 950, fontSize: "1.5rem" }}>
                  {formatPrice(book.price)}
                </Typography>
                <Typography color="text.secondary">
                  {book.publisher} · {book.publishedAt}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 1.5,
                }}
              >
                <AddToCartButton book={book} size="large" fullWidth />
                <AppButton href="/cart" size="large" intent="quiet" fullWidth>
                  مشاهده سبد خرید
                </AppButton>
              </Box>
            </Box>
          </Box>

          {relatedBooks.length > 0 ? (
            <Box sx={{ display: "grid", gap: 3 }}>
              <Box>
                <Typography variant="h2">کتاب‌های هم‌حال‌وهوا</Typography>
                <Typography
                  color="text.secondary"
                  sx={{ mt: 1, lineHeight: 1.9 }}
                >
                  اگر این اثر را دوست دارید، این قفسه هم به حال‌وهوای شما نزدیک
                  است.
                </Typography>
              </Box>
              <BookGrid books={relatedBooks} />
            </Box>
          ) : null}

          <Link href="/">
            <Typography color="text.secondary" sx={{ textAlign: "center" }}>
              بازگشت به صفحه اصلی
            </Typography>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
