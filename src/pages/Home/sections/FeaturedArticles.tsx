import { Box, Container, Typography, Paper, Grid } from "@mui/material";

type Article = {
  id: number;
  title: string;
  image: string;
  category?: string;
};

const featuredArticles: Article[] = [
  {
    id: 1,
    title: "Afrique : les nouvelles dynamiques économiques en 2026",
    image:
      "https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "Économie",
  },
  {
    id: 2,
    title: "Sécurité régionale : montée des tensions au Sahel",
    image:
      "https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "Sécurité",
  },
  {
    id: 3,
    title: "Technologie : les startups africaines en forte croissance",
    image:
      "https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "Tech",
  },
  {
    id: 4,
    title: "Politique : transformations majeures en Afrique centrale",
    image:
      "https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "Politique",
  },
];

export default function FeaturedArticles() {
  return (
    <Container maxWidth="xl" sx={{ mt: 5 }}>
      {/* Title */}
      <Typography
        sx={{
          fontWeight: 800,
          mb: 3,
          fontSize: "1.2rem",
        }}
      >
        À la une / Articles recommandés
      </Typography>

      {/* GRID */}
      <Grid container spacing={3}>
        {featuredArticles.map((article) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={article.id}>
            <Paper
              elevation={0}
              sx={{
                position: "relative",
                height: 220,
                borderRadius: 2,
                overflow: "hidden",
                cursor: "pointer",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-4px)",
                },
              }}
            >
              {/* IMAGE */}
              <Box
                component="img"
                src={article.image}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "brightness(0.75)",
                  transition: "0.4s",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              />

              {/* OVERLAY */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  p: 2,
                  color: "#fff",
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.85), transparent)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: ".75rem",
                    opacity: 0.8,
                    mb: 0.5,
                    textTransform: "uppercase",
                  }}
                >
                  {article.category}
                </Typography>

                <Typography
                  sx={{
                    fontSize: ".95rem",
                    fontWeight: 700,
                    lineHeight: 1.3,
                  }}
                >
                  {article.title}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
