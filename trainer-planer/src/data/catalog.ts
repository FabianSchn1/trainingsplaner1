import type { CatalogDrill } from "@/types";

export const CATALOG: CatalogDrill[] = [
  {
    id: "c1",
    title: "Lauf-ABC & Koordination",
    defaultMinutes: 12,
    tags: ["Aufwärmen", "Technik"],
    description: "Hüftkreisen, Kniehebelauf, Seitwärtswechsel.",
  },
  {
    id: "c2",
    title: "Passen im Quadrat",
    defaultMinutes: 15,
    tags: ["Technik", "Hauptteil"],
    description: "4 Stationen, Wechsel nach X Pässen.",
  },
  {
    id: "c3",
    title: "Torschusstraining",
    defaultMinutes: 20,
    tags: ["Abschluss", "Hauptteil"],
    description: "Variierte Abschlüsse aus dem Spiel heraus.",
  },
  {
    id: "c4",
    title: "Spielform 5v5 + Joker",
    defaultMinutes: 25,
    tags: ["Hauptteil", "Spiel"],
    description: "Kleinfeld mit Überzahlvarianten.",
  },
  {
    id: "c5",
    title: "Auslaufen & Dehnen",
    defaultMinutes: 10,
    tags: ["Abschluss"],
    description: "Lockeres Joggen, statische Dehnung.",
  },
  {
    id: "c6",
    title: "Standardsituationen",
    defaultMinutes: 15,
    tags: ["Taktik"],
    description: "Ecken, Freistöße, Einwürfe.",
  },
];
