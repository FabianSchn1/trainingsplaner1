import { FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { setLoggedIn } from "@/auth/session";
import "./LoginPage.css";

function LoginHeroArt() {
  return (
    <div className="login-hero" aria-hidden>
      <svg className="login-hero__svg" viewBox="0 0 96 96">
        <defs>
          <linearGradient id="loginGrass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5ee984" />
            <stop offset="55%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
        </defs>
        <rect width="96" height="96" rx="18" fill="url(#loginGrass)" />
        <circle cx="48" cy="52" r="24" fill="#fafafa" stroke="#1e293b" strokeWidth="1.2" />
        <path
          fill="#1e293b"
          d="M48 36l6.5 4.7-2.5 7.6H44l-2.5-7.6L48 36zm-12.2 8.8l6.4 4.8 2.4-7.5-6.5-2.5a16 16 0 0 0-2.3 5.2zm24.4 0a16 16 0 0 0-2.3-5.2l-6.5 2.5 2.4 7.5 6.4-4.8zm-18.6 14.4l6.5-2.5-6.4-4.8a15.8 15.8 0 0 0-.1 7.3zm12.8 0a15.8 15.8 0 0 0-.1-7.3l-6.4 4.8 6.5 2.5zm-6.4 3.1L44 68.5h8l-4-6.9-4 6.9z"
        />
      </svg>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!user.trim() || !pass.trim()) {
      setError(true);
      return;
    }
    setError(false);
    setLoggedIn(true, user.trim());
    navigate(from === "/anmelden" ? "/" : from, { replace: true });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <LoginHeroArt />
        <h1 className="login-card__title">FV Ravensburg Trainingsplaner</h1>
        <p className="login-card__subtitle">Grundlagenbereich</p>

        <form className="login-form" onSubmit={onSubmit} noValidate>
          <label className="login-field">
            <span className="login-field__label">Benutzername</span>
            <input
              type="text"
              name="username"
              autoComplete="username"
              placeholder="Ihr Benutzername"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="login-field__input"
            />
          </label>
          <label className="login-field">
            <span className="login-field__label">Passwort</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="Ihr Passwort"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="login-field__input"
            />
          </label>
          {error && <p className="login-form__error">Bitte Benutzername und Passwort eingeben.</p>}
          <button type="submit" className="login-form__submit">
            Anmelden
          </button>
        </form>

        <Link to="/registrieren" className="login-card__register">
          Noch kein Konto? Hier registrieren
        </Link>
      </div>
    </div>
  );
}
