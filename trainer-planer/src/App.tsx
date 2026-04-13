import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { RequireAuth } from "@/components/RequireAuth";

/** GitHub Pages: Vite `base` → BASE_URL; Router erwartet basename ohne trailing slash */
function routerBasename(): string | undefined {
  const raw = import.meta.env.BASE_URL;
  if (raw === "/" || raw === "") return undefined;
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}
import { Layout } from "@/components/Layout";
import { LoginPage } from "@/pages/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { TrainingPlanPage } from "@/pages/TrainingPlanPage";
import { CatalogPage } from "@/pages/CatalogPage";

export function App() {
  return (
    <BrowserRouter basename={routerBasename()}>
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
