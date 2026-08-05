"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Loader2 } from "lucide-react";
import { Customer, CustomerStatus } from "../../types/customer";

const customerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address format"),
  phone: z.string().min(7, "Phone number must be valid"),
  company: z.string().min(2, "Company name is required"),
  status: z.enum(["active", "prospect", "lead", "inactive", "archive"]),
  lastContact: z.string().min(1, "Last contact date is required"),
  notes: z.string().optional(),
});

export type CustomerFormValues = z.infer<typeof customerSchema>;

interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: CustomerFormValues) => Promise<void>;
  customer?: Customer | null;
  mode: "add" | "edit";
  isSubmitting: boolean;
}

export function CustomerModal({
  isOpen,
  onClose,
  onSubmit,
  customer,
  mode,
  isSubmitting,
}: CustomerModalProps) {
  const isEditMode = mode === "edit";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      status: "active",
      lastContact: new Date().toISOString().split("T")[0],
      notes: "",
    },
  });

  useEffect(() => {
    if (customer && isEditMode) {
      reset({
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        company: customer.company,
        status: customer.status,
        lastContact: customer.lastContact,
        notes: "",
      });
    } else if (mode === "add") {
      reset({
        name: "",
        email: "",
        phone: "",
        company: "",
        status: "active",
        lastContact: new Date().toISOString().split("T")[0],
        notes: "",
      });
    }
  }, [customer, mode, isEditMode, reset, isOpen]);

  if (!isOpen) return null;

  const handleFormSubmit = async (data: CustomerFormValues) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[24px] max-w-lg w-full shadow-2xl border border-[#EFE7DD] flex flex-col max-h-[85vh] overflow-hidden animate-in fade-in duration-200">
        {/* Fixed Header */}
        <div className="p-6 pb-4 border-b border-[#EFE7DD] flex items-center justify-between flex-shrink-0 bg-white">
          <h3 className="text-xl font-bold text-[#111111]">
            {isEditMode ? "Edit Customer" : "Add New Customer"}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F8F2E8] flex items-center justify-center text-[#7A7A7A] hover:text-[#111111] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col flex-1 overflow-hidden">
          <div className="p-6 overflow-y-auto space-y-4 flex-1 pr-5">
            <div>
              <label className="text-xs font-bold text-[#7A7A7A] uppercase tracking-wider block mb-1">
                Full Name *
              </label>
              <input
                {...register("name")}
                type="text"
                placeholder="e.g. Sarah Chen"
                className="w-full px-4 py-2.5 bg-white border border-[#EFE7DD] rounded-[14px] text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
              />
              {errors.name && (
                <p className="text-xs text-[#EF4444] mt-1">{errors.name.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#7A7A7A] uppercase tracking-wider block mb-1">
                  Email Address *
                </label>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="sarah@techflow.io"
                  className="w-full px-4 py-2.5 bg-white border border-[#EFE7DD] rounded-[14px] text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
                />
                {errors.email && (
                  <p className="text-xs text-[#EF4444] mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-[#7A7A7A] uppercase tracking-wider block mb-1">
                  Phone Number *
                </label>
                <input
                  {...register("phone")}
                  type="text"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-2.5 bg-white border border-[#EFE7DD] rounded-[14px] text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
                />
                {errors.phone && (
                  <p className="text-xs text-[#EF4444] mt-1">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#7A7A7A] uppercase tracking-wider block mb-1">
                  Company *
                </label>
                <input
                  {...register("company")}
                  type="text"
                  placeholder="e.g. Acme Corp"
                  className="w-full px-4 py-2.5 bg-white border border-[#EFE7DD] rounded-[14px] text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
                />
                {errors.company && (
                  <p className="text-xs text-[#EF4444] mt-1">{errors.company.message}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-[#7A7A7A] uppercase tracking-wider block mb-1">
                  Status *
                </label>
                <select
                  {...register("status")}
                  className="w-full px-4 py-2.5 bg-white border border-[#EFE7DD] rounded-[14px] text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
                >
                  <option value="active">Active Customer</option>
                  <option value="prospect">Prospect</option>
                  <option value="lead">Lead</option>
                  <option value="inactive">Inactive Customer</option>
                  <option value="archive">Archive</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#7A7A7A] uppercase tracking-wider block mb-1">
                Last Contact Date *
              </label>
              <input
                {...register("lastContact")}
                type="date"
                className="w-full px-4 py-2.5 bg-white border border-[#EFE7DD] rounded-[14px] text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
              />
              {errors.lastContact && (
                <p className="text-xs text-[#EF4444] mt-1">{errors.lastContact.message}</p>
              )}
            </div>

            {!isEditMode && (
              <div>
                <label className="text-xs font-bold text-[#7A7A7A] uppercase tracking-wider block mb-1">
                  Initial Note (Optional)
                </label>
                <textarea
                  {...register("notes")}
                  rows={3}
                  placeholder="Add details about recent interaction..."
                  className="w-full px-4 py-2.5 bg-white border border-[#EFE7DD] rounded-[14px] text-sm text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
                />
              </div>
            )}
          </div>

          {/* Fixed Footer */}
          <div className="p-4 px-6 border-t border-[#EFE7DD] bg-white flex justify-end gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-[14px] text-sm font-semibold text-[#7A7A7A] hover:bg-[#F8F2E8] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-2.5 rounded-[14px] text-sm font-semibold bg-[#111111] text-white hover:bg-neutral-800 disabled:opacity-50 transition-all"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isEditMode ? "Save Changes" : "Create Customer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
