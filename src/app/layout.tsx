import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Celora - Advanced CRM Dashboard",
  description: "Modern, minimal, and high-performance CRM Dashboard built with Next.js App Router.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F8F2E8] text-[#111111] font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
