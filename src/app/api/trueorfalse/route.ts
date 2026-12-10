import { NextResponse } from "next/server";
import { TRUE_FALSE } from "@/data/trivia";

/**
 * Returns one true/false statement for today, from the Open Trivia DB, with the
 * local static list as a fallback. A batch is fetched once per day and cached,
 * then one item is picked deterministically so the card is stable on reload.
 *
 *   GET /api/trueorfalse  ->  { statement: string, answer: boolean }
 */

type Result = { statement: string; answer: boolean };

// Cache the chosen statement per YYYY-MM-DD for the process lifetime.
const cache = new Map<string, Result>();

/** Decode the HTML entities Open Trivia DB uses in question text. */
function decodeEntities(s: string): string {
  const named: Record<string, string> = {
    "&quot;": '"',
    "&#039;": "'",
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&eacute;": "é",
    "&uuml;": "ü",
    "&ouml;": "ö",
    "&auml;": "ä",
  };
  return s
    .replace(/&quot;|&#039;|&amp;|&lt;|&gt;|&eacute;|&uuml;|&ouml;|&auml;/g, (m) => named[m])
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}

function todayKey(now: Date): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function dayNumber(now: Date): number {
  return Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000,
  );
}

/** Deterministic fallback into the static list. */
function fromStatic(now: Date): Result {
  const idx = dayNumber(now) % TRUE_FALSE.length;
  const item = TRUE_FALSE[idx];
  return { statement: item.statement, answer: item.answer };
}

export async function GET() {
  const now = new Date();
  const key = todayKey(now);

  if (cache.has(key)) {
    return NextResponse.json(cache.get(key), {
      headers: { "Cache-Control": "public, max-age=3600" },
    });
  }

  try {
    const res = await fetch("https://opentdb.com/api.php?amount=20&type=boolean", {
      headers: { "User-Agent": "DailyGamesBot/1.0 (personal project)" },
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as {
      response_code: number;
      results?: { question: string; correct_answer: string }[];
    };

    const items = (data.response_code === 0 ? data.results ?? [] : [])
      .map((r) => ({
        statement: decodeEntities(r.question),
        answer: r.correct_answer === "True",
      }))
      // Skip anything oddly short or empty.
      .filter((r) => r.statement.length > 8);

    const result =
      items.length > 0 ? items[dayNumber(now) % items.length] : fromStatic(now);

    cache.set(key, result);
    return NextResponse.json(result, {
      headers: { "Cache-Control": "public, max-age=3600" },
    });
  } catch {
    const result = fromStatic(now);
    cache.set(key, result);
    return NextResponse.json(result);
  }
}
