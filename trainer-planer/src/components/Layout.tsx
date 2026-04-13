import { Outlet } from "react-router-dom";
import "./Layout.css";

/** Minimale Hülle: Haupt-UI (Trainingsplan) bringt die Kopfzeile selbst mit. */
export function Layout() {
  return (
    <div className="layout layout--shell">
      <Outlet />
    </div>
  );
}
