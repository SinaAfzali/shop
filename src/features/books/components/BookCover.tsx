import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

type BookCoverProps = {
  label: string;
  title: string;
};

export default function BookCover({ label, title }: BookCoverProps) {
  return (
    <Box
      sx={{
        minHeight: 220,
        display: "grid",
        placeItems: "center",
        p: 3,
        borderRadius: 4,
        color: "primary.contrastText",
        textAlign: "center",
        bgcolor: "primary.main",
        backgroundImage:
          "radial-gradient(circle at 25% 20%, rgba(255,255,255,0.18), transparent 28%), linear-gradient(135deg, rgba(196, 135, 54, 0.34), transparent)",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.16)",
      }}
    >
      <Box>
        <Typography variant="overline" sx={{ opacity: 0.82, fontWeight: 900 }}>
          {label}
        </Typography>
        <Typography variant="h4" sx={{ mt: 1, fontWeight: 950 }}>
          {title}
        </Typography>
      </Box>
    </Box>
  );
}
