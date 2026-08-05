"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { UserPlus } from "lucide-react";
import { useCustomers } from "../../hooks/useCustomers";
import { Customer } from "../../types/customer";
import { MetricsCards } from "../../components/dashboard/MetricsCards";
import { CustomerViewModal } from "../../components/customers/CustomerViewModal";
import { CustomerModal } from "../../components/customers/CustomerModal";
import { CustomerFormValues } from "../../types/modal";
import { CustomerActivityList } from "../../components/dashboard/CustomerActivityList";
import { subDays, parseISO } from "date-fns";
import { toast } from "sonner";

export default function OverviewDashboardPage() {
  const { data, isLoading, addNote, updateCustomer, isUpdating } = useCustomers({
    pageSize: 5,
    sortBy: "lastContact",
    sortOrder: "desc",
  });

  // Unified modal state
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "edit" | null>(null);

  const customers = data?.customers ?? [];
  const total = data?.total ?? 0;

  // Optimised derived metrics using useMemo
  const metrics = useMemo(() => {
    let active = 0;
    let inactive = 0;
    let leads = 0;
    let connectedThisWeek = 0;
    const weekAgo = subDays(new Date(), 7);

    for (const c of customers) {
      if (c.status === "active") active++;
      else if (c.status === "inactive") inactive++;
      else if (c.status === "lead") leads++;

      if (c.lastContact) {
        try {
          const contactDate = parseISO(c.lastContact);
          if (contactDate >= weekAgo) {
            connectedThisWeek++;
          }
        } catch {
          // ignore parsing error
        }
      }
    }

    return { active, inactive, leads, connectedThisWeek };
  }, [customers]);

  const handleEditSubmit = async (values: CustomerFormValues) => {
    if (!selectedCustomer) return;
    try {
      await updateCustomer({
        id: selectedCustomer.id,
        payload: values,
      });
      setModalMode(null);
      setSelectedCustomer(null);
      toast.success("Customer record updated successfully");
    } catch {
      toast.error("Failed to update customer record");
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#111111] dark:text-[#F5F5F5]">
          Dashboard Overview
        </h1>
        <p className="text-xs text-[#7A7A7A] dark:text-neutral-300 mt-0.5">
          Real-time CRM key metrics and customer performance tracking.
        </p>
      </div>

      {/* Overview Metrics Cards */}
      <MetricsCards
        total={total}
        active={metrics.active}
        inactive={metrics.inactive}
        leads={metrics.leads}
        connectedThisWeek={metrics.connectedThisWeek}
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

          <CustomerActivityList
            customers={customers}
            isLoading={isLoading}
            onViewDetails={(cust) => {
              setSelectedCustomer(cust);
              setModalMode("view");
            }}
          />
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
        customer={selectedCustomer}
        isOpen={modalMode === "view"}
        onClose={() => {
          setModalMode(null);
          setSelectedCustomer(null);
        }}
        onEdit={(customer) => {
          setSelectedCustomer(customer);
          setModalMode("edit");
        }}
        onAddNote={async (customerId, text) => {
          await addNote({ customerId, text });
        }}
      />

      {/* Edit Customer Modal */}
      <CustomerModal
        isOpen={modalMode === "edit"}
        onClose={() => {
          setModalMode(null);
          setSelectedCustomer(null);
        }}
        onSubmit={handleEditSubmit}
        customer={selectedCustomer}
        mode="edit"
        isSubmitting={isUpdating}
      />
    </div>
  );
}
