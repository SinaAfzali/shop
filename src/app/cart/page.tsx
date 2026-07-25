import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CartPageContent from "@/features/cart/components/CartPageContent";

export default function CartPage() {
  return (
    <Box component="main">
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
        <Box sx={{ display: "grid", gap: 3 }}>
          <Box>
            <Typography variant="h2">سبد خرید</Typography>
            <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.9 }}>
              کتاب‌های انتخاب‌شده شما اینجاست. تعداد را تغییر دهید یا برای ادامه
              خرید آماده شوید.
            </Typography>
          </Box>
          <CartPageContent />
        </Box>
      </Container>
    </Box>
  );
}
