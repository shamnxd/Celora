"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-9 h-9" />;
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-9 h-9 rounded-lg bg-transparent flex items-center justify-center text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] hover:bg-[#F8F2E8]/60 dark:hover:bg-neutral-800 transition-all cursor-pointer focus:outline-none"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-[#F89B2D]" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
}
