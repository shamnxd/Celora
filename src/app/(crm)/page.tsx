"use client";

import { useState } from "react";
import Link from "next/link";
import { UserPlus } from "lucide-react";
import { useCustomers } from "../../hooks/useCustomers";
import { Customer } from "../../types/customer";
import { MetricsCards } from "../../components/dashboard/MetricsCards";
import { CustomerViewModal } from "../../components/customers/CustomerViewModal";
import { CustomerModal, CustomerFormValues } from "../../components/customers/CustomerModal";

export default function OverviewDashboardPage() {
  const { data, isLoading, addNote, updateCustomer } = useCustomers({
    pageSize: 5,
    sortBy: "lastContact",
    sortOrder: "desc",
  });

  const [viewingCustomer, setViewingCustomer] = useState<Customer | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);

  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const customers = data?.customers || [];
  const total = data?.total || 0;

  const activeCount = customers.filter((c) => c.status === "active").length;
  const inactiveCount = customers.filter((c) => c.status === "inactive").length;
  const leadCount = customers.filter((c) => c.status === "lead").length;
  const connectedThisWeekCount = customers.filter(
    (c) => c.lastContact && c.lastContact >= "2026-07-28"
  ).length;

  const handleEditSubmit = async (values: CustomerFormValues) => {
    if (!editingCustomer) return;
    await updateCustomer({
      id: editingCustomer.id,
      payload: values,
    });
    setEditModalOpen(false);
    setEditingCustomer(null);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#111111] dark:text-[#F5F5F5]">
          Dashboard Overview
        </h1>
        <p className="text-xs text-[#7A7A7A] dark:text-neutral-400 mt-0.5">
          Real-time CRM key metrics and customer performance tracking.
        </p>
      </div>

      {/* Overview Metrics Cards */}
      <MetricsCards
        total={total}
        active={activeCount}
        inactive={inactiveCount}
        leads={leadCount}
        connectedThisWeek={connectedThisWeekCount}
      />

      {/* Recent Contact Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white dark:bg-[#1E1E1E] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] dark:border-[#2A2A2A] p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFE7DD] dark:border-[#2A2A2A] pb-4">
            <h3 className="text-base font-bold text-[#111111] dark:text-[#F5F5F5]">Recent Customer Interactions</h3>
            <Link href="/customers" className="text-xs font-semibold text-[#F89B2D] hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {isLoading ? (
              <div className="p-8 text-center text-xs text-[#7A7A7A] dark:text-neutral-400">Loading activities...</div>
            ) : customers.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#7A7A7A] dark:text-neutral-400">No recent interactions.</div>
            ) : (
              customers.map((cust) => (
                <div
                  key={cust.id}
                  onClick={() => {
                    setViewingCustomer(cust);
                    setViewModalOpen(true);
                  }}
                  className="flex items-center justify-between p-3.5 bg-[#F8F2E8]/40 dark:bg-neutral-800/40 hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={cust.avatar}
                      alt={cust.name}
                      className="w-9 h-9 rounded-full object-cover border border-[#EFE7DD] dark:border-[#2A2A2A]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#111111] dark:text-[#F5F5F5] group-hover:text-[#F89B2D] transition-colors">
                        {cust.name}
                      </p>
                      <p className="text-xs text-[#7A7A7A] dark:text-neutral-400">{cust.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                        cust.status === "active"
                          ? "bg-[#EBF7EE] dark:bg-emerald-950/60 text-[#3DBB63]"
                          : cust.status === "lead"
                          ? "bg-[#FFF5EB] dark:bg-orange-950/60 text-[#F89B2D]"
                          : "bg-neutral-100 dark:bg-neutral-800 text-[#9E9E9E] dark:text-neutral-400"
                      }`}
                    >
                      {cust.status}
                    </span>
                    <p className="text-[10px] text-[#7A7A7A] dark:text-neutral-400 mt-1">{cust.lastContact}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] dark:border-[#2A2A2A] p-6 space-y-4">
          <h3 className="text-base font-bold text-[#111111] dark:text-[#F5F5F5] border-b border-[#EFE7DD] dark:border-[#2A2A2A] pb-4">
            Quick Actions
          </h3>

          <div className="space-y-3">
            <Link
              href="/customers"
              className="w-full flex items-center gap-3 p-3.5 rounded-lg bg-[#F8F2E8] dark:bg-neutral-800 text-[#111111] dark:text-[#F5F5F5] hover:bg-[#FFF5EB] dark:hover:bg-neutral-700 transition-colors text-xs font-semibold"
            >
              <div className="w-8 h-8 rounded-full bg-[#F89B2D] text-white flex items-center justify-center">
                <UserPlus className="w-4 h-4" />
              </div>
              Add New Lead Record
            </Link>
          </div>
        </div>
      </div>

      {/* Customer View Details Modal */}
      <CustomerViewModal
        customer={viewingCustomer}
        isOpen={viewModalOpen}
        onClose={() => {
          setViewModalOpen(false);
          setViewingCustomer(null);
        }}
        onEdit={(customer) => {
          setViewModalOpen(false);
          setEditingCustomer(customer);
          setEditModalOpen(true);
        }}
        onAddNote={async (customerId, text) => {
          await addNote({ customerId, text });
        }}
      />

      {/* Edit Customer Modal */}
      <CustomerModal
        isOpen={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setEditingCustomer(null);
        }}
        onSubmit={handleEditSubmit}
        customer={editingCustomer}
        mode="edit"
        isSubmitting={false}
      />
    </div>
  );
}
