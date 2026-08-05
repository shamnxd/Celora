import Link from "next/link";
import { LayoutDashboard, Users, Settings } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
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
              className="flex items-center gap-3 px-3 py-2.5 rounded-[14px] text-sm font-medium text-[#7A7A7A] hover:text-[#111111] hover:bg-[#F8F2E8] transition-all"
            >
              <LayoutDashboard className="w-5 h-5" />
              Overview
            </Link>
            <Link
              href="/customers"
              className="flex items-center gap-3 px-3 py-2.5 rounded-[14px] text-sm font-medium text-[#111111] bg-[#F8F2E8] transition-all"
            >
              <Users className="w-5 h-5 text-[#F89B2D]" />
              Customers
            </Link>

            <Link
              href="/settings"
              className="flex items-center gap-3 px-3 py-2.5 rounded-[14px] text-sm font-medium text-[#7A7A7A] hover:text-[#111111] hover:bg-[#F8F2E8] transition-all"
            >
              <Settings className="w-5 h-5" />
              Settings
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
