export type PlanBlockKind = "mixed" | "spielen" | "ueben";

export interface PlanExercise {
  id: string;
  name: string;
  catalogDrillId: string | null;
  minutes: number;
}

export interface PlanBlock {
  id: string;
  kind: PlanBlockKind;
  expanded: boolean;
  exercises: PlanExercise[];
}

export interface TrainingPlan {
  /** ISO YYYY-MM-DD */
  date: string;
  ageGroup: string;
  blocks: PlanBlock[];
}
