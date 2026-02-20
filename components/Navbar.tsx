"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Menu, Sun, Moon, LogOut, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [clock, setClock] = useState("00:00:00");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const pad = (n: number) => n.toString().padStart(2, "0");
    const tick = () => {
      const d = new Date();
      setClock(`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-white/10",
        "bg-black/40 backdrop-blur-xl supports-[backdrop-filter]:bg-black/30",
        "dark:bg-black/40 dark:supports-[backdrop-filter]:dark:bg-black/30"
      )}
    >
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-2xl font-bold text-netflixRed">
            Netflix
          </Link>
          <button
            type="button"
            className="flex items-center gap-2 rounded px-2 py-1 text-sm text-white/90 hover:bg-white/10"
            aria-label="Menu"
          >
            <Menu className="h-5 w-5" />
            <span className="hidden sm:inline">Browse</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span
            className="font-mono text-sm tabular-nums text-white/80"
            aria-live="polite"
          >
            {mounted ? clock : "00:00:00"}
          </span>

          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full p-2 text-white/90 hover:bg-white/10"
            aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"}
          >
            {mounted && theme === "light" ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1 text-sm text-white/80 sm:flex">
                <User className="h-4 w-4" />
                {user.name ?? user.email}
              </span>
              <button
                type="button"
                onClick={logout}
                className="rounded p-2 text-white/80 hover:bg-white/10"
                aria-label="Log out"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded bg-netflixRed px-4 py-2 text-sm font-medium text-white hover:bg-netflixRed/90"
            >
              Sign In
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
