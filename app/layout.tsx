import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "HakkaGo｜客語微通勤", description: "每天三分鐘，讓客語自然走進生活。", manifest: "/manifest.json", appleWebApp: { capable: true, statusBarStyle: "default", title: "HakkaGo" } };
export const viewport: Viewport = { themeColor: "#19334A", width: "device-width", initialScale: 1, maximumScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="zh-Hant"><body>{children}</body></html>; }
