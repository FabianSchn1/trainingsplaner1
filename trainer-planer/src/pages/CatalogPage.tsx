import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CATALOG } from "@/data/catalog";
import "./CatalogPage.css";

export function CatalogPage() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string | "all">("all");

  const tags = useMemo(() => {
    const s = new Set<string>();
    CATALOG.forEach((d) => d.tags.forEach((t) => s.add(t)));
    return [...s].sort((a, b) => a.localeCompare(b, "de"));
  }, []);

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();
    return CATALOG.filter((d) => {
      const okTag = tag === "all" || d.tags.includes(tag);
      if (!okTag) return false;
      if (!query) return true;
      return (
        d.title.toLowerCase().includes(query) ||
        (d.description?.toLowerCase().includes(query) ?? false) ||
        d.tags.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [q, tag]);

  return (
    <div className="catalog-page">
      <nav className="catalog-page__bar" aria-label="Zurück">
        <Link to="/" className="catalog-page__back">
          ← Zum Trainingsplan
        </Link>
      </nav>
      <header className="catalog-page__head">
        <h1 className="catalog-page__title">Übungskatalog</h1>
        <p className="catalog-page__sub">
          Übersicht der Übungen – im Trainingsplan per Dropdown „Übung auswählen“ zuweisbar.
        </p>
      </header>

      <div className="catalog-filters">
        <input
          type="search"
          className="catalog-filters__search"
          placeholder="Suche nach Titel, Tag …"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="tag-chips" role="tablist" aria-label="Filter nach Tag">
          <button
            type="button"
            role="tab"
            aria-selected={tag === "all"}
            className={`tag-chip${tag === "all" ? " tag-chip--on" : ""}`}
            onClick={() => setTag("all")}
          >
            Alle
          </button>
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tag === t}
              className={`tag-chip${tag === t ? " tag-chip--on" : ""}`}
              onClick={() => setTag(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <ul className="catalog-list">
        {list.map((d) => (
          <li key={d.id} className="catalog-card">
            <div className="catalog-card__top">
              <h2 className="catalog-card__title">{d.title}</h2>
              <span className="catalog-card__badge">{d.defaultMinutes} Min.</span>
            </div>
            {d.description && <p className="catalog-card__desc">{d.description}</p>}
            <ul className="catalog-card__tags">
              {d.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
