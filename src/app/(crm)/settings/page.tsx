import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings | Celora CRM",
  description: "Account settings and system preferences.",
};

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-[#111111]">
        Settings
      </h1>
      <p className="text-sm text-[#7A7A7A]">
        Manage your user profile and CRM workspace configurations.
      </p>
    </div>
  );
}
