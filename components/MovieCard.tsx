"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import type { Movie } from "@/types/movie";
import { cn } from "@/lib/utils";

interface MovieCardProps {
  movie: Movie;
  onSelect: (movie: Movie) => void;
  onAddToList: (movie: Movie) => void;
  isInList: boolean;
}

export function MovieCard({ movie, onSelect, onAddToList, isInList }: MovieCardProps) {
  const posterUrl = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;

  return (
    <motion.div
      className="group relative min-w-[180px] shrink-0 cursor-pointer"
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      onClick={() => onSelect(movie)}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-white/10 shadow-lg ring-1 ring-white/10">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={movie.Title}
            fill
            className="object-cover"
            sizes="180px"
            unoptimized={!posterUrl.includes("media-amazon")}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-white/50">
            No poster
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onAddToList(movie);
        }}
        className={cn(
          "absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors",
          isInList
            ? "border-green-500 bg-green-500/90 text-white"
            : "border-white/80 bg-black/50 text-white hover:bg-white/20"
        )}
        aria-label={isInList ? "In My List" : "Add to My List"}
      >
        {isInList ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      </button>

      <div className="mt-2 px-1">
        <p className="truncate text-sm font-medium text-white group-hover:text-white/95">
          {movie.Title}
        </p>
        <p className="text-xs text-white/60">{movie.Year}</p>
      </div>
    </motion.div>
  );
}
