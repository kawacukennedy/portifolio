"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = theme === "dark" || theme === "system";

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="glass rounded-2xl px-3 py-2 text-sm transition-colors hover:bg-foreground/10 inline-flex items-center gap-2"
    >
      <span className="relative inline-block w-5 h-5" aria-hidden>
        <span
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{ transform: isDark ? "scale(1) rotate(0deg)" : "scale(0.6) rotate(-90deg)", opacity: isDark ? 1 : 0 }}
        >
          {/* Sun icon */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 2v2m0 16v2m10-10h-2M4 12H2m15.364 6.364-1.414-1.414M8.05 8.05 6.636 6.636m10.728 0-1.414 1.414M8.05 15.95l-1.414 1.414" />
          </svg>
        </span>
        <span
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{ transform: isDark ? "scale(0.6) rotate(90deg)" : "scale(1) rotate(0deg)", opacity: isDark ? 0 : 1 }}
        >
          {/* Moon icon */}
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </span>
      </span>
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}


