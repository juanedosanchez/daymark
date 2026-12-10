import { NextRequest, NextResponse } from "next/server";

/**
 * Returns the Open Graph preview image URL for a given game page.
 *
 *   GET /api/preview?url=https://example.com/game
 *   -> { image: "https://.../og.png" | null, title: string | null }
 *
 * The result is cached at the edge for a day so we don't refetch every render.
 */

// Simple in-memory cache for the lifetime of the server process.
const cache = new Map<string, { image: string | null; title: string | null }>();

function pickMeta(html: string, keys: string[]): string | null {
  for (const key of keys) {
    // Match <meta property="og:image" content="..."> in either attribute order.
    const patterns = [
      new RegExp(
        `<meta[^>]+(?:property|name)=["']${key}["'][^>]*content=["']([^"']+)["']`,
        "i",
      ),
      new RegExp(
        `<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']${key}["']`,
        "i",
      ),
    ];
    for (const re of patterns) {
      const m = html.match(re);
      if (m?.[1]) return m[1];
    }
  }
  return null;
}

export async function GET(req: NextRequest) {
  const target = req.nextUrl.searchParams.get("url");
  if (!target) {
    return NextResponse.json({ error: "missing url" }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return NextResponse.json({ error: "invalid url" }, { status: 400 });
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return NextResponse.json({ error: "unsupported protocol" }, { status: 400 });
  }

  if (cache.has(target)) {
    return NextResponse.json(cache.get(target), {
      headers: { "Cache-Control": "public, max-age=86400" },
    });
  }

  try {
    const res = await fetch(target, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; DailyGamesBot/1.0)" },
      // Give up fairly quickly; a slow page shouldn't block the card.
      signal: AbortSignal.timeout(6000),
    });
    const html = await res.text();

    let image = pickMeta(html, ["og:image", "twitter:image", "twitter:image:src"]);
    const title = pickMeta(html, ["og:title", "twitter:title"]);

    // Resolve relative image URLs against the page origin.
    if (image && !/^https?:\/\//i.test(image)) {
      image = new URL(image, parsed.origin).toString();
    }

    const result = { image, title };
    cache.set(target, result);
    return NextResponse.json(result, {
      headers: { "Cache-Control": "public, max-age=86400" },
    });
  } catch {
    const result = { image: null, title: null };
    cache.set(target, result);
    return NextResponse.json(result);
  }
}
