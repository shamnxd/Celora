"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ProfileDisplay } from "@/components/layout/ProfileDisplay";
import { SidebarContent } from "@/components/layout/SidebarContent";
import { DashboardLayoutProps } from "@/types/layout";

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-[#121212] text-[#111111] dark:text-[#F5F5F5]">
      {/* Mobile Sidebar Off-Canvas Drawer (< md) */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-64 p-6 bg-[#F8F2E8] dark:bg-[#181818] border-r border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col justify-between h-full">
          <SidebarContent isMobile={true} onCloseMobile={() => setMobileMenuOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Fixed Desktop Sidebar (>= md) */}
      <aside
        className={`hidden md:flex h-full bg-[#F8F2E8] dark:bg-[#181818] border-r border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col justify-between flex-shrink-0 transition-all duration-300 ${
          isCollapsed ? "w-20 p-4" : "w-64 p-6"
        }`}
      >
        <SidebarContent
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
        />
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-[#121212]">
        {/* Fixed Header */}
        <header className="h-16 bg-white dark:bg-[#121212] border-b border-[#EFE7DD] dark:border-[#2A2A2A] px-4 sm:px-6 md:pl-8 md:pr-12 flex items-center flex-shrink-0">
          <div className="w-full max-w-[1350px] mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-2 rounded-lg text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                aria-label="Open mobile navigation"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h2 className="text-base sm:text-lg font-semibold text-[#111111] dark:text-[#F5F5F5]">
                CRM Dashboard
              </h2>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <ThemeToggle />
              <ProfileDisplay />
            </div>
          </div>
        </header>

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto px-3 sm:px-6 md:px-8 pt-4 sm:pt-5 pb-6 sm:pb-8 w-full">
          <div className="max-w-[1350px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
