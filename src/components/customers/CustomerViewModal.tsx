"use client";

import { useState } from "react";
import { Mail, Phone, Building2, Calendar, Pencil, Plus, Clock } from "lucide-react";
import { Customer } from "../../types/customer";
import {
  Dialog,
  DialogContent,
} from "../ui/dialog";
import { Button } from "../ui/button";

interface CustomerViewModalProps {
  customer: Customer | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (customer: Customer) => void;
  onAddNote: (customerId: string, text: string) => Promise<void>;
}

export function CustomerViewModal({
  customer,
  isOpen,
  onClose,
  onEdit,
  onAddNote,
}: CustomerViewModalProps) {
  const [noteInput, setNoteInput] = useState("");
  const [isSubmittingNote, setIsSubmittingNote] = useState(false);

  if (!customer) return null;

  const handleNoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setIsSubmittingNote(true);
    try {
      await onAddNote(customer.id, noteInput.trim());
      setNoteInput("");
    } finally {
      setIsSubmittingNote(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl w-[calc(100%-2rem)] bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] rounded-xl shadow-2xl border border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col md:flex-row max-h-[85vh] sm:max-h-[600px] overflow-y-auto md:overflow-hidden p-0 gap-0">
        
        {/* Left Column: Details Box */}
        <div className="w-full md:w-5/12 p-4 sm:p-6 border-b md:border-b-0 md:border-r border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col gap-6 bg-[#F8F2E8]/40 dark:bg-neutral-800/40 overflow-y-auto">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#111111] dark:text-[#F5F5F5]">Customer Profile</h3>
            <button
              onClick={() => onEdit(customer)}
              className="flex items-center gap-1.5 px-1 py-1 bg-transparent text-[#F89B2D] hover:text-[#E88712] text-xs font-bold transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" /> Edit
            </button>
          </div>

          {/* Profile Card */}
          <div className="flex items-center gap-4">
            <img
              src={customer.avatar}
              alt={customer.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#EFE7DD] dark:border-[#2A2A2A]"
            />
            <div>
              <h4 className="text-xl font-bold text-[#111111] dark:text-[#F5F5F5]">{customer.name}</h4>
              <span
                className={`inline-flex items-center gap-1 mt-1 px-3 py-0.5 rounded-full text-xs font-bold capitalize ${
                  customer.status === "active"
                    ? "bg-[#EBF7EE] dark:bg-emerald-950/60 text-[#3DBB63]"
                    : customer.status === "lead" || customer.status === "prospect"
                    ? "bg-[#FFF5EB] dark:bg-orange-950/60 text-[#F89B2D]"
                    : "bg-neutral-100 dark:bg-neutral-800 text-[#9E9E9E] dark:text-neutral-400"
                }`}
              >
                {customer.status}
              </span>
            </div>
          </div>

          {/* Details Box */}
          <div className="p-4 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg space-y-4 text-sm text-[#111111] dark:text-[#F5F5F5]">
            <div className="flex items-center">
              <Mail className="w-4 h-4 text-[#7A7A7A] dark:text-neutral-400 mr-3 flex-shrink-0" />
              <span className="font-medium truncate">{customer.email}</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 text-[#7A7A7A] dark:text-neutral-400 mr-3 flex-shrink-0" />
              <span className="font-medium">{customer.phone}</span>
            </div>
            <div className="flex items-center">
              <Building2 className="w-4 h-4 text-[#7A7A7A] dark:text-neutral-400 mr-3 flex-shrink-0" />
              <span className="font-medium">{customer.company}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 text-[#7A7A7A] dark:text-neutral-400 mr-3 flex-shrink-0" />
              <span className="font-medium">Last Contact: {customer.lastContact}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Notes & Activity */}
        <div className="w-full md:w-7/12 p-6 flex flex-col overflow-hidden h-full">
          <div className="flex items-center justify-between border-b border-[#EFE7DD] dark:border-[#2A2A2A] pb-3 mb-4 flex-shrink-0">
            <h3 className="text-lg font-bold text-[#111111] dark:text-[#F5F5F5]">Notes & Activity</h3>
          </div>

          {/* Add Note form */}
          <form onSubmit={handleNoteSubmit} className="space-y-2 mb-4 flex-shrink-0">
            <textarea
              rows={4}
              placeholder="Add interaction note..."
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              className="w-full px-3.5 py-3 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-xs text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider">
                Notes ({customer.notes.length})
              </span>
              <Button
                type="submit"
                disabled={isSubmittingNote || !noteInput.trim()}
                className="flex items-center gap-1 px-4 h-9 bg-[#F89B2D] text-white rounded-lg text-xs font-semibold hover:bg-[#E88712] disabled:opacity-50 transition-all border-none cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Note
              </Button>
            </div>
          </form>

          {/* Scrollable Notes List */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-2">
            {customer.notes.length === 0 ? (
              <p className="text-xs text-[#9E9E9E] dark:text-neutral-400 italic text-center py-8">No notes recorded yet.</p>
            ) : (
              customer.notes.map((note) => (
                <div
                  key={note.id}
                  className="p-3 bg-[#F8F2E8]/40 dark:bg-neutral-800/40 border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg space-y-1.5"
                >
                  <p className="text-xs text-[#111111] dark:text-[#F5F5F5] leading-relaxed">{note.text}</p>
                  <span className="text-[10px] text-[#7A7A7A] dark:text-neutral-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(note.createdAt).toLocaleString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </DialogContent>
    </Dialog>
  );
}
