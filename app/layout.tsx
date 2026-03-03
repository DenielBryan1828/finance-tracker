import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import "@/app/globals.css";
import { Sidebar } from "@/components/layout/sidebar";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  title: "Finance Tracker",
  description: "Modern finance dashboard with Next.js 14"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${manrope.variable} ${spaceGrotesk.variable} font-sans`}>
        <div className="min-h-screen lg:flex">
          <Sidebar />
          <div className="relative flex min-h-screen flex-1 flex-col overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.12),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.08),transparent_24%)]" />
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
