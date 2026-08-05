import { Users, UserCheck, UserMinus, PhoneCall, TrendingUp, CalendarCheck } from "lucide-react";

interface MetricsCardsProps {
  total: number;
  active: number;
  inactive: number;
  leads: number;
  connectedThisWeek?: number;
}

export function MetricsCards({ total, active, inactive, leads, connectedThisWeek = 6 }: MetricsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
      {/* 1. Total Customers */}
      <div className="p-4 bg-white dark:bg-[#1E1E1E] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider truncate">
            Total Customers
          </span>
          <div className="w-8 h-8 rounded-lg bg-[#F8F2E8] dark:bg-neutral-800 flex items-center justify-center text-[#111111] dark:text-[#F5F5F5] flex-shrink-0">
            <Users className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-2xl font-extrabold text-[#111111] dark:text-[#F5F5F5]">{total}</span>
          <span className="flex items-center text-xs font-semibold text-[#3DBB63]">
            <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +12.4%
          </span>
        </div>
      </div>

      {/* 2. Active Customers */}
      <div className="p-4 bg-white dark:bg-[#1E1E1E] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider truncate">
            Active Customers
          </span>
          <div className="w-8 h-8 rounded-lg bg-[#EBF7EE] dark:bg-emerald-950/60 flex items-center justify-center text-[#3DBB63] flex-shrink-0">
            <UserCheck className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-2xl font-extrabold text-[#3DBB63]">{active}</span>
          <span className="text-xs text-[#7A7A7A] dark:text-neutral-400">
            {total > 0 ? Math.round((active / total) * 100) : 0}% of total
          </span>
        </div>
      </div>

      {/* 3. Active Leads */}
      <div className="p-4 bg-white dark:bg-[#1E1E1E] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider truncate">
            Active Leads
          </span>
          <div className="w-8 h-8 rounded-lg bg-[#FFF5EB] dark:bg-orange-950/60 flex items-center justify-center text-[#F89B2D] flex-shrink-0">
            <PhoneCall className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-2xl font-extrabold text-[#F89B2D]">{leads}</span>
          <span className="text-xs text-[#7A7A7A] dark:text-neutral-400">In pipeline</span>
        </div>
      </div>

      {/* 4. Connected This Week */}
      <div className="p-4 bg-white dark:bg-[#1E1E1E] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider truncate" title="Connected This Week">
            Connected Week
          </span>
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
            <CalendarCheck className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">{connectedThisWeek}</span>
          <span className="text-xs text-[#7A7A7A] dark:text-neutral-400">Recent outreach</span>
        </div>
      </div>

      {/* 5. Inactive */}
      <div className="p-4 bg-white dark:bg-[#1E1E1E] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider truncate">
            Inactive
          </span>
          <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[#9E9E9E] dark:text-neutral-400 flex-shrink-0">
            <UserMinus className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-2xl font-extrabold text-[#9E9E9E] dark:text-neutral-400">{inactive}</span>
          <span className="text-xs text-[#7A7A7A] dark:text-neutral-400">Paused</span>
        </div>
      </div>
    </div>
  );
}
