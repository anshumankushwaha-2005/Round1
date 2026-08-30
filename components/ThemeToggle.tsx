"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  // check system preference on mount
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(prefersDark);
  }, []);

  // toggle class on html element
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={() => setDark((prev) => !prev)}
      className="fixed top-5 right-5 z-50 w-10 h-10 rounded-full bg-white dark:bg-[#1e1440] shadow-md flex items-center justify-center border border-black/5 dark:border-white/10 hover:scale-110 transition"
    >
      {dark ? (
        <Sun className="w-4 h-4 text-yellow-300" />
      ) : (
        <Moon className="w-4 h-4 text-ink" />
      )}
    </button>
  );
}
