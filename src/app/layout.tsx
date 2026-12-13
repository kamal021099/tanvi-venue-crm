import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import AppShell from "@/components/AppShell";
import "./globals.css";

// Display serif for names and headings; Inter for UI text and numbers.
const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Venue Bookings — Demo",
  description: "Bookings, pencil holds, quotes and advances for banquet halls",
};

export const viewport: Viewport = {
  themeColor: "#5b2155",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
