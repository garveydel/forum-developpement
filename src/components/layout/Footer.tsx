import {
  Box,
  Container,
  Typography,
  Stack,
  TextField,
  Button,
  Divider,
  Link,
} from "@mui/material";

import logo from "../../assets/images/logo.png";

export default function Footer() {
  return (
    <Box
      sx={{
        mt: 10,
        background: "#0f0f0f",
        color: "#fff",
        pt: 8,
        pb: 4,
      }}
    >
      <Container maxWidth="xl">
        {/* TOP FOOTER */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr 1fr" },
            gap: 5,
          }}
        >
          {/* BRAND */}
          <Box>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#fff",
                padding: "10px 16px",
                borderRadius: 0.5,
                width: "fit-content",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
              }}
            >
              <Box
                component="img"
                src={logo} // ton import logo
                alt="Le Forum Du Développement"
                sx={{
                  height: 40,
                  width: "auto",
                  objectFit: "contain",
                }}
              />
            </Box>

            <Typography
              sx={{
                mt: 2,
                fontSize: ".95rem",
                color: "#bbb",
                lineHeight: 1.7,
                maxWidth: 320,
              }}
            >
              Toute l’actualité africaine et internationale en temps réel.
              Analyse, décryptage et opinions fiables.
            </Typography>

            <Typography
              sx={{
                mt: 3,
                fontSize: ".8rem",
                color: "#666",
              }}
            >
              © {new Date().getFullYear()} Le Forum Du Développement. Tous
              droits réservés.
            </Typography>
          </Box>

          {/* CATEGORIES */}
          <Box>
            <Typography sx={{ fontWeight: 800, mb: 2 }}>Catégories</Typography>

            <Stack spacing={1}>
              {[
                "Actualités",
                "Initiatives",
                "Entrepreneuriat",
                "Innovation",
                "Développement Local",
              ].map((item) => (
                <Link
                  key={item}
                  underline="none"
                  sx={{
                    color: "#bbb",
                    cursor: "pointer",
                    "&:hover": { color: "#e40813" },
                  }}
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Box>

          {/* INFORMATIONS */}
          <Box>
            <Typography sx={{ fontWeight: 800, mb: 2 }}>
              Informations
            </Typography>

            <Stack spacing={1}>
              {[
                "À propos",
                "Contact",
                "Notre mission",
                "Notre équipe",
                "Nos partenaires",
              ].map((item) => (
                <Link
                  key={item}
                  underline="none"
                  sx={{
                    color: "#bbb",
                    cursor: "pointer",
                    "&:hover": { color: "#e40813" },
                  }}
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Box>

          {/* NEWSLETTER */}
          <Box>
            <Typography sx={{ fontWeight: 800, mb: 2 }}>Newsletter</Typography>

            <Typography sx={{ color: "#bbb", fontSize: ".9rem", mb: 2 }}>
              Recevez les dernières actualités directement par email.
            </Typography>

            <Stack spacing={1}>
              <TextField
                placeholder="Votre email"
                size="small"
                fullWidth
                sx={{
                  input: {
                    color: "#fff",
                  },

                  "& .MuiOutlinedInput-root": {
                    borderRadius: 0.5,

                    "& fieldset": {
                      borderColor: "#333",
                    },

                    "&:hover fieldset": {
                      borderColor: "#555",
                    },

                    "&.Mui-focused fieldset": {
                      borderColor: "#e40813",
                    },
                  },
                }}
              />

              <Button
                variant="contained"
                sx={{
                  borderRadius: 0.5,
                  background: "#e40813",
                  fontWeight: 700,
                  "&:hover": { background: "#c60610" },
                }}
              >
                S’abonner
              </Button>
            </Stack>
          </Box>
        </Box>

        {/* DIVIDER */}
        <Divider sx={{ my: 5, borderColor: "#222" }} />

        {/* BOTTOM */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          sx={{ justifyContent: "space-between" }}
        >
          <Typography sx={{ color: "#666", fontSize: ".85rem" }}>
            Le Forum Du Développement — Information fiable et instantanée
          </Typography>

          <Stack direction="row" spacing={3}>
            {["Facebook", "Twitter", "LinkedIn", "Instagram"].map((item) => (
              <Typography
                key={item}
                sx={{
                  fontSize: ".85rem",
                  color: "#bbb",
                  cursor: "pointer",
                  "&:hover": { color: "#e40813" },
                }}
              >
                {item}
              </Typography>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
