import React from "react";

export function LogoIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 73"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M54 9c5.523 0 10 4.477 10 10v44c0 5.523-4.477 10-10 10H37.871C35.368 55.753 41.8 38.002 55.437 26.423a52 52 0 0 0-8.057 3.847C31.593 39.553 22.59 55.956 22.043 73H10c-1.127 0-2.21-.19-3.222-.533-.18-3.525.037-7.127.692-10.75 4.105-22.71 23.963-38.605 46.276-38.46a47 47 0 0 0-7.84-2.128C27.81 17.858 10.266 25.473 0 39.304V19C0 13.477 4.477 9 10 9z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="w-8 h-8 rounded-xl bg-[#F89B2D] text-white flex items-center justify-center p-1.5 shadow-sm">
        <LogoIcon className="w-full h-full text-white" />
      </div>
      <span className="text-xl font-bold tracking-tight text-[#111111]">
        Celora
      </span>
    </div>
  );
}
