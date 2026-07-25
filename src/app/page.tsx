import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import BookGrid from "@/features/books/components/BookGrid";
import HomeHero from "@/features/books/components/HomeHero";
import { getBooks, getFeaturedBooks } from "@/services/book-service";

export default async function Home() {
  const [books, featuredBooks] = await Promise.all([
    getBooks(),
    getFeaturedBooks(),
  ]);

  return (
    <Box component="main">
      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 10 } }}>
        <HomeHero />

        <Box id="books" sx={{ display: "grid", gap: 3.5, scrollMarginTop: 24 }}>
          <Box sx={{ display: "grid", gap: 1 }}>
            <Typography variant="h2">قفسه منتخب امروز</Typography>
            <Typography
              color="text.secondary"
              sx={{ maxWidth: 720, lineHeight: 1.9 }}
            >
              خرید را پیچیده نکرده‌ایم؛ کتاب را انتخاب کنید، جزئیاتش را ببینید و
              مستقیم به سبد خرید اضافه کنید.
            </Typography>
          </Box>
          <BookGrid books={featuredBooks.length > 0 ? featuredBooks : books} />
        </Box>
      </Container>
    </Box>
  );
}
