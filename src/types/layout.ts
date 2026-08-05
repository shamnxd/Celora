import React from "react";
import { Customer } from "./customer";

export interface DashboardLayoutProps {
  children: React.ReactNode;
}

export interface SidebarContentProps {
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onCloseMobile?: () => void;
  isMobile?: boolean;
}

export interface CustomerActivityListProps {
  customers: Customer[];
  isLoading: boolean;
  onViewDetails: (customer: Customer) => void;
}

export interface MetricsCardsProps {
  total: number;
  active: number;
  inactive: number;
  leads: number;
  connectedThisWeek?: number;
}
