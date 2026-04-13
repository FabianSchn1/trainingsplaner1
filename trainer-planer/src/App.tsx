import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { RequireAuth } from "@/components/RequireAuth";
import { Layout } from "@/components/Layout";
import { LoginPage } from "@/pages/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { TrainingPlanPage } from "@/pages/TrainingPlanPage";
import { CatalogPage } from "@/pages/CatalogPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/anmelden" element={<LoginPage />} />
        <Route path="/registrieren" element={<RegisterPage />} />
        <Route element={<RequireAuth />}>
          <Route element={<Layout />}>
            <Route path="/" element={<TrainingPlanPage />} />
            <Route path="/katalog" element={<CatalogPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
