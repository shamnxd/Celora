"use client";

import { Search } from "lucide-react";
import { Input } from "../ui/input";

interface SearchBoxProps {
  value: string;
  onChange: (val: string) => void;
  size?: "sm" | "md";
}

export function SearchBox({ value, onChange, size = "md" }: SearchBoxProps) {
  const isSm = size === "sm";

  return (
    <div className={`relative ${isSm ? "flex-1" : "w-64"}`}>
      <Search
        className={`absolute top-1/2 -translate-y-1/2 text-[#7A7A7A] dark:text-neutral-400 z-10 ${
          isSm ? "w-3.5 h-3.5 left-3" : "w-4 h-4 left-3.5"
        }`}
      />
      <Input
        type="text"
        placeholder="Search..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] ${
          isSm ? "pl-9 pr-3.5 h-9 text-[11px]" : "pl-10 pr-4 h-10 text-xs"
        }`}
      />
    </div>
  );
}
