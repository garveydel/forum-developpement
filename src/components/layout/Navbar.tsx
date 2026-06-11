import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Typography,
  InputBase,
  Paper,
  Drawer,
  List,
  ListItemButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MenuBookIcon from "@mui/icons-material/MenuBook";

import { useState } from "react";
import logo from "../../assets/images/logo.png";
import { useNavigate } from "react-router-dom";

const navLinks = [
  "Actualités",
  "Initiatives",
  "Entrepreneuriat",
  "Innovation",
  "Développement Local",
  "Formation",
  "Portraits",
  "Grand Angle",
  "Opinion",
  "Le Kiosque",
];

const infoLinks = [
  "À propos de nous",
  "Notre mission",
  "Notre équipe",
  "Nos activités",
  "Nos partenaires",
];

const menuSections = [
  {
    title: "Navigation",
    items: navLinks,
  },
  {
    title: "Institutionnel",
    items: infoLinks,
  },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <AppBar
      elevation={0}
      sx={{
        background: "#ffffff",
        borderBottom: "1px solid rgba(0,0,0,.08)",
      }}
    >
      <Container maxWidth="xl">
        {/* 🔝 TOP BAR */}
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            py: 1,
            minHeight: isMobile ? 56 : 72,
          }}
        >
          {/* LEFT */}
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Stack
              direction="row"
              spacing={0.5}
              sx={{
                cursor: "pointer",
                color: "#111",
                alignItems: "center",
              }}
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />

              {!isMobile && (
                <Typography
                  sx={{
                    fontSize: ".95rem",
                    fontWeight: 600,
                  }}
                >
                  Menu
                </Typography>
              )}
            </Stack>
            {!isMobile && (
              <Paper
                sx={{
                  display: "flex",
                  alignItems: "center",
                  px: 2,
                  py: 0.5,
                  borderRadius: 0.5,
                  border: "1px solid rgba(0,0,0,.1)",
                  width: 260,
                }}
              >
                <SearchIcon sx={{ fontSize: 18, mr: 1, color: "#666" }} />

                <InputBase
                  placeholder="Rechercher..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  sx={{ fontSize: ".9rem" }}
                />
              </Paper>
            )}
          </Stack>

          {/* CENTER LOGO */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              height: isMobile ? 48 : 64,
            }}
          >
            <Box
              onClick={() => navigate("/")}
              component="img"
              src={logo}
              alt="Logo"
              sx={{
                height: isMobile ? 32 : 45,
                width: "auto",
                objectFit: "contain",
                cursor: "pointer",
              }}
            />
          </Box>

          {/* RIGHT */}
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            {!isMobile && (
              <Button
                onClick={() => navigate("/kiosque")}
                startIcon={<MenuBookIcon />}
                sx={{ color: "#111", fontWeight: 600 }}
              >
                Le Kiosque
              </Button>
            )}

            <IconButton
              sx={{
                color: "#111",
                p: isMobile ? 0.5 : 2,
              }}
            >
              <AccountCircleIcon />
            </IconButton>

            <Button
              variant="contained"
              size={isMobile ? "small" : "medium"}
              onClick={() => navigate(isMobile ? "/kiosque" : "/subscribe")}
              startIcon={isMobile ? <MenuBookIcon /> : undefined}
              sx={{
                background: "#e40813",
                borderRadius: 0.5,
                px: isMobile ? 2 : 3,
                py: 1,
                fontWeight: 700,
                boxShadow: "none",
                whiteSpace: "nowrap",

                "&:hover": {
                  background: "#c60610",
                },
              }}
            >
              {isMobile ? "Le Kiosque" : "S'abonner"}
            </Button>
          </Stack>
        </Toolbar>

        {/* 🔽 SECOND BAR (CATEGORIES) */}
        {!isMobile && (
          <Toolbar
            sx={{
              minHeight: 45,
              borderTop: "1px solid rgba(0,0,0,.06)",
              gap: 3,
              overflowX: "auto",
            }}
          >
            {navLinks.map((item) => (
              <Typography
                key={item}
                sx={{
                  fontSize: ".9rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  color: "#111",
                  position: "relative",

                  "&:hover": {
                    color: "#e40813",
                  },

                  "&::after": {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    bottom: -6,
                    width: 0,
                    height: "2px",
                    background: "#e40813",
                    transition: ".25s",
                  },

                  "&:hover::after": {
                    width: "100%",
                  },
                }}
              >
                {item}
              </Typography>
            ))}
          </Toolbar>
        )}
      </Container>

      {/* MOBILE DRAWER */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        anchor="left"
        slotProps={{
          paper: {
            sx: {
              width: {
                xs: 280,
                sm: 320,
              },
            },
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          {/* Bouton fermeture */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: "1rem",
                fontWeight: 700,
              }}
            >
              Menu
            </Typography>

            <IconButton onClick={() => setDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Recherche */}
          {isMobile && (
            <Paper
              sx={{
                display: "flex",
                alignItems: "center",
                px: 2,
                py: 1,
                mb: 3,
                borderRadius: 0.5,
                border: "1px solid rgba(0,0,0,.1)",
              }}
            >
              <SearchIcon sx={{ mr: 1 }} />

              <InputBase
                fullWidth
                placeholder="Rechercher..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </Paper>
          )}

          {/* Liste */}
          {menuSections.map((section) => (
            <Box key={section.title} sx={{ mb: 3 }}>
              <Typography
                sx={{
                  fontSize: ".85rem",
                  fontWeight: 700,
                  color: "#e40813",
                  mb: 1,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                {section.title}
              </Typography>

              <List disablePadding>
                {section.items.map((item) => (
                  <ListItemButton
                    key={item}
                    sx={{
                      borderBottom: "1px solid rgba(0,0,0,.06)",
                      py: 1.5,
                    }}
                    onClick={() => setDrawerOpen(false)}
                  >
                    {item}
                  </ListItemButton>
                ))}
              </List>
            </Box>
          ))}
        </Box>
      </Drawer>
    </AppBar>
  );
}
