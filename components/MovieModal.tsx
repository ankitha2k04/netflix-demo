"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { getById } from "@/lib/omdb";
import type { Movie } from "@/types/movie";
import type { OmdbByIdResponse } from "@/lib/omdb";
import { cn } from "@/lib/utils";

interface MovieModalProps {
  movie: Movie | null;
  onClose: () => void;
}

export function MovieModal({ movie, onClose }: MovieModalProps) {
  const [details, setDetails] = useState<OmdbByIdResponse | null>(null);
  const [loading, setLoading] = useState(!!movie?.imdbID);

  useEffect(() => {
    if (!movie?.imdbID) {
      setDetails(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    getById(movie.imdbID)
      .then((data) => {
        if (data.Response === "True") setDetails(data);
        else setDetails(null);
      })
      .catch(() => setDetails(null))
      .finally(() => setLoading(false));
  }, [movie?.imdbID]);

  if (!movie) return null;

  const posterUrl = details?.Poster ?? movie.Poster;
  const hasPoster = posterUrl && posterUrl !== "N/A";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Movie details"
    >
      <div
        className={cn(
          "relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-xl",
          "bg-backgroundDark shadow-2xl ring-1 ring-white/10",
          "light:bg-backgroundLight"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center p-8">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-netflixRed border-t-transparent" />
          </div>
        ) : (
          <div className="max-h-[90vh] overflow-y-auto">
            {hasPoster && (
              <div className="relative h-64 w-full bg-white/5 sm:h-80">
                <Image
                  src={posterUrl}
                  alt={details?.Title ?? movie.Title}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, 672px"
                  unoptimized={!posterUrl.includes("media-amazon")}
                />
              </div>
            )}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-white">
                {details?.Title ?? movie.Title}
              </h2>
              <p className="mt-1 text-white/70">
                {details?.Year ?? movie.Year}
                {details?.Runtime && ` · ${details.Runtime}`}
              </p>
              {details?.Genre && (
                <p className="mt-2 text-sm text-white/60">{details.Genre}</p>
              )}
              {details?.imdbRating && (
                <p className="mt-1 text-sm text-yellow-400">
                  IMDB: {details.imdbRating}
                </p>
              )}
              {details?.Plot && (
                <p className="mt-4 text-white/90">{details.Plot}</p>
              )}
              {details?.Director && (
                <p className="mt-2 text-sm text-white/70">
                  Director: {details.Director}
                </p>
              )}
              {details?.Actors && (
                <p className="mt-1 text-sm text-white/70">
                  Cast: {details.Actors}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
