"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Sun,
  Moon,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Handshake,
  CheckSquare,
  Menu,
} from "lucide-react";
import { LogoIcon } from "../../components/Logo";
import { useTheme } from "next-themes";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-9 h-9" />;
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-9 h-9 rounded-lg bg-transparent flex items-center justify-center text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] hover:bg-[#F8F2E8]/60 dark:hover:bg-neutral-800 transition-all cursor-pointer focus:outline-none"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-[#F89B2D]" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
}

function ProfileDisplay() {
  return (
    <div className="flex items-center gap-2.5 hover:opacity-85 transition-opacity cursor-pointer">
      <img
        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80"
        alt="John Doe"
        className="w-9 h-9 rounded-full object-cover border-2 border-[#EFE7DD] dark:border-[#2A2A2A] flex-shrink-0"
      />
      <div className="text-left hidden sm:block">
        <p className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5] leading-none">John Doe</p>
        <p className="text-[10px] text-[#7A7A7A] dark:text-neutral-400 mt-1.5 leading-none font-medium">Admin</p>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <div className="flex h-screen overflow-hidden bg-white dark:bg-[#121212] text-[#111111] dark:text-[#F5F5F5]">
      {/* Mobile Sidebar Off-Canvas Drawer (< md) */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-64 p-6 bg-[#F8F2E8] dark:bg-[#181818] border-r border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col justify-between h-full">
          <div>
            <SheetHeader className="p-0 border-none mb-6">
              <SheetTitle className="flex items-center gap-2.5 text-left">
                <div className="w-8 h-8 rounded-xl bg-[#F89B2D] text-white flex items-center justify-center p-1.5 shadow-sm flex-shrink-0">
                  <LogoIcon className="w-full h-full text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight text-[#111111] dark:text-[#F5F5F5]">
                  Celora
                </span>
              </SheetTitle>
            </SheetHeader>

            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                      item.active
                        ? "text-[#111111] dark:text-[#F5F5F5] bg-white dark:bg-[#242424] font-bold shadow-xs"
                        : "text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] hover:bg-white/60 dark:hover:bg-neutral-800/60"
                    }`}
                  >
                    <Icon className={`w-5 h-5 flex-shrink-0 ${item.active ? "text-[#F89B2D]" : ""}`} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#EFE7DD] dark:border-[#2A2A2A]">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/40 transition-all cursor-pointer w-full"
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              <span>Log Out</span>
            </button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Fixed Desktop Sidebar (>= md) */}
      <aside
        className={`hidden md:flex h-full bg-[#F8F2E8] dark:bg-[#181818] border-r border-[#EFE7DD] dark:border-[#2A2A2A] flex-col justify-between flex-shrink-0 transition-all duration-300 ${
          isCollapsed ? "w-20 p-4" : "w-64 p-6"
        }`}
      >
        <div>
          <div
            className={`mb-8 flex items-center ${
              isCollapsed ? "flex-col gap-4 justify-center" : "justify-between"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#F89B2D] text-white flex items-center justify-center p-1.5 shadow-sm flex-shrink-0">
                <LogoIcon className="w-full h-full text-white" />
              </div>
              {!isCollapsed && (
                <span className="text-xl font-bold tracking-tight text-[#111111] dark:text-[#F5F5F5]">
                  Celora
                </span>
              )}
            </div>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 rounded-lg text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] hover:bg-white/80 dark:hover:bg-neutral-800 transition-colors focus:outline-none cursor-pointer"
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    item.active
                      ? "text-[#111111] dark:text-[#F5F5F5] bg-white dark:bg-[#242424] font-bold shadow-xs"
                      : "text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] hover:bg-white/60 dark:hover:bg-neutral-800/60"
                  } ${isCollapsed ? "justify-center px-0 w-12 h-11 mx-auto" : ""}`}
                  title={isCollapsed ? item.name : undefined}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${item.active ? "text-[#F89B2D]" : ""}`} />
                  {!isCollapsed && <span>{item.name}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer — Log Out */}
        <div className="pt-6 border-t border-[#EFE7DD] dark:border-[#2A2A2A]">
          <button
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/40 transition-all cursor-pointer w-full ${
              isCollapsed ? "justify-center px-0 w-12 h-11 mx-auto" : ""
            }`}
            title={isCollapsed ? "Log Out" : undefined}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span>Log Out</span>}
          </button>
        </div>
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
