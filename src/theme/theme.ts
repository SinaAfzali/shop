"use client";

import { createTheme } from "@mui/material/styles";
import { bookstoreTokens } from "./tokens";

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    soft: true;
  }
}

export const theme = createTheme({
  cssVariables: true,
  direction: "rtl",
  palette: {
    mode: "light",
    primary: {
      main: bookstoreTokens.colors.walnut,
      light: "#76513A",
      dark: "#32180E",
      contrastText: bookstoreTokens.colors.paper,
    },
    secondary: {
      main: bookstoreTokens.colors.pomegranate,
      light: "#C55252",
      dark: "#6F1E1E",
      contrastText: bookstoreTokens.colors.paper,
    },
    success: {
      main: bookstoreTokens.colors.turquoise,
    },
    warning: {
      main: bookstoreTokens.colors.saffron,
    },
    background: {
      default: bookstoreTokens.colors.parchment,
      paper: bookstoreTokens.colors.paper,
    },
    text: {
      primary: bookstoreTokens.colors.ink,
      secondary: bookstoreTokens.colors.muted,
    },
    divider: bookstoreTokens.colors.line,
  },
  shape: {
    borderRadius: bookstoreTokens.radius.md,
  },
  typography: {
    fontFamily:
      'var(--font-iran-sans), Tahoma, "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    h1: {
      fontSize: "clamp(2rem, 4.5vw, 3.8rem)",
      fontWeight: 700,
      lineHeight: 1.25,
      letterSpacing: "-0.018em",
    },
    h2: {
      fontSize: "clamp(1.6rem, 3.2vw, 2.55rem)",
      fontWeight: 700,
      lineHeight: 1.35,
      letterSpacing: "-0.012em",
    },
    h3: {
      fontSize: "clamp(1.3rem, 2.3vw, 1.85rem)",
      fontWeight: 700,
      lineHeight: 1.45,
      letterSpacing: "-0.008em",
    },
    h4: {
      fontSize: "clamp(1.18rem, 2vw, 1.55rem)",
      fontWeight: 700,
      lineHeight: 1.45,
    },
    h5: {
      fontSize: "1.18rem",
      fontWeight: 700,
      lineHeight: 1.55,
    },
    h6: {
      fontSize: "1rem",
      fontWeight: 700,
      lineHeight: 1.6,
    },
    subtitle1: {
      fontSize: "1rem",
      lineHeight: 1.9,
    },
    body1: {
      lineHeight: 1.9,
    },
    button: {
      fontWeight: 700,
      textTransform: "none",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "html, body": {
          minHeight: "100%",
        },
        body: {
          background:
            "radial-gradient(circle at 15% 10%, rgba(31, 122, 115, 0.16), transparent 24rem), radial-gradient(circle at 85% 12%, rgba(208, 154, 45, 0.22), transparent 26rem), radial-gradient(circle at 50% 100%, rgba(157, 47, 47, 0.13), transparent 30rem), #F3E4C8",
        },
        "::selection": {
          background: bookstoreTokens.colors.saffron,
          color: bookstoreTokens.colors.ink,
        },
        a: {
          color: "inherit",
          textDecoration: "none",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: bookstoreTokens.radius.pill,
          minHeight: 44,
          paddingInline: 22,
        },
        sizeLarge: {
          minHeight: 50,
          paddingInline: 26,
          fontSize: "0.95rem",
        },
      },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            boxShadow: bookstoreTokens.shadow.soft,
            "&:hover": {
              boxShadow: bookstoreTokens.shadow.raised,
            },
          },
        },
        {
          props: { variant: "outlined", color: "primary" },
          style: {
            borderWidth: 1.5,
            backgroundColor: "rgba(255, 249, 237, 0.58)",
            "&:hover": {
              borderWidth: 1.5,
              backgroundColor: "rgba(79, 43, 28, 0.07)",
            },
          },
        },
        {
          props: { variant: "soft" },
          style: {
            color: bookstoreTokens.colors.walnut,
            backgroundColor: "rgba(208, 154, 45, 0.16)",
            "&:hover": {
              backgroundColor: "rgba(208, 154, 45, 0.24)",
            },
          },
        },
      ],
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: bookstoreTokens.radius.lg,
          boxShadow: bookstoreTokens.shadow.soft,
          backgroundImage:
            "linear-gradient(180deg, rgba(255, 253, 246, 0.88), rgba(255, 249, 237, 0.98))",
          border: `1px solid ${bookstoreTokens.colors.line}`,
          backdropFilter: "blur(10px)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: bookstoreTokens.radius.pill,
          fontWeight: 800,
        },
      },
    },
  },
});
