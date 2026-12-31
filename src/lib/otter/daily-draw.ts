import { isEligibleCard } from "./card-eligibility";
import { randomInt } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

type Rank = "N" | "R" | "S";

type Card = {
  id: string;
  rank: "R" | "S";
  season_months: number[] | null;
};

export async function drawDailyOtter(input: {
  userId: string;
  date: string;
  categories: string[];
  condition: number;
  scores?: unknown;
}) {
  const secret = process.env.SUPABASE_SECRET_KEY;

  if (!secret) {
    console.warn("[otter] Server key missing");
    return null;
  }

  const db = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    secret,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );

  const findExisting = () =>
    db.from("otter_daily_draws")
      .select("rank,card_id")
      .eq("user_id", input.userId)
      .eq("draw_date", input.date)
      .maybeSingle();

  const existing = await findExisting();

  if (existing.error) {
    throw new Error("Otter lookup failed");
  }

  if (existing.data) {
    return {
      rank: existing.data.rank as Rank,
      cardId: existing.data.card_id,
      newlyDiscovered: false,
    };
  }

  const roll = randomInt(100);

  let rank: Rank =
    roll < 5 ? "S" :
    roll < 20 ? "R" : "N";

  let cardId: string | null = null;

  if (rank !== "N") {
    const { data: catalog, error } = await db
      .from("otter_card_catalog")
      .select("id,rank,season_months")
      .eq("active", true)
      .eq("rank", rank);

    if (error) {
      throw new Error("Otter catalog failed");
    }

    const owned = await db
      .from("otter_daily_draws")
      .select("card_id")
      .eq("user_id", input.userId)
      .not("card_id", "is", null);

    if (owned.error) {
      throw new Error("Otter collection failed");
    }

    const ownedIds = new Set(
      (owned.data ?? []).map(item => item.card_id)
    );

    const month = Number(input.date.slice(5, 7));

    const candidates = ((catalog ?? []) as Card[])
      .filter(card => {
        if (ownedIds.has(card.id)) return false;

        if (
          card.season_months &&
          !card.season_months.includes(month)
        ) return false;

        return true;
      });

    if (candidates.length > 0) {
      const scores = (input.scores ?? {}) as Record<string, number>;
      const has = (...keys: string[]) =>
        keys.some(key => input.categories.includes(key));

      const specialMatches: Record<string, boolean> = {
        "surf": (scores["전체"] ?? 0) >= 85,
        "scream": has("work", "interview"),
        "moon-swim": has("rest") || input.condition <= 2,
        "starry-night": has("rest"),
        "venus": (scores["재물일"] ?? scores["재물"] ?? 0) >= 85,
        "napoleon": has("work", "study", "interview"),
        "pearl": has("dating"),
      };

      const weighted = candidates.flatMap(card => {
        const matched = card.rank === "R"
          ? isEligibleCard(card.id, input)
          : specialMatches[card.id] === true;
        return matched ? [card, card] : [card];
      });

      cardId = weighted[randomInt(weighted.length)].id;
    } else {
      rank = "N";
    }
  }

  const { error: insertError } = await db
    .from("otter_daily_draws")
    .insert({
      user_id: input.userId,
      draw_date: input.date,
      rank,
      card_id: cardId,
    });

  if (insertError?.code === "23505") {
    const first = await findExisting();

    if (!first.error && first.data) {
      return {
        rank: first.data.rank as Rank,
        cardId: first.data.card_id,
        newlyDiscovered: false,
      };
    }
  }

  if (insertError) {
    throw new Error("Otter save failed");
  }

  return {
    rank,
    cardId,
    newlyDiscovered: cardId !== null,
  };
}
