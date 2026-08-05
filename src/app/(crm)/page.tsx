"use client";

import Link from "next/link";
import { Users, ArrowRight, UserPlus, PhoneCall, CheckCircle2 } from "lucide-react";
import { useCustomers } from "../../hooks/useCustomers";
import { MetricsCards } from "../../components/dashboard/MetricsCards";

export default function OverviewDashboardPage() {
  const { data, isLoading } = useCustomers({ pageSize: 5, sortBy: "lastContact", sortOrder: "desc" });

  const customers = data?.customers || [];
  const total = data?.total || 0;

  const activeCount = customers.filter((c) => c.status === "active").length;
  const inactiveCount = customers.filter((c) => c.status === "inactive").length;
  const leadCount = customers.filter((c) => c.status === "lead").length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#111111]">
            Dashboard Overview
          </h1>
          <p className="text-sm text-[#7A7A7A] mt-1">
            Real-time CRM key metrics and customer performance tracking.
          </p>
        </div>

        <Link
          href="/customers"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white hover:bg-neutral-800 rounded-[14px] text-sm font-semibold shadow-md transition-all self-start sm:self-auto"
        >
          Manage Customers <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Overview Metrics Cards */}
      <MetricsCards
        total={total}
        active={activeCount}
        inactive={inactiveCount}
        leads={leadCount}
      />

      {/* Recent Contact Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFE7DD] pb-4">
            <h3 className="text-base font-bold text-[#111111]">Recent Customer Interactions</h3>
            <Link href="/customers" className="text-xs font-semibold text-[#F89B2D] hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {isLoading ? (
              <div className="p-8 text-center text-xs text-[#7A7A7A]">Loading activities...</div>
            ) : customers.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#7A7A7A]">No recent interactions.</div>
            ) : (
              customers.map((cust) => (
                <div
                  key={cust.id}
                  className="flex items-center justify-between p-3.5 bg-[#F8F2E8]/40 hover:bg-[#F8F2E8] rounded-[16px] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={cust.avatar}
                      alt={cust.name}
                      className="w-9 h-9 rounded-full object-cover border border-[#EFE7DD]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">{cust.name}</p>
                      <p className="text-xs text-[#7A7A7A]">{cust.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                        cust.status === "active"
                          ? "bg-[#EBF7EE] text-[#3DBB63]"
                          : cust.status === "lead"
                          ? "bg-[#FFF5EB] text-[#F89B2D]"
                          : "bg-neutral-100 text-[#9E9E9E]"
                      }`}
                    >
                      {cust.status}
                    </span>
                    <p className="text-[10px] text-[#7A7A7A] mt-1">{cust.lastContact}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] p-6 space-y-4">
          <h3 className="text-base font-bold text-[#111111] border-b border-[#EFE7DD] pb-4">
            Quick Actions
          </h3>

          <div className="space-y-3">
            <Link
              href="/customers"
              className="w-full flex items-center gap-3 p-3.5 rounded-[16px] bg-[#F8F2E8] text-[#111111] hover:bg-[#FFF5EB] transition-colors text-xs font-semibold"
            >
              <div className="w-8 h-8 rounded-full bg-[#F89B2D] text-white flex items-center justify-center">
                <UserPlus className="w-4 h-4" />
              </div>
              Add New Lead Record
            </Link>

            <Link
              href="/customers"
              className="w-full flex items-center gap-3 p-3.5 rounded-[16px] bg-[#F8F2E8] text-[#111111] hover:bg-[#EBF7EE] transition-colors text-xs font-semibold"
            >
              <div className="w-8 h-8 rounded-full bg-[#3DBB63] text-white flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              Filter Active Customers
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}
