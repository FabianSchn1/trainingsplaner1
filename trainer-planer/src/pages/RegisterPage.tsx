import { Link } from "react-router-dom";
import "./LoginPage.css";

export function RegisterPage() {
  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-card__title login-card__title--spaced">Registrierung</h1>
        <p className="login-card__subtitle login-card__subtitle--block">
          Die Selbstregistrierung ist noch nicht freigeschaltet. Bitte wenden Sie sich an Ihre
          Vereinsverwaltung.
        </p>
        <Link to="/anmelden" className="login-card__register">
          ← Zurück zur Anmeldung
        </Link>
      </div>
    </div>
  );
}
