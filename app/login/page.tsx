"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, signup } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) signup(email, password);
    else login(email, password);
    router.push("/");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-backgroundDark px-4">
      <div className="w-full max-w-md rounded-lg bg-white/5 p-8 shadow-xl ring-1 ring-white/10">
        <h1 className="text-2xl font-bold text-netflixRed">
          {isSignUp ? "Sign Up" : "Sign In"}
        </h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded bg-white/10 px-4 py-3 text-white placeholder-white/50 ring-1 ring-white/20"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded bg-white/10 px-4 py-3 text-white placeholder-white/50 ring-1 ring-white/20"
            required
          />
          <button
            type="submit"
            className="w-full rounded bg-netflixRed py-3 font-medium text-white hover:bg-netflixRed/90"
          >
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-white/70">
          {isSignUp ? "Already have an account?" : "New to Netflix?"}{" "}
          <button
            type="button"
            onClick={() => setIsSignUp((v) => !v)}
            className="text-netflixRed hover:underline"
          >
            {isSignUp ? "Sign In" : "Sign up now"}
          </button>
        </p>
        <p className="mt-4 text-center">
          <Link href="/" className="text-sm text-white/60 hover:underline">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
