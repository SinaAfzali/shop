"use client";

import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import Box from "@mui/material/Box";
import CardContent from "@mui/material/CardContent";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import AppButton from "@/components/ui/AppButton";
import AppCard from "@/components/ui/AppCard";
import { formatPrice } from "@/helpers/format";
import { getBookDetailsHref } from "@/helpers/routes";
import { useCart } from "@/store/cart-store";

export default function CartPageContent() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <AppCard>
        <CardContent sx={{ p: { xs: 3, md: 5 }, textAlign: "center" }}>
          <Typography variant="h3">سبد خرید خالی است</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.5, mb: 3 }}>
            چند کتاب از قفسه‌های منتخب انتخاب کنید و بعد برای خرید برگردید.
          </Typography>
          <AppButton href="/">بازگشت به کتاب‌فروشی</AppButton>
        </CardContent>
      </AppCard>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 360px" },
        gap: 3,
      }}
    >
      <Box sx={{ display: "grid", gap: 2 }}>
        {items.map((item) => (
          <AppCard key={item.bookId}>
            <CardContent sx={{ p: 2.5 }}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "88px 1fr auto" },
                  gap: 2,
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    minHeight: 104,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 3,
                    color: "primary.contrastText",
                    bgcolor: "primary.main",
                    backgroundImage:
                      "linear-gradient(135deg, rgba(255,255,255,0.16), transparent)",
                    fontWeight: 900,
                  }}
                >
                  {item.coverLabel}
                </Box>

                <Box>
                  <Link href={getBookDetailsHref(item.slug)}>
                    <Typography variant="h6" sx={{ fontWeight: 850 }}>
                      {item.title}
                    </Typography>
                  </Link>
                  <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                    {item.author}
                  </Typography>
                  <Typography sx={{ mt: 1, fontWeight: 800 }}>
                    {formatPrice(item.price)}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: { xs: "space-between", sm: "flex-end" },
                    gap: 1,
                  }}
                >
                  <AppButton
                    variant="outlined"
                    onClick={() =>
                      updateQuantity(item.bookId, item.quantity - 1)
                    }
                  >
                    −
                  </AppButton>
                  <Typography
                    sx={{ minWidth: 24, textAlign: "center", fontWeight: 800 }}
                  >
                    {item.quantity}
                  </Typography>
                  <AppButton
                    variant="outlined"
                    onClick={() =>
                      updateQuantity(item.bookId, item.quantity + 1)
                    }
                  >
                    +
                  </AppButton>
                  <IconButton
                    color="secondary"
                    aria-label="حذف از سبد"
                    onClick={() => removeItem(item.bookId)}
                  >
                    <DeleteOutlineRoundedIcon />
                  </IconButton>
                </Box>
              </Box>
            </CardContent>
          </AppCard>
        ))}
      </Box>

      <AppCard>
        <CardContent sx={{ p: 3, position: "sticky", top: 24 }}>
          <Typography variant="h5" sx={{ fontWeight: 900 }}>
            خلاصه سفارش
          </Typography>
          <Box sx={{ display: "grid", gap: 1.5, my: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography color="text.secondary">جمع کتاب‌ها</Typography>
              <Typography sx={{ fontWeight: 850 }}>
                {formatPrice(subtotal)}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography color="text.secondary">ارسال</Typography>
              <Typography sx={{ fontWeight: 850 }}>محاسبه در پرداخت</Typography>
            </Box>
          </Box>
          <AppButton fullWidth size="large">
            ادامه خرید
          </AppButton>
          <AppButton
            fullWidth
            intent="quiet"
            sx={{ mt: 1.5 }}
            onClick={clearCart}
          >
            خالی کردن سبد
          </AppButton>
        </CardContent>
      </AppCard>
    </Box>
  );
}
