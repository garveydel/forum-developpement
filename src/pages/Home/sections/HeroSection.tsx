import {
  Box,
  Container,
  Typography,
  Stack,
  Chip,
  Paper,
  Grid,
} from "@mui/material";

type Article = {
  id: number;
  title: string;
  image?: string;
  category?: string;
  excerpt?: string;
};

const mainArticle: Article = {
  id: 1,
  title:
    "On est en sursis : dans l’est de la RDC, Uvira attend encore la paix promise",
  image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da",
  category: "À la Une",
  excerpt:
    "Six mois après l’accord de Washington, la région reste instable malgré les promesses de paix.",
};

const sideArticles: Article[] = [
  {
    id: 2,
    title:
      "Sahara occidental : la mort du fils de Mohamed Abdelaziz relance les tensions",
    image:
      "https://images.pexels.com/photos/21014/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 3,
    title:
      "Le Sénégal politique : Ousmane Sonko renforce sa position dans le paysage national",
    image:
      "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 4,
    title:
      "Cour constitutionnelle marocaine : quels changements après la nouvelle réforme ?",
    image:
      "https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export default function HeroSection() {
  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Grid container spacing={4}>
        {/* 🟡 MAIN ARTICLE */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              position: "relative",
              height: { xs: 320, md: 540 },
              borderRadius: 2,
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={mainArticle.image}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "brightness(0.75)",
                transition: "0.4s",
                "&:hover": {
                  transform: "scale(1.03)",
                },
              }}
            />

            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.85), transparent)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                p: 3,
                color: "#fff",
              }}
            >
              <Chip
                label={mainArticle.category}
                size="small"
                sx={{
                  bgcolor: "#e40813",
                  color: "#fff",
                  fontWeight: 600,
                  width: "fit-content",
                  mb: 1.5,
                }}
              />

              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  lineHeight: 1.2,
                  fontSize: { xs: "1.4rem", md: "2.2rem" },
                }}
              >
                {mainArticle.title}
              </Typography>

              <Typography
                sx={{
                  mt: 1.5,
                  fontSize: ".95rem",
                  opacity: 0.9,
                  maxWidth: 600,
                  lineHeight: 1.5,
                }}
              >
                {mainArticle.excerpt}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* 🔵 SECONDARY ARTICLES */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Stack spacing={3}>
            {sideArticles.map((item) => (
              <Paper
                key={item.id}
                elevation={0}
                sx={{
                  height: 180,
                  borderRadius: 2,
                  overflow: "hidden",
                  position: "relative",
                  cursor: "pointer",
                }}
              >
                <Box
                  component="img"
                  src={item.image}
                  alt={item.title}
                  sx={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />

                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,.85), rgba(0,0,0,.2))",
                    display: "flex",
                    alignItems: "flex-end",
                    p: 2,
                    color: "#fff",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: ".9rem",
                      fontWeight: 600,
                      lineHeight: 1.4,
                    }}
                  >
                    {item.title}
                  </Typography>
                </Box>
              </Paper>
            ))}
          </Stack>
        </Grid>

        {/* 🔴 TRENDING */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: "1px solid rgba(0,0,0,0.08)",
              height: "100%",
            }}
          >
            <Typography
              sx={{
                fontWeight: 800,
                mb: 3,
                fontSize: ".95rem",
                letterSpacing: 0.5,
              }}
            >
              🔥 TENDANCES
            </Typography>

            <Stack spacing={2.5}>
              {[
                "Guerre et diplomatie en Afrique de l’Ouest",
                "Économie : inflation et monnaies locales",
                "Transition énergétique africaine",
                "Startups tech à suivre en 2026",
              ].map((item, i) => (
                <Typography
                  key={i}
                  sx={{
                    fontSize: ".9rem",
                    fontWeight: 600,
                    lineHeight: 1.5,
                    cursor: "pointer",
                    transition: "0.2s",
                    "&:hover": {
                      color: "#e40813",
                      transform: "translateX(4px)",
                    },
                  }}
                >
                  {i + 1}. {item}
                </Typography>
              ))}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
