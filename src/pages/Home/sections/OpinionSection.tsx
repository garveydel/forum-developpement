import {
  Box,
  Container,
  Typography,
  Stack,
  Paper,
  Divider,
} from "@mui/material";

type Opinion = {
  id: number;
  title: string;
  author: string;
  excerpt: string;
};

const mainOpinion: Opinion = {
  id: 1,
  title: "L’Afrique doit définir son propre modèle de développement",
  author: "Jean-Marc Kouassi",
  excerpt:
    "Pendant trop longtemps, les politiques économiques africaines ont été dictées par des modèles extérieurs. Il est temps de repenser l’autonomie stratégique du continent.",
};

const miniOpinions: Opinion[] = [
  {
    id: 2,
    title: "La démocratie africaine est en mutation",
    author: "Aminata Diallo",
    excerpt: "Les institutions évoluent mais les défis restent majeurs.",
  },
  {
    id: 3,
    title: "Technologie et souveraineté numérique",
    author: "Carlos Mvondo",
    excerpt: "Le contrôle des données devient un enjeu stratégique.",
  },
  {
    id: 4,
    title: "L’économie informelle, un pilier ignoré",
    author: "Fatou Ndiaye",
    excerpt: "Elle représente pourtant la majorité de l’activité économique.",
  },
];

export default function OpinionSection() {
  return (
    <Container maxWidth="xl" sx={{ mt: 10, mb: 6 }}>
      {/* HEADER MINIMALISTE */}
      <Box sx={{ mb: 5 }}>
        <Typography
          sx={{
            fontSize: ".85rem",
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#e40813",
            fontWeight: 700,
          }}
        >
          Opinions
        </Typography>

        <Typography
          sx={{
            fontSize: "2rem",
            fontWeight: 900,
            lineHeight: 1.2,
            mt: 1,
          }}
        >
          Tribunes & analyses
        </Typography>
      </Box>

      {/* MAIN LAYOUT */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gap: 5,
        }}
      >
        {/* LEFT - MAIN OPINION */}
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderLeft: "4px solid #e40813",
            background: "#fafafa",
          }}
        >
          <Typography
            sx={{
              fontSize: ".85rem",
              color: "#777",
              fontWeight: 600,
            }}
          >
            Par {mainOpinion.author}
          </Typography>

          <Typography
            sx={{
              mt: 2,
              fontSize: "1.8rem",
              fontWeight: 900,
              lineHeight: 1.3,
            }}
          >
            {mainOpinion.title}
          </Typography>

          <Typography
            sx={{
              mt: 3,
              fontSize: "1rem",
              color: "#444",
              lineHeight: 1.8,
            }}
          >
            {mainOpinion.excerpt}
          </Typography>

          <Typography
            sx={{
              mt: 4,
              fontSize: ".9rem",
              fontStyle: "italic",
              color: "#e40813",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Lire la tribune →
          </Typography>
        </Paper>

        {/* RIGHT - STACKED OPINIONS */}
        <Stack spacing={3}>
          {miniOpinions.map((item) => (
            <Box key={item.id}>
              <Typography
                sx={{
                  fontSize: ".75rem",
                  color: "#999",
                  fontWeight: 600,
                }}
              >
                Par {item.author}
              </Typography>

              <Typography
                sx={{
                  fontSize: "1rem",
                  fontWeight: 800,
                  mt: 0.5,
                  lineHeight: 1.3,
                  cursor: "pointer",
                  "&:hover": { color: "#e40813" },
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  fontSize: ".9rem",
                  color: "#666",
                  mt: 0.5,
                  lineHeight: 1.6,
                }}
              >
                {item.excerpt}
              </Typography>

              <Divider sx={{ mt: 2 }} />
            </Box>
          ))}
        </Stack>
      </Box>
    </Container>
  );
}
