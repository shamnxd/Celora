"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Sun,
  Moon,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Handshake,
  CheckSquare,
} from "lucide-react";
import { Logo, LogoIcon } from "../../components/Logo";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../../components/ui/dropdown-menu";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by rendering after mounting
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-9 h-9" />
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-9 h-9 rounded-lg bg-transparent flex items-center justify-center text-[#7A7A7A] hover:text-[#111111] hover:bg-[#F8F2E8]/60 dark:hover:bg-neutral-800 transition-all cursor-pointer focus:outline-none"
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

function ProfileDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="focus:outline-none cursor-pointer">
        <div className="flex items-center gap-2.5 hover:opacity-85 transition-opacity">
          <div className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
            JD
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-xs font-bold text-[#111111] leading-none">John Doe</p>
            <p className="text-[10px] text-[#7A7A7A] mt-1.5 leading-none font-medium">Admin</p>
          </div>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 bg-white border border-[#EFE7DD] rounded-lg shadow-lg p-1">
        <div className="px-3 py-2 border-b border-[#EFE7DD] mb-1">
          <p className="text-xs font-bold text-[#111111]">John Doe</p>
          <p className="text-[10px] text-[#7A7A7A]">john.doe@example.com</p>
        </div>
        <DropdownMenuItem className="px-3 py-2 text-xs text-[#111111] hover:bg-[#F8F2E8] rounded-md cursor-pointer flex items-center gap-2">
          <User className="w-3.5 h-3.5 text-[#7A7A7A]" /> My Profile
        </DropdownMenuItem>
        <DropdownMenuItem className="px-3 py-2 text-xs text-[#111111] hover:bg-[#F8F2E8] rounded-md cursor-pointer flex items-center gap-2">
          <Settings className="w-3.5 h-3.5 text-[#7A7A7A]" /> Settings
        </DropdownMenuItem>
        <DropdownMenuItem className="px-3 py-2 text-xs text-[#EF4444] hover:bg-red-50 rounded-md cursor-pointer flex items-center gap-2 border-t border-[#EFE7DD] mt-1 pt-2">
          <LogOut className="w-3.5 h-3.5 text-[#EF4444]" /> Log Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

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
    <div className="flex h-screen overflow-hidden">
      {/* Fixed Sidebar */}
      <aside
        className={`h-full bg-[#F8F2E8] border-r border-[#EFE7DD] flex flex-col justify-between flex-shrink-0 transition-all duration-300 ${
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
                <span className="text-xl font-bold tracking-tight text-[#111111]">
                  Celora
                </span>
              )}
            </div>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 rounded-lg text-[#7A7A7A] hover:text-[#111111] hover:bg-white/80 transition-colors focus:outline-none cursor-pointer"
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
                      ? "text-[#111111] bg-white font-bold"
                      : "text-[#7A7A7A] hover:text-[#111111] hover:bg-white/60"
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

        <div className="pt-6 border-t border-[#EFE7DD]">
          <div className={`flex items-center gap-3 ${isCollapsed ? "justify-center" : ""}`}>
            <div className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
              JD
            </div>
            {!isCollapsed && (
              <div>
                <p className="text-sm font-semibold text-[#111111]">John Doe</p>
                <p className="text-xs text-[#7A7A7A]">Admin</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
        {/* Fixed Header */}
        <header className="h-16 bg-white border-b border-[#EFE7DD] pl-8 pr-12 flex items-center flex-shrink-0">
          <div className="w-full max-w-[1280px] mx-auto flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#111111]">
              CRM Dashboard
            </h2>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <ProfileDropdown />
            </div>
          </div>
        </header>

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto p-8 w-full">
          <div className="max-w-[1280px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
