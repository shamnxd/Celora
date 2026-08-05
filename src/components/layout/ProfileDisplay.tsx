"use client";

import Image from "next/image";

export function ProfileDisplay() {
  return (
    <div className="flex items-center gap-2.5 hover:opacity-85 transition-opacity cursor-pointer">
      <Image
        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80"
        alt="John Doe"
        width={36}
        height={36}
        className="w-9 h-9 rounded-full object-cover border-2 border-[#EFE7DD] dark:border-[#2A2A2A] flex-shrink-0"
      />
      <div className="text-left hidden sm:block">
        <p className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5] leading-none">John Doe</p>
        <p className="text-[10px] text-[#7A7A7A] dark:text-neutral-400 mt-1.5 leading-none font-medium">Admin</p>
      </div>
    </div>
  );
}
