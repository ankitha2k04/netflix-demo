"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MovieCard } from "./MovieCard";
import { MovieRowSkeleton } from "./ui/Skeleton";
import type { Movie } from "@/types/movie";

interface MovieRowProps {
  title: string;
  movies: Movie[] | null;
  loading?: boolean;
  onSelectMovie: (movie: Movie) => void;
  onAddToList: (movie: Movie) => void;
  isInList: (imdbID: string) => boolean;
}

export function MovieRow({
  title,
  movies,
  loading,
  onSelectMovie,
  onAddToList,
  isInList,
}: MovieRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const step = 400;
    scrollRef.current.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  if (loading) {
    return (
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <MovieRowSkeleton count={6} />
      </section>
    );
  }

  if (!movies?.length) {
    return (
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <p className="text-white/60">No movies found.</p>
      </section>
    );
  }

  return (
    <section className="group/row relative space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <div className="flex gap-1 opacity-0 transition-opacity group-hover/row:opacity-100">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2"
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onSelect={onSelectMovie}
            onAddToList={onAddToList}
            isInList={isInList(movie.imdbID)}
          />
        ))}
      </div>
    </section>
  );
}
