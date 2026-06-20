
import { getNestedValue } from "./fetchData.js";

const isMissing = (val) => {
  if (val == null) return true;

  if (typeof val === "string") {
    const cleaned = val.trim().toLowerCase();
    return (
      cleaned === "" ||
      cleaned === "—" ||
      cleaned === "-" ||
      cleaned === "unknown" ||
      cleaned === "n/a" ||
      cleaned === "not found"
    );
  }

  return false;
};

export const sortHeroes = (heroes, key, direction = "asc") => {
  if (!key || !heroes.length) return [...heroes];

  const dir = direction === "asc" ? 1 : -1;

  return [...heroes].sort((a, b) => {
    const valA = getNestedValue(a, key);
    const valB = getNestedValue(b, key);

    const aMissing = isMissing(valA);
    const bMissing = isMissing(valB);

    // ✅ ALWAYS last
    if (aMissing && bMissing) return 0;
    if (aMissing) return 1;
    if (bMissing) return -1;

    // numeric comparison
    const numA = Number(valA);
    const numB = Number(valB);

    if (!isNaN(numA) && !isNaN(numB)) {
      return (numA - numB) * dir;
    }

    // string comparison
    return (
      String(valA).toLowerCase().localeCompare(String(valB).toLowerCase()) *
      dir
    );
  });
};