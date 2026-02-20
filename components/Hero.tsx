"use client";

import Image from "next/image";
import type { Movie } from "@/types/movie";
import { cn } from "@/lib/utils";

function getGreeting(): string {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "Good Morning";
  if (h >= 12 && h < 18) return "Good Afternoon";
  return "Good Evening";
}

interface HeroProps {
  featured: Movie | null;
  className?: string;
}

export function Hero({ featured, className }: HeroProps) {
  const greeting = getGreeting();

  return (
    <section
      className={cn(
        "relative flex min-h-[50vh] w-full flex-col justify-end overflow-hidden rounded-b-xl pb-12 pl-6 pr-6 pt-24 sm:pl-12 sm:pr-12",
        "bg-gradient-to-b from-black/60 via-black/40 to-backgroundDark",
        className
      )}
    >
      {featured?.Poster && featured.Poster !== "N/A" ? (
        <div className="absolute inset-0">
          <Image
            src={featured.Poster}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
            unoptimized={featured.Poster.startsWith("http") && !featured.Poster.includes("media-amazon")}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-backgroundDark" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-netflixRed/20" />
      )}

      <div className="relative z-10 max-w-xl">
        <p className="text-lg font-medium text-white/90 sm:text-xl">{greeting}</p>
        <h1 className="mt-1 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {featured?.Title ?? "Discover movies and series"}
        </h1>
        {featured?.Year && (
          <p className="mt-2 text-white/70">{featured.Year}</p>
        )}
      </div>
    </section>
  );
}
