import {
  Box,
  Container,
  Typography,
  Paper,
  Stack,
  Chip,
  Divider,
} from "@mui/material";

type TrendingItem = {
  id: number;
  title: string;
  image: string;
  category: string;
  excerpt: string;
  date: string;
};

const trendingItems: TrendingItem[] = [
  {
    id: 1,
    title: "Crise diplomatique en Afrique de l’Ouest",
    image:
      "https://images.pexels.com/photos/532826/pexels-photo-532826.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "Politique",
    excerpt:
      "Les tensions diplomatiques s’intensifient entre plusieurs États de la région, ravivant les inquiétudes internationales.",
    date: "Il y a 2h",
  },
  {
    id: 2,
    title: "Économie africaine : nouveaux équilibres en 2026",
    image:
      "https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "Économie",
    excerpt:
      "Entre inflation et croissance contrastée, les économies africaines cherchent un nouvel équilibre durable.",
    date: "Il y a 5h",
  },
  {
    id: 3,
    title: "Fintech : explosion des startups africaines",
    image:
      "https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "Tech",
    excerpt:
      "Les startups financières africaines connaissent une croissance sans précédent portée par le mobile money.",
    date: "Hier",
  },
];

export default function TrendingSection() {
  return (
    <Container maxWidth="xl" sx={{ mt: 6 }}>
      {/* HEADER */}
      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography sx={{ fontWeight: 800, fontSize: "1.4rem" }}>
          🔥 Trending / Blog éditorial
        </Typography>

        <Typography sx={{ color: "#666", fontSize: ".95rem" }}>
          Les dernières analyses et articles les plus lus
        </Typography>
      </Stack>

      {/* FEED */}
      <Stack spacing={4}>
        {trendingItems.map((item) => (
          <Box key={item.id}>
            <Paper
              elevation={0}
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                gap: 3,
                p: 0,
                borderRadius: 0,
                boxShadow: "none",
              }}
            >
              {/* IMAGE */}
              <Box
                component="img"
                src={item.image}
                sx={{
                  width: { xs: "100%", md: 240 },
                  height: 160,
                  objectFit: "cover",
                  borderRadius: 0,
                }}
              />

              {/* CONTENT */}
              <Box sx={{ flex: 1 }}>
                {/* META */}
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Chip
                    label={item.category}
                    size="small"
                    sx={{
                      bgcolor: "#e40813",
                      color: "#fff",
                      fontWeight: 600,
                      fontSize: ".7rem",
                    }}
                  />

                  <Typography sx={{ fontSize: ".8rem", color: "#777" }}>
                    {item.date}
                  </Typography>
                </Stack>

                {/* TITLE */}
                <Typography
                  sx={{
                    mt: 1,
                    fontSize: "1.1rem",
                    fontWeight: 800,
                    lineHeight: 1.3,
                    cursor: "pointer",
                    "&:hover": {
                      color: "#e40813",
                    },
                  }}
                >
                  {item.title}
                </Typography>

                {/* EXCERPT */}
                <Typography
                  sx={{
                    mt: 1,
                    fontSize: ".95rem",
                    color: "#555",
                    lineHeight: 1.6,
                  }}
                >
                  {item.excerpt}
                </Typography>
              </Box>
            </Paper>

            <Divider sx={{ mt: 3 }} />
          </Box>
        ))}
      </Stack>
    </Container>
  );
}
