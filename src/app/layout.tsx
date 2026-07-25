import type { Metadata } from "next";
import localFont from "next/font/local";
import SiteHeader from "@/components/layout/SiteHeader";
import { CartProvider } from "@/store/cart-store";
import ThemeRegistry from "./ThemeRegistry";
import "./globals.css";

const iranSans = localFont({
  src: [
    {
      path: "../../public/fonts/IranSans/IRANSansXFaNum-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/IranSans/IRANSansXFaNum-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-iran-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "کتاب‌خانه خیال | کتاب‌فروشی فارسی",
  description:
    "کتاب‌فروشی فارسی با حال‌وهوای حافظ، سعدی، فردوسی و مولانا؛ مشاهده جزئیات کتاب و افزودن به سبد خرید.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={iranSans.variable}>
      <body>
        <ThemeRegistry>
          <CartProvider>
            <SiteHeader />
            {children}
          </CartProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
