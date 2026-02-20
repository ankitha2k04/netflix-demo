"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MovieRow } from "@/components/MovieRow";
import { MovieModal } from "@/components/MovieModal";
import { searchByKeyword } from "@/lib/omdb";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { Movie } from "@/types/movie";

const ROWS = [
  { id: "trending", title: "Trending", keyword: "2025" },
  { id: "action", title: "Action", keyword: "Marvel" },
  { id: "comedy", title: "Comedy", keyword: "Comedy" },
] as const;

export default function DashboardPage() {
  const { favorites, addFavorite, isInList } = useLocalStorage();
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [rowData, setRowData] = useState<Record<string, Movie[]>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({
    trending: true,
    action: true,
    comedy: true,
  });

  useEffect(() => {
    ROWS.forEach(({ id, keyword }) => {
      searchByKeyword(keyword)
        .then((res) => {
          const list = res.Search ?? [];
          setRowData((prev) => ({ ...prev, [id]: list }));
        })
        .catch(() => setRowData((prev) => ({ ...prev, [id]: [] })))
        .finally(() =>
          setLoading((prev) => ({ ...prev, [id]: false }))
        );
    });
  }, []);

  const handleAddToList = (movie: Movie) => {
    if (isInList(movie.imdbID)) return;
    addFavorite(movie);
    toast.success("Added to Favorites");
  };

  const featuredMovie =
    rowData.trending?.[0] ?? rowData.action?.[0] ?? rowData.comedy?.[0] ?? null;

  return (
    <div className="min-h-screen text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <Hero featured={featuredMovie} className="mb-8" />

        <div className="space-y-10">
          {favorites.length > 0 && (
            <MovieRow
              title="My List"
              movies={favorites}
              onSelectMovie={setSelectedMovie}
              onAddToList={handleAddToList}
              isInList={isInList}
            />
          )}

          {ROWS.map(({ id, title }) => (
            <MovieRow
              key={id}
              title={title}
              movies={rowData[id] ?? null}
              loading={loading[id]}
              onSelectMovie={setSelectedMovie}
              onAddToList={handleAddToList}
              isInList={isInList}
            />
          ))}
        </div>
      </main>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}
