import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import DashboardPage from "../pages/DashboardPage";
import IncidentPage from "../pages/IncidentPage";
import ApisPage from "../pages/ApisPage";
import AiAssistantPage from "../pages/AiAssistantPage";
import DashboardLayout from "../layouts/DashboardLayout";

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Cinematic Landing Page Route */}
      <Route path="/" element={<LandingPage />} />

      {/* Premium Dashboard Layout wrapped interior pages */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/incident/:id" element={<IncidentPage />} />
        <Route path="/apis" element={<ApisPage />} />
        <Route path="/ai-assistant" element={<AiAssistantPage />} />
      </Route>

      {/* Fallback routing */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
export default AppRoutes;
