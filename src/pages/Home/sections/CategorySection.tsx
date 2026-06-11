import { Box, Container, Typography, Stack, Paper, Chip } from "@mui/material";

// type Article = {
//   id: number;
//   title: string;
//   image: string;
//   category: string;
// };

const categories = [
  {
    name: "Politique",
    color: "#e40813",
    articles: [
      {
        id: 1,
        title: "Élections en Afrique : une nouvelle ère politique s’ouvre",
        image:
          "https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=1200",
        category: "Politique",
      },
      {
        id: 2,
        title: "Réformes constitutionnelles dans plusieurs pays africains",
        image:
          "https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=1200",
        category: "Politique",
      },
    ],
  },
  {
    name: "Économie",
    color: "#2e7d32",
    articles: [
      {
        id: 3,
        title: "Inflation et monnaies locales : les défis économiques",
        image:
          "https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg?auto=compress&cs=tinysrgb&w=1200",
        category: "Économie",
      },
      {
        id: 4,
        title: "L’Afrique attire de plus en plus d’investissements étrangers",
        image:
          "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
        category: "Économie",
      },
    ],
  },
  {
    name: "Technologie",
    color: "#1565c0",
    articles: [
      {
        id: 5,
        title: "Les startups africaines révolutionnent le numérique",
        image:
          "https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=1200",
        category: "Tech",
      },
      {
        id: 6,
        title: "Intelligence artificielle : adoption rapide en Afrique",
        image:
          "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1200",
        category: "Tech",
      },
    ],
  },
];

export default function CategorySection() {
  return (
    <Container maxWidth="xl" sx={{ mt: 6 }}>
      <Stack spacing={6}>
        {categories.map((cat) => (
          <Box key={cat.name}>
            {/* HEADER CATEGORY */}
            <Stack
              direction="row"
              sx={{
                mb: 2,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: "1.1rem",
                }}
              >
                {cat.name}
              </Typography>

              <Chip
                label="Voir plus"
                sx={{
                  bgcolor: cat.color,
                  color: "#fff",
                  fontWeight: 600,
                  cursor: "pointer",
                  borderRadius: 0.5,
                }}
              />
            </Stack>

            {/* ARTICLES */}
            <Stack spacing={2}>
              {cat.articles.map((article) => (
                <Paper
                  key={article.id}
                  elevation={0}
                  sx={{
                    display: "flex",
                    gap: 2,
                    p: 1.5,
                    borderRadius: 0,
                    border: "1px solid rgba(0,0,0,0.08)",
                    cursor: "pointer",
                    transition: "0.2s",
                    "&:hover": {
                      transform: "translateX(5px)",
                      borderColor: cat.color,
                    },
                  }}
                >
                  {/* IMAGE */}
                  <Box
                    component="img"
                    src={article.image}
                    sx={{
                      width: 120,
                      height: 80,
                      borderRadius: 0,
                      objectFit: "cover",
                    }}
                  />

                  {/* TEXT */}
                  <Box>
                    <Typography
                      sx={{
                        fontSize: ".75rem",
                        color: cat.color,
                        fontWeight: 700,
                        textTransform: "uppercase",
                        mb: 0.5,
                      }}
                    >
                      {article.category}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: ".95rem",
                        fontWeight: 600,
                        lineHeight: 1.3,
                      }}
                    >
                      {article.title}
                    </Typography>
                  </Box>
                </Paper>
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>
    </Container>
  );
}
