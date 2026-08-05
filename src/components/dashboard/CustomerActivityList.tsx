"use client";

import Image from "next/image";
import { getStatusBadgeStyles } from "../../lib/badge-styles";
import { CustomerActivityListProps } from "../../types/layout";

export function CustomerActivityList({
  customers,
  isLoading,
  onViewDetails,
}: CustomerActivityListProps) {
  if (isLoading) {
    return (
      <div className="p-8 text-center text-xs text-[#7A7A7A] dark:text-neutral-400">
        Loading activities...
      </div>
    );
  }

  if (customers.length === 0) {
    return (
      <div className="p-8 text-center text-xs text-[#7A7A7A] dark:text-neutral-400">
        No recent interactions.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {customers.map((cust) => (
        <button
          key={cust.id}
          onClick={() => onViewDetails(cust)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onViewDetails(cust);
            }
          }}
          className="w-full flex items-center justify-between p-3.5 bg-[#F8F2E8]/40 dark:bg-neutral-800/40 hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer group text-left border-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F89B2D]"
          type="button"
        >
          <div className="flex items-center gap-3">
            {cust.avatar && (
              <Image
                src={cust.avatar}
                alt={cust.name}
                width={36}
                height={36}
                className="w-9 h-9 rounded-full object-cover border border-[#EFE7DD] dark:border-[#2A2A2A]"
              />
            )}
            <div>
              <p className="text-sm font-semibold text-[#111111] dark:text-[#F5F5F5] group-hover:text-[#F89B2D] transition-colors">
                {cust.name}
              </p>
              <p className="text-xs text-[#7A7A7A] dark:text-neutral-400">{cust.company}</p>
            </div>
          </div>
          <div className="text-right">
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${getStatusBadgeStyles(
                cust.status
              )}`}
            >
              {cust.status}
            </span>
            <p className="text-[10px] text-[#7A7A7A] dark:text-neutral-400 mt-1">{cust.lastContact}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
