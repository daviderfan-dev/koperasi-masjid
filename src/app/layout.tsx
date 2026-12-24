import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { info, visi } from "@/data/koperasiData";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: info.nama,
  description: visi,
  icons: {
    icon: [{ url: "/icon.png?v=3", type: "image/png" }],
    shortcut: [{ url: "/icon.png?v=3", type: "image/png" }],
    apple: [{ url: "/icon.png?v=3", type: "image/png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="bg-white font-sans text-slate-700 antialiased">{children}</body>
    </html>
  );
}