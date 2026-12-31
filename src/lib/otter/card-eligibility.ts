type Context = { condition: number; categories: string[]; scores?: unknown };

const ALWAYS = new Set(["surf", "moon-swim", "venus", "mona", "pearl", "scream", "starry-night", "napoleon", "winter"]);

function score(input: Context, ...keys: string[]): number {
  if (!input.scores || typeof input.scores !== "object") return -1;
  const values = input.scores as Record<string, unknown>;
  for (const key of keys) {
    const value = values[key];
    if (typeof value === "number" && Number.isFinite(value)) return value;
  }
  return -1;
}

// Rank, active status, season and previous ownership are enforced by daily-draw.ts.
export function isEligibleCard(id: string, input: Context): boolean {
  if (ALWAYS.has(id)) return true;
  const has = (...categories: string[]) => categories.some(c => input.categories.includes(c));
  const social = has("dating", "social");
  const rest = has("rest") || input.condition <= 2;
  const money = score(input, "재물일", "재물", "money", "wealth");
  const love = score(input, "연애", "love");
  const people = score(input, "대인관계", "relationship", "relationships");
  const overall = score(input, "전체", "overall", "total");
  switch (id) {
    case "flower": return social;
    case "hot-spring":
    case "kelp-blanket":
    case "tortoise": return rest;
    case "holding-paws": return social || love >= 85 || people >= 85;
    case "tarot-temperance": return has("rest") || input.condition <= 3;
    case "tarot-two-cups": return social || love >= 85;
    case "tarot-eight-pentacles": return has("work", "study", "interview");
    case "tarot-three-cups": return has("social", "family") || people >= 85;
    case "heungbu":
    case "magic-mill": return money >= 90;
    case "gold-axe": return money >= 85;
    case "celestial-fairy": return love >= 90;
    case "kongjwi": return people >= 90;
    case "sun-moon": return overall >= 90;
    // Unknown and unreleased cards cannot enter the new draw pool.
    default: return false;
  }
}
