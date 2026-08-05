import { Users, UserCheck, UserMinus, PhoneCall, TrendingUp } from "lucide-react";

interface MetricsCardsProps {
  total: number;
  active: number;
  inactive: number;
  leads: number;
}

export function MetricsCards({ total, active, inactive, leads }: MetricsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <div className="p-5 bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#7A7A7A] uppercase tracking-wider">
            Total Customers
          </span>
          <div className="w-9 h-9 rounded-full bg-[#F8F2E8] flex items-center justify-center text-[#111111]">
            <Users className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-3xl font-extrabold text-[#111111]">{total}</span>
          <span className="flex items-center text-xs font-semibold text-[#3DBB63]">
            <TrendingUp className="w-3.5 h-3.5 mr-1" /> +12.4%
          </span>
        </div>
      </div>

      <div className="p-5 bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#7A7A7A] uppercase tracking-wider">
            Active Accounts
          </span>
          <div className="w-9 h-9 rounded-full bg-[#EBF7EE] flex items-center justify-center text-[#3DBB63]">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-3xl font-extrabold text-[#3DBB63]">{active}</span>
          <span className="text-xs text-[#7A7A7A]">
            {total > 0 ? Math.round((active / total) * 100) : 0}% of total
          </span>
        </div>
      </div>

      <div className="p-5 bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#7A7A7A] uppercase tracking-wider">
            Active Leads
          </span>
          <div className="w-9 h-9 rounded-full bg-[#FFF5EB] flex items-center justify-center text-[#F89B2D]">
            <PhoneCall className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-3xl font-extrabold text-[#F89B2D]">{leads}</span>
          <span className="text-xs text-[#7A7A7A]">In pipeline</span>
        </div>
      </div>

      <div className="p-5 bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#7A7A7A] uppercase tracking-wider">
            Inactive
          </span>
          <div className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center text-[#9E9E9E]">
            <UserMinus className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-3xl font-extrabold text-[#9E9E9E]">{inactive}</span>
          <span className="text-xs text-[#7A7A7A]">Paused</span>
        </div>
      </div>
    </div>
  );
}
