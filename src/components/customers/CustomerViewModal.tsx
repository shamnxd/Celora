"use client";

import { useState } from "react";
import { Mail, Phone, Building2, Calendar, Pencil, Plus, Clock } from "lucide-react";
import { Customer } from "../../types/customer";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
      <DialogContent className="max-w-lg w-full bg-white rounded-xl shadow-2xl border border-[#EFE7DD] flex flex-col max-h-[85vh] overflow-hidden p-0 gap-0">
        {/* Header */}
        <DialogHeader className="p-6 pb-4 border-b border-[#EFE7DD] bg-white flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <DialogTitle className="text-xl font-bold text-[#111111]">Customer Details</DialogTitle>
            <button
              onClick={() => onEdit(customer)}
              className="flex items-center gap-1.5 px-3 py-1 bg-[#FFF5EB] hover:bg-[#F89B2D] hover:text-white text-[#F89B2D] text-xs font-bold rounded-lg border border-[#F89B2D]/20 transition-all"
            >
              <Pencil className="w-3.5 h-3.5" /> Edit
            </button>
          </div>
        </DialogHeader>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 pr-5">
          {/* Profile Card */}
          <div className="flex items-center gap-4">
            <img
              src={customer.avatar}
              alt={customer.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#EFE7DD]"
            />
            <div>
              <h4 className="text-xl font-bold text-[#111111]">{customer.name}</h4>
              <span
                className={`inline-flex items-center gap-1 mt-1 px-3 py-0.5 rounded-full text-xs font-bold capitalize ${
                  customer.status === "active"
                    ? "bg-[#EBF7EE] text-[#3DBB63]"
                    : customer.status === "lead" || customer.status === "prospect"
                    ? "bg-[#FFF5EB] text-[#F89B2D]"
                    : "bg-neutral-100 text-[#9E9E9E]"
                }`}
              >
                {customer.status}
              </span>
            </div>
          </div>

          {/* Details Box */}
          <div className="p-4 bg-[#F8F2E8] rounded-lg space-y-3 text-sm text-[#111111]">
            <div className="flex items-center">
              <Mail className="w-4 h-4 text-[#7A7A7A] mr-3 flex-shrink-0" />
              <span className="font-medium truncate">{customer.email}</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 text-[#7A7A7A] mr-3 flex-shrink-0" />
              <span className="font-medium">{customer.phone}</span>
            </div>
            <div className="flex items-center">
              <Building2 className="w-4 h-4 text-[#7A7A7A] mr-3 flex-shrink-0" />
              <span className="font-medium">{customer.company}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 text-[#7A7A7A] mr-3 flex-shrink-0" />
              <span className="font-medium">Last Contact: {customer.lastContact}</span>
            </div>
          </div>

          {/* Notes & Activity History Section */}
          <div className="space-y-3 pt-2 border-t border-[#EFE7DD]">
            <h5 className="text-sm font-bold text-[#111111] flex items-center justify-between">
              Notes & Activity History
              <span className="text-xs text-[#7A7A7A] font-normal">
                ({customer.notes.length})
              </span>
            </h5>

            <form onSubmit={handleNoteSubmit} className="space-y-2">
              <textarea
                rows={2}
                placeholder="Add interaction note..."
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#EFE7DD] rounded-lg text-xs text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
              />
              <Button
                type="submit"
                disabled={isSubmittingNote || !noteInput.trim()}
                className="flex items-center gap-1 px-3.5 h-8 bg-[#F89B2D] text-white rounded-lg text-xs font-semibold hover:bg-[#E88712] disabled:opacity-50 transition-all border-none"
              >
                <Plus className="w-3.5 h-3.5" /> Add Note
              </Button>
            </form>

            <div className="space-y-2 pt-1">
              {customer.notes.length === 0 ? (
                <p className="text-xs text-[#9E9E9E] italic">No notes recorded yet.</p>
              ) : (
                customer.notes.map((note) => (
                  <div
                    key={note.id}
                    className="p-3 bg-[#F8F2E8]/60 border border-[#EFE7DD] rounded-lg space-y-1"
                  >
                    <p className="text-xs text-[#111111] leading-relaxed">{note.text}</p>
                    <span className="text-[10px] text-[#7A7A7A] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(note.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-[#EFE7DD] bg-white flex justify-end flex-shrink-0">
          <Button
            onClick={onClose}
            className="px-5 h-11 rounded-lg text-sm font-semibold bg-[#111111] text-white hover:bg-neutral-800 transition-all border-none"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
