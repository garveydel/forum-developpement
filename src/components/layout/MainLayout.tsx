import { Box, Toolbar } from "@mui/material";

import { Outlet } from "react-router-dom";

import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";

const MainLayout = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#ffffff",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      <Toolbar />
      <Toolbar />

      <Box>
        <Outlet />
      </Box>

      <Footer />
    </Box>
  );
};

export default MainLayout;
