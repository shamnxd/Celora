import * as XLSX from "xlsx";
import { Customer } from "../types/customer";

export function exportCustomersToCSV(
  customers: Customer[],
  filename: string = "celora_customers_export.xlsx"
) {
  if (!customers || customers.length === 0) return;

  const data = customers.map((c) => ({
    ID: c.id,
    Name: c.name,
    Email: c.email,
    Phone: c.phone,
    Company: c.company,
    Status: c.status.charAt(0).toUpperCase() + c.status.slice(1),
    "Last Contact": c.lastContact,
    "Created Date": c.createdAt,
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);

  // Auto-calculate column widths for all fields with generous padding
  const headers = Object.keys(data[0]) as (keyof (typeof data)[0])[];
  const colWidths = headers.map((header) => {
    const maxContentLen = Math.max(
      header.length,
      ...data.map((row) => String(row[header] || "").length)
    );
    return { wch: Math.max(maxContentLen + 5, 14) };
  });

  worksheet["!cols"] = colWidths;

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Customers");

  // Output as Excel spreadsheet (.xlsx)
  const exportFilename = filename.replace(/\.csv$/, ".xlsx");

  XLSX.writeFile(workbook, exportFilename.endsWith(".xlsx") ? exportFilename : `${exportFilename}.xlsx`);
}
