"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Calendar as CalendarIcon } from "lucide-react";
import { Customer } from "../../types/customer";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";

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
    control,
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

  const handleFormSubmit = async (data: CustomerFormValues) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg w-[calc(100%-2rem)] bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] rounded-xl shadow-2xl border border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col max-h-[90vh] overflow-hidden p-0 gap-0">
        {/* Header */}
        <DialogHeader className="p-4 sm:p-6 pb-3 sm:pb-4 border-b border-[#EFE7DD] dark:border-[#2A2A2A] bg-white dark:bg-[#1E1E1E] flex flex-row items-center justify-between">
          <DialogTitle className="text-lg sm:text-xl font-bold text-[#111111] dark:text-[#F5F5F5]">
            {isEditMode ? "Edit Customer" : "Add New Customer"}
          </DialogTitle>
        </DialogHeader>

        {/* Form Body */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col flex-1 overflow-hidden">
          <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
                Full Name *
              </Label>
              <Input
                {...register("name")}
                type="text"
                placeholder="e.g. Sarah Chen"
                className="w-full px-4 py-2.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-sm text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
              />
              {errors.name && (
                <p className="text-xs text-[#EF4444] mt-1">{errors.name.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
                  Email Address *
                </Label>
                <Input
                  {...register("email")}
                  type="email"
                  placeholder="sarah@techflow.io"
                  className="w-full px-4 py-2.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-sm text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
                />
                {errors.email && (
                  <p className="text-xs text-[#EF4444] mt-1">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
                  Phone Number *
                </Label>
                <Input
                  {...register("phone")}
                  type="text"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-2.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-sm text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
                />
                {errors.phone && (
                  <p className="text-xs text-[#EF4444] mt-1">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
                  Company *
                </Label>
                <Input
                  {...register("company")}
                  type="text"
                  placeholder="e.g. Acme Corp"
                  className="w-full px-4 py-2.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-sm text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
                />
                {errors.company && (
                  <p className="text-xs text-[#EF4444] mt-1">{errors.company.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
                  Status *
                </Label>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full h-11 px-4 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-sm text-[#111111] dark:text-[#F5F5F5] focus:ring-2 focus:ring-[#F89B2D]">
                        <SelectValue placeholder="Select Status" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-[#1E1E1E] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] rounded-lg shadow-lg">
                        <SelectItem value="active">Active Customer</SelectItem>
                        <SelectItem value="prospect">Prospect</SelectItem>
                        <SelectItem value="lead">Lead</SelectItem>
                        <SelectItem value="inactive">Inactive Customer</SelectItem>
                        <SelectItem value="archive">Archive</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
                Last Contact Date *
              </Label>
              <Controller
                name="lastContact"
                control={control}
                render={({ field }) => (
                  <Popover>
                    <PopoverTrigger className="w-full h-11 px-4 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-sm text-[#111111] dark:text-[#F5F5F5] flex items-center justify-between focus:ring-2 focus:ring-[#F89B2D] cursor-pointer">
                      <span>{field.value || "Select date"}</span>
                      <CalendarIcon className="w-4 h-4 text-[#7A7A7A] dark:text-neutral-400" />
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-white dark:bg-[#1E1E1E] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] rounded-lg shadow-xl" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value ? new Date(field.value) : undefined}
                        onSelect={(date) =>
                          field.onChange(date ? date.toISOString().split("T")[0] : "")
                        }
                        className="rounded-md"
                      />
                    </PopoverContent>
                  </Popover>
                )}
              />
              {errors.lastContact && (
                <p className="text-xs text-[#EF4444] mt-1">{errors.lastContact.message}</p>
              )}
            </div>

            {!isEditMode && (
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
                  Initial Note (Optional)
                </Label>
                <Textarea
                  {...register("notes")}
                  rows={3}
                  placeholder="Add details about recent interaction..."
                  className="w-full px-4 py-2.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-sm text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
                />
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 px-6 border-t border-[#EFE7DD] dark:border-[#2A2A2A] bg-white dark:bg-[#1E1E1E] flex justify-end flex-shrink-0">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 h-11 rounded-lg text-sm font-semibold bg-[#111111] dark:bg-[#F5F5F5] text-white dark:text-[#111111] hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isEditMode ? "Save Changes" : "Create Customer"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
