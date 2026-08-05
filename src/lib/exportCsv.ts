import { Customer } from "../types/customer";

export function exportCustomersToCSV(customers: Customer[], filename: string = "celora_customers_export.csv") {
  if (!customers || customers.length === 0) return;

  const headers = ["ID", "Name", "Email", "Phone", "Company", "Status", "Last Contact", "Created Date"];
  const rows = customers.map((c) => [
    c.id,
    `"${c.name.replace(/"/g, '""')}"`,
    `"${c.email.replace(/"/g, '""')}"`,
    `"${c.phone.replace(/"/g, '""')}"`,
    `"${c.company.replace(/"/g, '""')}"`,
    c.status,
    c.lastContact,
    c.createdAt,
  ]);

  const csvContent = [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
