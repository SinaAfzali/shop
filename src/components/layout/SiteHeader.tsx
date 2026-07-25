"use client";

import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import ShoppingBagRoundedIcon from "@mui/icons-material/ShoppingBagRounded";
import Badge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import AppButton from "@/components/ui/AppButton";
import { useCart } from "@/store/cart-store";

export default function SiteHeader() {
  const { itemCount } = useCart();

  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        py: 3,
      }}
    >
      <Box
        component={Link}
        href="/"
        sx={{ display: "flex", alignItems: "center", gap: 1.25 }}
      >
        <Box
          sx={{
            display: "grid",
            width: 44,
            height: 44,
            placeItems: "center",
            borderRadius: "50%",
            color: "primary.contrastText",
            bgcolor: "primary.main",
            boxShadow: "0 10px 24px rgba(79, 43, 28, 0.18)",
          }}
        >
          <AutoStoriesRoundedIcon />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: "-0.03em" }}>
            کتاب‌خانه خیال
          </Typography>
          <Typography variant="caption" color="text.secondary">
            شعر، حکایت و کتاب‌های ماندگار
          </Typography>
        </Box>
      </Box>

      <Badge badgeContent={itemCount} color="secondary">
        <AppButton href="/cart" intent="quiet" startIcon={<ShoppingBagRoundedIcon />}>
          سبد خرید
        </AppButton>
      </Badge>
    </Box>
  );
}
