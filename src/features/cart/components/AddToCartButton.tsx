"use client";

import { useState } from "react";
import ShoppingBagRoundedIcon from "@mui/icons-material/ShoppingBagRounded";
import Snackbar from "@mui/material/Snackbar";
import AppButton from "@/components/ui/AppButton";
import { useCart } from "@/store/cart-store";
import type { Book } from "@/types/book";

type AddToCartButtonProps = {
  book: Book;
  fullWidth?: boolean;
  size?: "small" | "medium" | "large";
};

export default function AddToCartButton({
  book,
  fullWidth = false,
  size = "medium",
}: AddToCartButtonProps) {
  const { addItem, getItemQuantity } = useCart();
  const [open, setOpen] = useState(false);
  const quantity = getItemQuantity(book.id);

  return (
    <>
      <AppButton
        fullWidth={fullWidth}
        size={size}
        intent="secondary"
        startIcon={<ShoppingBagRoundedIcon />}
        onClick={() => {
          addItem(book);
          setOpen(true);
        }}
      >
        {quantity > 0 ? `افزودن دوباره (${quantity})` : "افزودن به سبد"}
      </AppButton>
      <Snackbar
        open={open}
        autoHideDuration={1800}
        message="کتاب به سبد خرید اضافه شد"
        onClose={() => setOpen(false)}
      />
    </>
  );
}
