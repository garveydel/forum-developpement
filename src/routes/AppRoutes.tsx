import { Routes, Route } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import HomePage from "../pages/Home/HomePage";
import JournauxPage from "../pages/Kiosque/JournauxPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/kiosque" element={<JournauxPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
