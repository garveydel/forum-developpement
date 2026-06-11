import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";

const journals = [
  {
    id: 1,
    numero: "N°01",
    titre:
      "Le Journalisme de Solutions : Un impératif pour l'Afrique en crise ?",
    date: "Juin 2026",
    prix: 1000,
    pages: 48,
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c",
    featured: true,
  },
  {
    id: 2,
    numero: "N°02",
    titre: "Entrepreneuriat et développement local",
    date: "Juillet 2026",
    prix: 1000,
    pages: 52,
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e",
  },
  {
    id: 3,
    numero: "N°03",
    titre: "Les startups africaines qui changent le continent",
    date: "Août 2026",
    prix: 1500,
    pages: 60,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },
  {
    id: 4,
    numero: "N°04",
    titre: "Formation professionnelle et insertion des jeunes",
    date: "Septembre 2026",
    prix: 1000,
    pages: 44,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  },
];

export default function JournauxPage() {
  const featured = journals.find((x) => x.featured);

  return (
    <Box>
      {/* HERO */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          background: "linear-gradient(135deg,#111 0%,#1f1f1f 100%)",
          color: "#fff",
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={3} sx={{ alignItems: "center", textAlign: "center" }}>
            <Chip
              label="NOS ÉDITIONS"
              sx={{
                bgcolor: "#e40813",
                color: "#fff",
                fontWeight: 700,
                borderRadius: 0.5,
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                fontSize: {
                  xs: "2rem",
                  md: "4rem",
                },
              }}
            >
              Le Forum du Développement
            </Typography>

            <Typography
              sx={{
                maxWidth: 800,
                opacity: 0.9,
                fontSize: {
                  xs: "1rem",
                  md: "1.15rem",
                },
              }}
            >
              Retrouvez toutes nos éditions consacrées au développement, à
              l’innovation, à l’entrepreneuriat et aux solutions qui
              transforment l’Afrique.
            </Typography>
          </Stack>
        </Container>
      </Box>

      {/* DERNIER NUMERO */}
      {featured && (
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              mb: 4,
            }}
          >
            Dernier numéro
          </Typography>

          <Card
            elevation={0}
            sx={{
              border: "1px solid rgba(0,0,0,.08)",
            }}
          >
            <Grid container>
              <Grid size={{ xs: 12, md: 4 }}>
                <CardMedia
                  component="img"
                  image={featured.image}
                  sx={{
                    height: {
                      xs: 400,
                      md: 550,
                    },
                    objectFit: "cover",
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 8 }}>
                <CardContent
                  sx={{
                    p: 5,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <Chip
                    label={featured.numero}
                    color="error"
                    sx={{
                      width: "fit-content",
                      mb: 2,
                      borderRadius: 0.5,
                    }}
                  />

                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      mb: 2,
                    }}
                  >
                    {featured.titre}
                  </Typography>

                  <Typography color="text.secondary">
                    Publication : {featured.date}
                  </Typography>

                  <Typography color="text.secondary">
                    {featured.pages} pages
                  </Typography>

                  <Typography
                    sx={{
                      mt: 4,
                      fontSize: "2rem",
                      fontWeight: 900,
                      color: "#e40813",
                    }}
                  >
                    {featured.prix.toLocaleString()} FCFA
                  </Typography>

                  <Divider sx={{ my: 4 }} />

                  <Stack
                    direction={{
                      xs: "column",
                      sm: "row",
                    }}
                    spacing={2}
                  >
                    <Button
                      startIcon={<VisibilityOutlinedIcon />}
                      variant="outlined"
                      sx={{
                        borderRadius: 0.5,
                      }}
                    >
                      Aperçu
                    </Button>

                    <Button
                      startIcon={<ShoppingCartOutlinedIcon />}
                      variant="contained"
                      sx={{
                        bgcolor: "#e40813",
                        "&:hover": {
                          bgcolor: "#c60610",
                        },
                        borderRadius: 0.5,
                      }}
                    >
                      Acheter maintenant
                    </Button>
                  </Stack>
                </CardContent>
              </Grid>
            </Grid>
          </Card>
        </Container>
      )}

      {/* TOUS LES NUMEROS */}
      <Container maxWidth="lg" sx={{ pb: 10 }}>
        <Typography
          variant="h4"
          sx={{
            mb: 4,
            fontWeight: 800,
          }}
        >
          Tous les numéros
        </Typography>

        <Grid container spacing={4}>
          {journals.map((journal) => (
            <Grid
              key={journal.id}
              size={{
                xs: 12,
                sm: 6,
                md: 3,
              }}
            >
              <Card
                elevation={0}
                sx={{
                  border: "1px solid rgba(0,0,0,.08)",
                  height: "100%",
                  transition: ".3s",

                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 10px 25px rgba(0,0,0,.08)",
                  },
                  borderRadius: "0, 0.5",
                }}
              >
                <CardMedia
                  component="img"
                  image={journal.image}
                  sx={{
                    height: 340,
                  }}
                />

                <CardContent>
                  <Typography
                    sx={{
                      color: "#e40813",
                      fontWeight: 700,
                      mb: 1,
                    }}
                  >
                    {journal.numero}
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 700,
                      minHeight: 72,
                    }}
                  >
                    {journal.titre}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    {journal.date}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 2,
                      fontWeight: 800,
                      fontSize: "1.2rem",
                    }}
                  >
                    {journal.prix.toLocaleString()} FCFA
                  </Typography>

                  <Stack spacing={1} sx={{ mt: 3 }}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<VisibilityOutlinedIcon />}
                      sx={{ borderRadius: 0.5 }}
                    >
                      Aperçu
                    </Button>

                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<ShoppingCartOutlinedIcon />}
                      sx={{
                        bgcolor: "#e40813",
                        "&:hover": {
                          bgcolor: "#c60610",
                        },
                        borderRadius: 0.5,
                      }}
                    >
                      Acheter
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ABONNEMENT */}
      <Box
        sx={{
          bgcolor: "#111",
          color: "#fff",
          py: 10,
        }}
      >
        <Container maxWidth="md">
          <Stack spacing={3} sx={{ alignItems: "center" }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                textAlign: "center",
              }}
            >
              Accès illimité à toutes nos éditions
            </Typography>

            <Typography
              sx={{
                textAlign: "center",
                opacity: 0.8,
              }}
            >
              Souscrivez à un abonnement annuel et consultez tous les numéros du
              Forum du Développement.
            </Typography>

            <Typography
              sx={{
                fontSize: "2.5rem",
                fontWeight: 900,
                color: "#e40813",
              }}
            >
              10 000 FCFA / an
            </Typography>

            <Button
              size="large"
              variant="contained"
              startIcon={<DownloadOutlinedIcon />}
              sx={{
                bgcolor: "#e40813",
                borderRadius: 0.5,
              }}
            >
              S'abonner maintenant
            </Button>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
