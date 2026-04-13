import type { PlanBlock, PlanExercise, TrainingPlan } from "@/types/plan";

const KEY = "fv_trainingsplan.v1";

function uid() {
  return crypto.randomUUID();
}

function emptyExercise(minutes = 15): PlanExercise {
  return { id: uid(), name: "", catalogDrillId: null, minutes };
}

function block(kind: PlanBlock["kind"], minutes: number): PlanBlock {
  return {
    id: uid(),
    kind,
    expanded: true,
    exercises: [emptyExercise(minutes)],
  };
}

export function createDefaultPlan(): TrainingPlan {
  const today = new Date().toISOString().slice(0, 10);
  return {
    date: today,
    ageGroup: "U11",
    blocks: [
      block("mixed", 15),
      block("spielen", 15),
      block("ueben", 20),
      block("spielen", 20),
    ],
  };
}

export function loadPlan(): TrainingPlan {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const p = createDefaultPlan();
      savePlan(p);
      return p;
    }
    const data = JSON.parse(raw) as TrainingPlan;
    if (!data?.blocks || !Array.isArray(data.blocks)) {
      const p = createDefaultPlan();
      savePlan(p);
      return p;
    }
    return {
      date: typeof data.date === "string" ? data.date : createDefaultPlan().date,
      ageGroup: typeof data.ageGroup === "string" ? data.ageGroup : "U11",
      blocks: data.blocks.map((b) => ({
        id: typeof b.id === "string" ? b.id : uid(),
        kind: b.kind === "mixed" || b.kind === "spielen" || b.kind === "ueben" ? b.kind : "mixed",
        expanded: typeof b.expanded === "boolean" ? b.expanded : true,
        exercises: Array.isArray(b.exercises)
          ? b.exercises.map((ex) => ({
              id: typeof ex.id === "string" ? ex.id : uid(),
              name: typeof ex.name === "string" ? ex.name : "",
              catalogDrillId:
                ex.catalogDrillId === null || typeof ex.catalogDrillId === "string"
                  ? ex.catalogDrillId
                  : null,
              minutes: typeof ex.minutes === "number" ? ex.minutes : 15,
            }))
          : [emptyExercise(15)],
      })),
    };
  } catch {
    const p = createDefaultPlan();
    savePlan(p);
    return p;
  }
}

export function savePlan(plan: TrainingPlan) {
  localStorage.setItem(KEY, JSON.stringify(plan));
}
