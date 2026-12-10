"use client";

import { useEffect, useState } from "react";
import type { Game } from "@/data/games";

type Props = {
  game: Game;
  done: boolean;
  streak: number;
  onToggle: () => void;
};

function faviconFor(url: string): string {
  try {
    const host = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${host}&sz=64`;
  } catch {
    return "";
  }
}

export default function GameCard({ game, done, streak, onToggle }: Props) {
  const [image, setImage] = useState<string | null>(game.image ?? null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (game.image) return;
    let active = true;
    fetch(`/api/preview?url=${encodeURIComponent(game.url)}`)
      .then((r) => r.json())
      .then((d: { image: string | null }) => {
        if (active && d.image) setImage(d.image);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [game.url, game.image]);

  return (
    <div className="group flex flex-col">
      <a
        href={game.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-tile"
      >
        {image && !imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={`${game.name} preview`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-serif-display text-2xl text-muted">
            {game.name}
          </div>
        )}

        {/* Done toggle, subtle, top-right of the preview */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onToggle();
          }}
          aria-pressed={done}
          aria-label={done ? "Mark as not played today" : "Mark as played today"}
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border text-sm shadow-sm backdrop-blur transition-colors"
          style={{
            borderColor: done ? "#bd5b22" : "rgba(255,255,255,0.7)",
            backgroundColor: done ? "#bd5b22" : "rgba(255,255,255,0.85)",
            color: done ? "#fff" : "#555",
          }}
        >
          {done ? "✓" : ""}
        </button>

        {streak > 0 && (
          <span className="absolute bottom-2 right-2 rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium text-foreground shadow-sm">
            🔥 {streak}
          </span>
        )}
      </a>

      {/* Icon + title + blurb */}
      <a
        href={game.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex items-start gap-3"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={faviconFor(game.url)}
          alt=""
          width={36}
          height={36}
          className="mt-0.5 h-9 w-9 shrink-0 rounded-lg bg-tile object-contain"
        />
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold leading-tight">
            {game.name}
          </h3>
          <p className="truncate text-sm text-muted">{game.blurb}</p>
        </div>
      </a>
    </div>
  );
}
