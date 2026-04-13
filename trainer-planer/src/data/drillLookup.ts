import { CATALOG } from "@/data/catalog";
import { findUebenDrillById, UEBEN_CATALOG } from "@/data/uebenCatalog";
import type { CatalogDrill } from "@/types";

export function resolveDrill(id: string | null | undefined): CatalogDrill | undefined {
  if (!id) return undefined;
  const u = findUebenDrillById(id);
  if (u) return u;
  return CATALOG.find((c) => c.id === id);
}

export function drillsForBlockKind(kind: "mixed" | "spielen" | "ueben"): CatalogDrill[] {
  return kind === "ueben" ? UEBEN_CATALOG : CATALOG;
}
