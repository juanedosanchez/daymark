import { NextResponse } from "next/server";

/**
 * Returns one real "On this day" event for today's date, from Wikimedia's
 * public on-this-day feed. A single event is chosen deterministically per day
 * so the card is stable across reloads but varies day to day.
 *
 *   GET /api/onthisday  ->  { year: string, event: string } | { year: null, event: null }
 */

type WikiEvent = { year?: number; text?: string };

// Cache the chosen event per MM-DD for the process lifetime.
const cache = new Map<string, { year: string | null; event: string | null }>();

export async function GET() {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const key = `${mm}-${dd}`;

  if (cache.has(key)) {
    return NextResponse.json(cache.get(key), {
      headers: { "Cache-Control": "public, max-age=3600" },
    });
  }

  try {
    const res = await fetch(
      `https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/events/${mm}/${dd}`,
      {
        headers: { "User-Agent": "DailyGamesBot/1.0 (personal project)" },
        signal: AbortSignal.timeout(8000),
      },
    );
    const data = (await res.json()) as { events?: WikiEvent[] };
    const events = (data.events ?? []).filter(
      (e): e is Required<WikiEvent> =>
        typeof e.year === "number" && typeof e.text === "string",
    );

    if (events.length === 0) {
      const empty = { year: null, event: null };
      cache.set(key, empty);
      return NextResponse.json(empty);
    }

    // Deterministic pick: index derived from the day-of-year.
    const dayNumber = Math.floor(
      Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000,
    );
    const chosen = events[dayNumber % events.length];

    const result = { year: String(chosen.year), event: chosen.text };
    cache.set(key, result);
    return NextResponse.json(result, {
      headers: { "Cache-Control": "public, max-age=3600" },
    });
  } catch {
    return NextResponse.json({ year: null, event: null });
  }
}
