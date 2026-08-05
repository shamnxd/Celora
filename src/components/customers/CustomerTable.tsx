"use client";

import { useState, useEffect } from "react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Customer } from "../../types/customer";
import { CustomerTableProps } from "../../types/table";
import { CustomerToolbar } from "./CustomerToolbar";
import { MobileCustomerList } from "./MobileCustomerList";
import { DesktopCustomerTable } from "./DesktopCustomerTable";
import { PaginationFooter } from "./PaginationFooter";

export function CustomerTable({
  customers,
  isLoading,
  pagination,
  filters,
  selection,
  actions,
}: CustomerTableProps) {
  const { onViewDetails, onEdit, onDelete, onReorder, onAddCustomer } = actions;
  const { selectedIds, onToggleSelectAll, onToggleSelect } = selection;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const [orderedCustomers, setOrderedCustomers] = useState<Customer[]>(customers);

  useEffect(() => {
    setOrderedCustomers(customers);
  }, [customers]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = orderedCustomers.findIndex((c) => c.id === active.id);
      const newIndex = orderedCustomers.findIndex((c) => c.id === over.id);
      const reordered = arrayMove(orderedCustomers, oldIndex, newIndex);
      setOrderedCustomers(reordered);
      onReorder(reordered.map((c) => c.id));
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] dark:border-[#2A2A2A] overflow-hidden">
        <CustomerToolbar {...filters} onAddCustomer={onAddCustomer} />

        <MobileCustomerList
          isLoading={isLoading}
          customers={customers}
          orderedCustomers={orderedCustomers}
          selectedIds={selectedIds}
          onToggleSelect={onToggleSelect}
          onViewDetails={onViewDetails}
          onEdit={onEdit}
          onDelete={onDelete}
        />

        <DesktopCustomerTable
          isLoading={isLoading}
          customers={customers}
          orderedCustomers={orderedCustomers}
          selectedIds={selectedIds}
          onToggleSelectAll={onToggleSelectAll}
          onToggleSelect={onToggleSelect}
          onViewDetails={onViewDetails}
          onEdit={onEdit}
          onDelete={onDelete}
        />

        <PaginationFooter {...pagination} />
      </div>
    </DndContext>
  );
}
