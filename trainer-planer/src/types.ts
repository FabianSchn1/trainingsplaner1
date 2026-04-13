export type BlockKind = "aufwarmen" | "hauptteil" | "abschluss";

export interface DrillRef {
  id: string;
  title: string;
  minutes: number;
  notes?: string;
}

export interface SessionBlock {
  id: string;
  kind: BlockKind;
  drills: DrillRef[];
}

export interface TrainingSession {
  id: string;
  title: string;
  /** ISO date YYYY-MM-DD */
  date: string;
  /** Optional time HH:mm */
  time?: string;
  location?: string;
  blocks: SessionBlock[];
}

export interface CatalogDrill {
  id: string;
  title: string;
  defaultMinutes: number;
  tags: string[];
  description?: string;
  /** Gesetztes Vorschaubild (z. B. Üben-Assets aus `src/data/Üben/`) */
  imageUrl?: string;
}
