"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();

  const isDashboardActive = pathname === "/";
  const isCustomersActive = pathname.startsWith("/customers");

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-white border-r border-[#EFE7DD] p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl bg-[#F89B2D] flex items-center justify-center font-bold text-white text-lg">
              C
            </div>
            <span className="text-xl font-bold tracking-tight text-[#111111]">
              Celora
            </span>
          </div>

          <nav className="space-y-1">
            <Link
              href="/"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-[14px] text-sm font-medium transition-all ${
                isDashboardActive
                  ? "text-[#111111] bg-[#F8F2E8] font-bold"
                  : "text-[#7A7A7A] hover:text-[#111111] hover:bg-[#F8F2E8]"
              }`}
            >
              <LayoutDashboard className={`w-5 h-5 ${isDashboardActive ? "text-[#F89B2D]" : ""}`} />
              Dashboard
            </Link>
            <Link
              href="/customers"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-[14px] text-sm font-medium transition-all ${
                isCustomersActive
                  ? "text-[#111111] bg-[#F8F2E8] font-bold"
                  : "text-[#7A7A7A] hover:text-[#111111] hover:bg-[#F8F2E8]"
              }`}
            >
              <Users className={`w-5 h-5 ${isCustomersActive ? "text-[#F89B2D]" : ""}`} />
              Customers
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-[#EFE7DD]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center text-xs font-semibold">
              JD
            </div>
            <div>
              <p className="text-sm font-semibold text-[#111111]">John Doe</p>
              <p className="text-xs text-[#7A7A7A]">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-[#EFE7DD] px-8 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#111111]">
            CRM Dashboard
          </h2>
        </header>

        <main className="flex-1 p-8 max-w-[1440px] mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
