import { CustomerStatus } from "../types/customer";

export function getStatusBadgeStyles(status: CustomerStatus): string {
  switch (status) {
    case "active":
      return "bg-[#EBF7EE] dark:bg-emerald-950/60 text-[#3DBB63]";
    case "lead":
    case "prospect":
      return "bg-[#FFF5EB] dark:bg-orange-950/60 text-[#F89B2D]";
    case "inactive":
    default:
      return "bg-neutral-100 dark:bg-neutral-800 text-[#9E9E9E] dark:text-neutral-400";
  }
}
