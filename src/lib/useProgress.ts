"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Per-game daily progress stored in localStorage.
 *
 * For each game id we keep:
 *  - lastPlayed: the local date string (YYYY-MM-DD) it was last marked done
 *  - streak: consecutive days played, counting up to today
 *
 * "Played today" is derived by comparing lastPlayed to today's date, so the
 * checkmarks reset automatically when the local day rolls over.
 */

type GameProgress = {
  lastPlayed: string | null;
  streak: number;
};

type ProgressState = Record<string, GameProgress>;

const STORAGE_KEY = "daily-games:progress:v1";

/** Local date as YYYY-MM-DD (not UTC, so it matches the player's day). */
function todayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function dayDiff(fromKey: string, toKey: string): number {
  const [fy, fm, fd] = fromKey.split("-").map(Number);
  const [ty, tm, td] = toKey.split("-").map(Number);
  const from = Date.UTC(fy, fm - 1, fd);
  const to = Date.UTC(ty, tm - 1, td);
  return Math.round((to - from) / 86_400_000);
}

function load(): ProgressState {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressState) : {};
  } catch {
    return {};
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>({});
  const [ready, setReady] = useState(false);
  // Computed after mount only; reading the clock during render is disallowed
  // in a client component because it would be frozen at prerender time.
  const [today, setToday] = useState("");

  useEffect(() => {
    setState(load());
    setToday(todayKey());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or blocked; progress just won't persist.
    }
  }, [state, ready]);

  const isDoneToday = useCallback(
    (id: string) => state[id]?.lastPlayed === today,
    [state, today],
  );

  const streakOf = useCallback(
    (id: string) => {
      const g = state[id];
      if (!g || g.lastPlayed === null) return 0;
      // A streak only counts if the last play was today or yesterday.
      const gap = dayDiff(g.lastPlayed, today);
      return gap <= 1 ? g.streak : 0;
    },
    [state, today],
  );

  const toggleToday = useCallback(
    (id: string) => {
      if (!today) return;
      setState((prev) => {
        const g = prev[id] ?? { lastPlayed: null, streak: 0 };
        if (g.lastPlayed === today) {
          // Un-mark today: step the streak back by one.
          return {
            ...prev,
            [id]: { lastPlayed: null, streak: Math.max(0, g.streak - 1) },
          };
        }
        // Mark done today. Continue the streak if yesterday was the last play.
        const continues = g.lastPlayed !== null && dayDiff(g.lastPlayed, today) === 1;
        const streak = continues ? g.streak + 1 : 1;
        return { ...prev, [id]: { lastPlayed: today, streak } };
      });
    },
    [today],
  );

  return { ready, isDoneToday, streakOf, toggleToday };
}
