import type { CatalogDrill } from "@/types";

const uebenGlob = import.meta.glob<string>("./Üben/**/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
  query: "?url",
});

function titleFromGlobKey(key: string): string {
  const rel = key.replace(/^\.\/Üben\//, "");
  const segments = rel.split("/").filter(Boolean);
  if (segments.length === 0) return rel;

  const file = segments.pop() ?? "";
  const dirs = segments.map((s) => s.replace(/_/g, " "));
  const base = file.replace(/\.[^.]+$/i, "").replace(/_/g, " ");
  const isGenericShot =
    /^Bildschirmfoto\b/i.test(file) ||
    /^Screenshot\b/i.test(file) ||
    /^IMG[_-]?\d/i.test(file);

  if (dirs.length >= 1 && isGenericShot) {
    const topic = dirs[0];
    const rest = dirs.slice(1).join(" – ");
    return rest ? `${topic}: ${rest}` : topic;
  }

  return dirs.length ? `${dirs.join(" – ")} – ${base}` : base;
}

function idFromGlobKey(key: string): string {
  return `ueben:${encodeURIComponent(key)}`;
}

/** Alle unter `src/data/Üben/` gefundenen Bilder als Übungen (Build-Zeit). */
export const UEBEN_CATALOG: CatalogDrill[] = Object.keys(uebenGlob)
  .sort((a, b) => a.localeCompare(b, "de"))
  .map((key) => ({
    id: idFromGlobKey(key),
    title: titleFromGlobKey(key),
    defaultMinutes: 15,
    tags: ["Üben"],
    imageUrl: uebenGlob[key],
  }));

export function findUebenDrillById(id: string | null | undefined): CatalogDrill | undefined {
  if (!id?.startsWith("ueben:")) return undefined;
  return UEBEN_CATALOG.find((d) => d.id === id);
}
