import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import AppButton from "@/components/ui/AppButton";

export default function HomeHero() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
        gap: { xs: 4, md: 6 },
        alignItems: "center",
        py: { xs: 3, md: 7 },
      }}
    >
      <Box sx={{ display: "grid", gap: 3 }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          <Chip color="warning" label="حال‌وهوای شعر و حکایت" />
          <Chip variant="outlined" label="ارسال کتاب‌های منتخب" />
        </Box>

        <Box sx={{ display: "grid", gap: 2.25 }}>
          <Typography variant="h1">کتاب‌فروشی روشن، ساده و ایرانی</Typography>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            sx={{ maxWidth: 680, fontSize: { xs: "1.08rem", md: "1.2rem" } }}
          >
            از حافظ و سعدی تا فردوسی و مولانا؛ کتاب‌ها را مستقیم ببینید، به
            سبد خرید اضافه کنید و وارد صفحه جزئیات هر اثر شوید.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
          <AppButton href="#books" size="large">
            مشاهده کتاب‌ها
          </AppButton>
          <AppButton href="/cart" size="large" intent="quiet">
            رفتن به سبد خرید
          </AppButton>
        </Box>
      </Box>

      <Box
        sx={{
          minHeight: { xs: 320, md: 430 },
          display: "grid",
          placeItems: "center",
          p: { xs: 3, md: 5 },
          borderRadius: 8,
          color: "primary.contrastText",
          bgcolor: "primary.main",
          backgroundImage:
            "radial-gradient(circle at 20% 18%, rgba(245, 202, 117, 0.34), transparent 28%), linear-gradient(135deg, rgba(0,0,0,0.16), transparent), repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 18px)",
          boxShadow: "0 28px 80px rgba(79, 43, 28, 0.24)",
          textAlign: "center",
        }}
      >
        <Box sx={{ display: "grid", gap: 2.5, maxWidth: 420 }}>
          <AutoStoriesRoundedIcon sx={{ mx: "auto", fontSize: 52 }} />
          <Typography variant="overline" sx={{ fontWeight: 900, opacity: 0.8 }}>
            فال، حکایت، حماسه
          </Typography>
          <Typography variant="h2">هر کتاب، دری به یک باغ قدیمی</Typography>
          <Typography sx={{ lineHeight: 2, opacity: 0.88 }}>
            «درخت دوستی بنشان که کام دل به بار آرد»
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
