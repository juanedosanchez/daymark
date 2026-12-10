"use client";

import { CATEGORIES, GAMES } from "@/data/games";
import { useProgress } from "@/lib/useProgress";
import TopNav from "@/components/TopNav";
import Hero from "@/components/Hero";
import GameCard from "@/components/GameCard";

export default function GamesHub() {
  const { ready, isDoneToday, streakOf, toggleToday } = useProgress();

  return (
    <>
      <TopNav />
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-4">
        <Hero />

        <div className="flex flex-col gap-16">
          {CATEGORIES.map((category) => {
            const games = GAMES.filter((g) => g.category === category.id);
            if (games.length === 0) return null;
            return (
              <section key={category.id}>
                <h2 className="mb-6 font-serif-display text-3xl">
                  {category.name}
                </h2>
                <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                  {games.map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      done={ready && isDoneToday(game.id)}
                      streak={ready ? streakOf(game.id) : 0}
                      onToggle={() => toggleToday(game.id)}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </>
  );
}
