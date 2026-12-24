import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { info, visi } from "@/data/koperasiData";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: info.nama,
  description: visi,
  icons: {
    icon: "/icon.png?v=2",
    shortcut: "/icon.png?v=2",
    apple: "/icon.png?v=2",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="bg-white font-sans text-slate-700 antialiased">{children}</body>
    </html>
  );
}