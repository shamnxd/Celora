"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Handshake, CheckSquare, Settings, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import { LogoIcon } from "../Logo";
import { SidebarContentProps } from "../../types/layout";

export function SidebarContent({
  isCollapsed = false,
  onToggleCollapse,
  onCloseMobile,
  isMobile = false,
}: SidebarContentProps) {
  const pathname = usePathname();

  const isDashboardActive = pathname === "/";
  const isCustomersActive = pathname.startsWith("/customers");

  const menuItems = [
    {
      name: "Dashboard",
      href: "/",
      icon: LayoutDashboard,
      active: isDashboardActive,
    },
    {
      name: "Customers",
      href: "/customers",
      icon: Users,
      active: isCustomersActive,
    },
    {
      name: "Deals",
      href: "#deals",
      icon: Handshake,
      active: false,
    },
    {
      name: "Tasks",
      href: "#tasks",
      icon: CheckSquare,
      active: false,
    },
    {
      name: "Settings",
      href: "#settings",
      icon: Settings,
      active: false,
    },
  ];

  return (
    <div className="flex flex-col justify-between h-full w-full">
      <div>
        <div
          className={`mb-8 flex items-center ${
            isCollapsed && !isMobile ? "flex-col gap-4 justify-center" : "justify-between"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F89B2D] text-white flex items-center justify-center p-1.5 shadow-sm flex-shrink-0">
              <LogoIcon className="w-full h-full text-white" />
            </div>
            {(!isCollapsed || isMobile) && (
              <span className="text-xl font-bold tracking-tight text-[#111111] dark:text-[#F5F5F5]">
                Celora
              </span>
            )}
          </div>
          {!isMobile && onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className="p-1.5 rounded-lg text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] hover:bg-white/80 dark:hover:bg-neutral-800 transition-colors focus:outline-none cursor-pointer"
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                  item.active
                    ? "text-[#111111] dark:text-[#F5F5F5] bg-white dark:bg-[#242424] font-bold shadow-xs"
                    : "text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] hover:bg-white/60 dark:hover:bg-neutral-800/60"
                } ${isCollapsed && !isMobile ? "justify-center px-0 w-12 h-11 mx-auto" : ""}`}
                title={isCollapsed && !isMobile ? item.name : undefined}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${item.active ? "text-[#F89B2D]" : ""}`} />
                {(!isCollapsed || isMobile) && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-[#EFE7DD] dark:border-[#2A2A2A]">
        <button
          onClick={onCloseMobile}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/40 transition-all cursor-pointer w-full ${
            isCollapsed && !isMobile ? "justify-center px-0 w-12 h-11 mx-auto" : ""
          }`}
          title={isCollapsed && !isMobile ? "Log Out" : undefined}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {(!isCollapsed || isMobile) && <span>Log Out</span>}
        </button>
      </div>
    </div>
  );
}
