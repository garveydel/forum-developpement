import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#e40813",
      contrastText: "#ffffff",
    },

    secondary: {
      main: "#000000",
      contrastText: "#ffffff",
    },

    background: {
      default: "#f8fafc",
      paper: "#ffffff",
    },

    text: {
      primary: "#000000",
      secondary: "#6b7280",
    },

    divider: "#e5e7eb",
  },

  shape: {
    borderRadius: 20,
  },

  typography: {
    fontFamily: "'Inter', sans-serif",

    h1: {
      fontFamily: "'Playfair Display', serif",
      fontWeight: 800,
      fontSize: "4rem",
      lineHeight: 1.1,
      letterSpacing: "-0.03em",
    },

    h2: {
      fontFamily: "'Playfair Display', serif",
      fontWeight: 800,
      fontSize: "3rem",
      lineHeight: 1.15,
    },

    h3: {
      fontWeight: 700,
      fontSize: "2.25rem",
      lineHeight: 1.2,
    },

    h4: {
      fontWeight: 700,
      fontSize: "1.75rem",
      lineHeight: 1.3,
    },

    h5: {
      fontWeight: 700,
      fontSize: "1.35rem",
    },

    h6: {
      fontWeight: 700,
      fontSize: "1.1rem",
    },

    subtitle1: {
      fontSize: "1rem",
      fontWeight: 500,
      color: "#6b7280",
    },

    body1: {
      fontSize: "1rem",
      lineHeight: 1.8,
    },

    body2: {
      fontSize: ".95rem",
      lineHeight: 1.7,
      color: "#6b7280",
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
      fontSize: ".95rem",
    },
  },

  components: {
    MuiContainer: {
      defaultProps: {
        maxWidth: "xl",
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          color: "#000000",
          boxShadow: "0 1px 10px rgba(0,0,0,.05)",
          backdropFilter: "blur(10px)",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          padding: "12px 24px",
          fontWeight: 700,
          boxShadow: "none",
        },

        contained: {
          boxShadow: "none",

          "&:hover": {
            boxShadow: "none",
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          boxShadow: "0 10px 35px rgba(0,0,0,.06)",
          overflow: "hidden",
          transition: ".3s",

          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 20px 40px rgba(0,0,0,.1)",
          },
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});