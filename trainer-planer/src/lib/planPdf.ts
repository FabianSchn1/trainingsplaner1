import { resolveDrill } from "@/data/drillLookup";
import type { TrainingPlan } from "@/types/plan";

const KIND_DE: Record<string, string> = {
  mixed: "Mixed",
  spielen: "Spielen",
  ueben: "Üben",
};

function exerciseTitle(planExercise: { name: string; catalogDrillId: string | null }) {
  if (planExercise.catalogDrillId) {
    const d = resolveDrill(planExercise.catalogDrillId);
    if (d) return d.title;
  }
  return planExercise.name.trim() || "—";
}

export async function downloadTrainingPlanPdf(plan: TrainingPlan) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  const margin = 20;
  let y = margin;

  doc.setFontSize(16);
  doc.setTextColor(30, 58, 138);
  doc.text("FV Ravensburg – Trainingsplan", margin, y);
  y += 12;

  doc.setFontSize(10);
  doc.setTextColor(55, 65, 75);
  doc.text(`Datum: ${plan.date}    Altersgruppe: ${plan.ageGroup}`, margin, y);
  y += 14;

  for (const b of plan.blocks) {
    if (y > 270) {
      doc.addPage();
      y = margin;
    }
    doc.setFontSize(12);
    doc.setTextColor(30, 58, 138);
    doc.text(`Block: ${KIND_DE[b.kind] ?? b.kind}`, margin, y);
    y += 8;

    doc.setFontSize(10);
    doc.setTextColor(55, 65, 75);
    for (const ex of b.exercises) {
      if (y > 285) {
        doc.addPage();
        y = margin;
      }
      doc.text(`• ${exerciseTitle(ex)} (${ex.minutes} Min.)`, margin + 4, y);
      y += 6;
    }
    y += 4;
  }

  doc.save(`Trainingsplan_${plan.date}.pdf`);
}
