"use client";

import { useEffect, useState } from "react";
import { USER_NAME, SITE_SLOGAN } from "@/data/config";

function greeting(hour: number): string {
  let part: string;
  if (hour < 12) part = "Good morning";
  else if (hour < 18) part = "Good afternoon";
  else if (hour < 22) part = "Good evening";
  else part = "Good night";
  return USER_NAME ? `${part}, ${USER_NAME}` : part;
}

type OnThisDay = { year: string | null; event: string | null };
type TrueFalse = { statement: string; answer: boolean };

export default function Hero() {
  const [greet, setGreet] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [tf, setTf] = useState<TrueFalse | null>(null);
  const [otd, setOtd] = useState<OnThisDay | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const now = new Date();
    setGreet(greeting(now.getHours()));
    setDate(
      now.toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    );
    setTime(
      now.toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit",
      }),
    );
    let active = true;
    fetch("/api/onthisday")
      .then((r) => r.json())
      .then((d: OnThisDay) => {
        if (active) setOtd(d);
      })
      .catch(() => {});
    fetch("/api/trueorfalse")
      .then((r) => r.json())
      .then((d: TrueFalse) => {
        if (active) setTf(d);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <header className="mb-14">
      {/* Top row: title + date (left), true/false (right) */}
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="font-serif-display text-5xl font-semibold tracking-tight sm:text-6xl">
            {greet || "\u00a0"}
          </h1>
          <p className="mt-2 font-serif-display text-lg italic text-muted">
            {SITE_SLOGAN}
          </p>
          <p className="mt-4 text-base text-foreground/70">
            {date || "\u00a0"}
            {time ? ` · ${time}` : ""}
          </p>
        </div>

        <div className="max-w-md md:pt-3">
          <div className="flex items-baseline justify-between gap-6">
            <p className="text-xs font-semibold uppercase tracking-widest">
              True or false?
            </p>
            <button
              type="button"
              onClick={() => setRevealed((v) => !v)}
              className="shrink-0 text-sm text-muted transition-colors hover:text-foreground"
              disabled={!tf}
            >
              {revealed
                ? tf?.answer
                  ? "Right, it's true"
                  : "Nope, it's false"
                : "Reveal"}
            </button>
          </div>
          <p className="mt-2 font-serif-display text-2xl leading-snug">
            {tf?.statement ?? "\u00a0"}
          </p>
          {revealed && (
            <p className="mt-2 text-sm text-muted">Tap reveal again to hide.</p>
          )}
        </div>
      </div>

      <hr className="my-8 border-border" />

      {/* On this day */}
      <div className="md:max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest">
          On this day{otd ? ` in ${otd.year}` : ""}
        </p>
        <p className="mt-2 font-serif-display text-xl leading-snug">
          {otd?.event ?? "\u00a0"}
        </p>
      </div>
    </header>
  );
}
