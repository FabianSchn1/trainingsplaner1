import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { setLoggedIn, getUsername } from "@/auth/session";
import { drillsForBlockKind, resolveDrill } from "@/data/drillLookup";
import { downloadTrainingPlanPdf } from "@/lib/planPdf";
import { loadPlan, savePlan } from "@/storage/planStorage";
import type { CatalogDrill } from "@/types";
import type { PlanBlock, PlanExercise, TrainingPlan } from "@/types/plan";
import "./TrainingPlanPage.css";

const AGE_GROUPS = [
  "U7",
  "U8",
  "U9",
  "U10",
  "U11",
  "U12",
  "U13",
  "U14",
  "U15",
  "U16",
  "U17",
  "U19",
  "Senioren",
] as const;

const BLOCK_TITLE: Record<PlanBlock["kind"], string> = {
  mixed: "Block: Mixed",
  spielen: "Block: Spielen",
  ueben: "Block: Üben",
};

function uid() {
  return crypto.randomUUID();
}

function emptyExercise(minutes = 15): PlanExercise {
  return { id: uid(), name: "", catalogDrillId: null, minutes };
}

function blockMinutes(b: PlanBlock): number {
  return b.exercises.reduce((s, e) => s + e.minutes, 0);
}

function HeaderLogo() {
  return (
    <svg className="plan-header__logo-svg" viewBox="0 0 96 96" aria-hidden>
      <defs>
        <linearGradient id="planGrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5ee984" />
          <stop offset="55%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="18" fill="url(#planGrass)" />
      <circle cx="48" cy="52" r="24" fill="#fafafa" stroke="#1e293b" strokeWidth="1.2" />
      <path
        fill="#1e293b"
        d="M48 36l6.5 4.7-2.5 7.6H44l-2.5-7.6L48 36zm-12.2 8.8l6.4 4.8 2.4-7.5-6.5-2.5a16 16 0 0 0-2.3 5.2zm24.4 0a16 16 0 0 0-2.3-5.2l-6.5 2.5 2.4 7.5 6.4-4.8zm-18.6 14.4l6.5-2.5-6.4-4.8a15.8 15.8 0 0 0-.1 7.3zm12.8 0a15.8 15.8 0 0 0-.1-7.3l-6.4 4.8 6.5 2.5zm-6.4 3.1L44 68.5h8l-4-6.9-4 6.9z"
      />
    </svg>
  );
}

function IconDownload({ className }: { className?: string }) {
  return (
    <svg className={className} width={18} height={18} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M12 3a1 1 0 0 1 1 1v9.59l2.3-2.29a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 1.4-1.42L11 13.59V4a1 1 0 0 1 1-1zm6 14a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2a1 1 0 1 1 2 0v2h10v-2a1 1 0 0 1 1-1z"
      />
    </svg>
  );
}

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg className={className} width={18} height={18} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M8 2a1 1 0 0 1 1 1v1h6V3a1 1 0 1 1 2 0v1h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 1-1zm11 9H5v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9z"
      />
    </svg>
  );
}

export function TrainingPlanPage() {
  const navigate = useNavigate();
  const [plan, setPlan] = useState<TrainingPlan>(() => loadPlan());
  const [savedFlash, setSavedFlash] = useState(false);
  const u = getUsername();
  const userLine = u ? `Grundlagenbereich • ${u}` : "Grundlagenbereich";

  const persistSave = () => {
    savePlan(plan);
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2200);
  };

  const logout = () => {
    setLoggedIn(false);
    navigate("/anmelden", { replace: true });
  };

  const updateBlock = (blockId: string, fn: (b: PlanBlock) => PlanBlock) => {
    setPlan((p) => ({
      ...p,
      blocks: p.blocks.map((b) => (b.id === blockId ? fn(b) : b)),
    }));
  };

  const toggleBlock = (blockId: string) => {
    updateBlock(blockId, (b) => ({ ...b, expanded: !b.expanded }));
  };

  const addExercise = (blockId: string) => {
    updateBlock(blockId, (b) => ({
      ...b,
      exercises: [...b.exercises, emptyExercise(15)],
    }));
  };

  const removeExercise = (blockId: string, exerciseId: string) => {
    updateBlock(blockId, (b) => {
      const next = b.exercises.filter((e) => e.id !== exerciseId);
      return {
        ...b,
        exercises: next.length ? next : [emptyExercise(15)],
      };
    });
  };

  const patchExercise = (
    blockId: string,
    exerciseId: string,
    fn: (e: PlanExercise) => PlanExercise
  ) => {
    updateBlock(blockId, (b) => ({
      ...b,
      exercises: b.exercises.map((e) => (e.id === exerciseId ? fn(e) : e)),
    }));
  };

  const onCatalogSelect = (blockId: string, exerciseId: string, value: string) => {
    const drill = resolveDrill(value || null);
    patchExercise(blockId, exerciseId, (e) => ({
      ...e,
      catalogDrillId: value || null,
      name: drill ? drill.title : e.name,
      minutes: drill ? drill.defaultMinutes : e.minutes,
    }));
  };

  return (
    <div className="plan-page">
      <div className="plan-page__inner">
        <header className="plan-header-card">
          <div className="plan-header-card__top">
            <div className="plan-header-card__brand">
              <div className="plan-header-card__logo" aria-hidden>
                <HeaderLogo />
              </div>
              <div>
                <h1 className="plan-header-card__title">FV Ravensburg Trainingsplaner</h1>
                <p className="plan-header-card__meta">{userLine}</p>
              </div>
            </div>
            <button type="button" className="plan-btn plan-btn--muted" onClick={logout}>
              Abmelden
            </button>
          </div>

          <div className="plan-header-card__controls">
            <label className="plan-field plan-field--date">
              <span className="plan-field__label">Trainingsdatum</span>
              <span className="plan-field__input-wrap">
                <IconCalendar className="plan-field__icon" />
                <input
                  type="date"
                  className="plan-field__input plan-field__input--date"
                  value={plan.date}
                  onChange={(e) => setPlan((p) => ({ ...p, date: e.target.value }))}
                />
              </span>
            </label>

            <label className="plan-field">
              <span className="plan-field__label">Altersgruppe</span>
              <select
                className="plan-field__input plan-field__select"
                value={plan.ageGroup}
                onChange={(e) => setPlan((p) => ({ ...p, ageGroup: e.target.value }))}
              >
                {AGE_GROUPS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>

            <div className="plan-header-card__actions">
              <button type="button" className="plan-btn plan-btn--primary" onClick={persistSave}>
                Plan speichern
              </button>
              <button
                type="button"
                className="plan-btn plan-btn--primary plan-btn--pdf"
                onClick={() => void downloadTrainingPlanPdf(plan)}
              >
                <IconDownload />
                PDF Export
              </button>
            </div>
          </div>

          {savedFlash && <p className="plan-header-card__saved" role="status">Plan gespeichert.</p>}
        </header>

        <p className="plan-katalog-link">
          <Link to="/katalog">Übungskatalog öffnen</Link>
        </p>

        <h2 className="plan-blocks-heading">Trainingsblöcke</h2>

        <div className="plan-blocks">
          {plan.blocks.map((block) => {
            const baseOptions = drillsForBlockKind(block.kind);
            const seen = new Set(baseOptions.map((d) => d.id));
            const extras: CatalogDrill[] = [];
            for (const ex of block.exercises) {
              if (ex.catalogDrillId && !seen.has(ex.catalogDrillId)) {
                const d = resolveDrill(ex.catalogDrillId);
                if (d) {
                  extras.push(d);
                  seen.add(d.id);
                }
              }
            }
            const drillOptions = [...extras, ...baseOptions];
            const n = block.exercises.length;
            const mins = blockMinutes(block);
            return (
              <section key={block.id} className="plan-block">
                <button
                  type="button"
                  className="plan-block__head"
                  onClick={() => toggleBlock(block.id)}
                  aria-expanded={block.expanded}
                >
                  <span className="plan-block__head-main">
                    <span className="plan-block__title">{BLOCK_TITLE[block.kind]}</span>
                    <span className="plan-block__summary">
                      {n} Übung(en) • {mins} Minuten
                    </span>
                  </span>
                  <span className="plan-block__toggle" aria-hidden>
                    {block.expanded ? "−" : "+"}
                  </span>
                </button>

                {block.expanded && (
                  <div className="plan-block__body">
                    {block.exercises.map((ex) => {
                      const selected = resolveDrill(ex.catalogDrillId);
                      const previewUrl = selected?.imageUrl;
                      return (
                        <div key={ex.id} className="plan-exercise">
                          <div className="plan-exercise__grid">
                            <label className="plan-field plan-field--stack">
                              <span className="plan-field__label">Name</span>
                              <input
                                type="text"
                                className="plan-field__input"
                                placeholder="Keine Übung ausgewählt"
                                value={ex.name}
                                onChange={(e) =>
                                  patchExercise(block.id, ex.id, (x) => ({
                                    ...x,
                                    name: e.target.value,
                                  }))
                                }
                              />
                            </label>
                            <label className="plan-field plan-field--stack">
                              <span className="plan-field__label">Übung auswählen</span>
                              <select
                                className="plan-field__input plan-field__select"
                                value={ex.catalogDrillId ?? ""}
                                onChange={(e) => onCatalogSelect(block.id, ex.id, e.target.value)}
                              >
                                <option value="">Keine Übung</option>
                                {drillOptions.map((c) => (
                                  <option key={c.id} value={c.id}>
                                    {c.title}
                                  </option>
                                ))}
                              </select>
                            </label>
                            <label className="plan-field plan-field--stack plan-field--narrow">
                              <span className="plan-field__label">Dauer (Min.)</span>
                              <input
                                type="number"
                                min={1}
                                max={180}
                                className="plan-field__input"
                                value={ex.minutes}
                                onChange={(e) =>
                                  patchExercise(block.id, ex.id, (x) => ({
                                    ...x,
                                    minutes: Math.max(1, Number(e.target.value) || 1),
                                  }))
                                }
                              />
                            </label>
                          </div>
                          {previewUrl && (
                            <figure className="plan-exercise__preview">
                              <img src={previewUrl} alt="" />
                              <figcaption className="plan-exercise__preview-cap">Vorschau</figcaption>
                            </figure>
                          )}
                          <button
                            type="button"
                            className="plan-exercise__remove"
                            onClick={() => removeExercise(block.id, ex.id)}
                          >
                            Übung entfernen
                          </button>
                        </div>
                      );
                    })}
                    <button
                      type="button"
                      className="plan-block__add"
                      onClick={() => addExercise(block.id)}
                    >
                      + Übung hinzufügen
                    </button>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
