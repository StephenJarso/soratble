let normalizedHeroes = [];
let isDataLoaded = false;

const extractNumericValue = (value, unit = null) => {
  if (!value || value === "-") return null;
  if (Array.isArray(value)) {
    const preferred = value.find((v) => v && v.includes(unit)) || value[0];
    value = preferred;
  }
  if (typeof value !== "string") return null;
  const numbers = value.match(/[\d.]+/g);
  if (!numbers || numbers.length === 0) return null;
  if (unit === "cm" && value.includes("'")) {
    const feet = parseFloat(numbers[0]) || 0;
    const inches = parseFloat(numbers[1]) || 0;
    return Math.round(feet * 30.48 + inches * 2.54);
  }
  return parseFloat(numbers[0]);
};

const getNestedValue = (obj, path, defaultValue = null) => {
  if (!obj || !path) return defaultValue;
  return path.split(".").reduce((acc, part) => {
    return acc && acc[part] !== undefined ? acc[part] : defaultValue;
  }, obj);
};

const normalizeHero = (hero) => {
  if (!hero) return null;
  const heightRaw = getNestedValue(hero, "appearance.height", []);
  const weightRaw = getNestedValue(hero, "appearance.weight", []);
  return {
    id: hero.id || null,
    name: hero.name || "Unknown",
    slug: hero.slug || "",
    fullName: getNestedValue(hero, "biography.fullName", "Unknown"),
    alterEgos: getNestedValue(hero, "biography.alterEgos", null),
    aliases: getNestedValue(hero, "biography.aliases", []),
    placeOfBirth: getNestedValue(hero, "biography.placeOfBirth", "Unknown"),
    firstAppearance: getNestedValue(hero, "biography.firstAppearance", null),
    publisher: getNestedValue(hero, "biography.publisher", "Unknown"),
    alignment: getNestedValue(hero, "biography.alignment", "neutral"),
    gender: getNestedValue(hero, "appearance.gender", "Unknown"),
    race: getNestedValue(hero, "appearance.race", "Unknown"),
    eyeColor: getNestedValue(hero, "appearance.eyeColor", "Unknown"),
    hairColor: getNestedValue(hero, "appearance.hairColor", "Unknown"),
    height: {
      raw: Array.isArray(heightRaw) ? heightRaw.join(" / ") : heightRaw,
      cm: extractNumericValue(heightRaw, "cm"),
      inches: extractNumericValue(heightRaw, null),
    },
    weight: {
      raw: Array.isArray(weightRaw) ? weightRaw.join(" / ") : weightRaw,
      kg: extractNumericValue(weightRaw, "kg"),
      lbs: extractNumericValue(weightRaw, null),
    },
    powerstats: {
      intelligence: getNestedValue(hero, "powerstats.intelligence", 0),
      strength: getNestedValue(hero, "powerstats.strength", 0),
      speed: getNestedValue(hero, "powerstats.speed", 0),
      durability: getNestedValue(hero, "powerstats.durability", 0),
      power: getNestedValue(hero, "powerstats.power", 0),
      combat: getNestedValue(hero, "powerstats.combat", 0),
    },
    occupation: getNestedValue(hero, "work.occupation", null),
    base: getNestedValue(hero, "work.base", null),
    groupAffiliation: getNestedValue(
      hero,
      "connections.groupAffiliation",
      null,
    ),
    relatives: getNestedValue(hero, "connections.relatives", null),
    images: {
      xs: getNestedValue(hero, "images.xs", null),
      sm: getNestedValue(hero, "images.sm", null),
      md: getNestedValue(hero, "images.md", null),
      lg: getNestedValue(hero, "images.lg", null),
    },
  };
};

const fetchSuperheroData = async (
  url = "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json",
) => {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const rawData = await response.json();
    if (!Array.isArray(rawData))
      throw new Error("Invalid data format: expected an array");
    normalizedHeroes = rawData
      .map(normalizeHero)
      .filter((hero) => hero !== null);
    isDataLoaded = true;
    return normalizedHeroes;
  } catch (error) {
    isDataLoaded = false;
    normalizedHeroes = [];
    throw new Error(`Failed to load superhero data: ${error.message}`);
  }
};

const getNormalizedHeroes = () => [...normalizedHeroes];

const isDataReady = () => isDataLoaded;

const getHeroById = (id) => {
  const numericId = typeof id === "string" ? parseInt(id, 10) : id;
  return normalizedHeroes.find((hero) => hero.id === numericId) || null;
};

export {
  fetchSuperheroData,
  getNormalizedHeroes,
  isDataReady,
  getHeroById,
  normalizeHero,
  extractNumericValue,
  getNestedValue,
};
