"use client";

import { useState, useCallback, useEffect } from "react";
import type { Movie } from "@/types/movie";

const FAVORITES_KEY = "netflix-my-list";

function readFavorites(): Movie[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useLocalStorage() {
  const [favorites, setFavorites] = useState<Movie[]>([]);

  useEffect(() => {
    setFavorites(readFavorites());
  }, []);

  const addFavorite = useCallback((movie: Movie) => {
    setFavorites((prev) => {
      if (prev.some((m) => m.imdbID === movie.imdbID)) return prev;
      const next = [...prev, movie];
      if (typeof window !== "undefined") {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      }
      return next;
    });
  }, []);

  const removeFavorite = useCallback((imdbID: string) => {
    setFavorites((prev) => {
      const next = prev.filter((m) => m.imdbID !== imdbID);
      if (typeof window !== "undefined") {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      }
      return next;
    });
  }, []);

  const isInList = useCallback(
    (imdbID: string) => favorites.some((m) => m.imdbID === imdbID),
    [favorites]
  );

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isInList,
  };
}
