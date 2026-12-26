"use client";

import { useEffect, useState } from "react";
import { info, menu } from "@/data/koperasiData";
import MobileMenu from "./MobileMenu";

type SiteSettings = {
  siteName?: string;
  logoUrl?: string;
  logoAssetUrl?: string;
};

type NavbarProps = {
  settings?: SiteSettings | null;
};

export default function Navbar({ settings }: NavbarProps) {
  const [activeHash, setActiveHash] = useState<string>("");

  const logoSrc = settings?.logoUrl || settings?.logoAssetUrl || "";
  const siteName = settings?.siteName || info.nama;

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash || "");
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      setActiveHash(href);
    }
  };

  return (
    <header className="sticky top-0 z-20 border-b border-mint bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
        <a
          href="#"
          onClick={() => setActiveHash("")}
          className="flex min-h-11 items-center gap-2 font-bold text-hijau transition-transform duration-150 active:scale-[0.98]"
        >
          {logoSrc ? (
            <img
              src={logoSrc}
              alt={`Logo ${siteName}`}
              className="h-9 w-9 shrink-0 rounded-md object-contain"
            />
          ) : (
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-t-full rounded-b-md bg-hijau text-sm text-emas"
            >
              ص
            </span>
          )}
          <span className="max-w-[9.5rem] leading-tight sm:max-w-none">
            {siteName}
          </span>
        </a>

        <div className="hidden items-center gap-2 text-sm md:flex lg:gap-4">
          {menu.map(([label, href]) => {
            const isActive = activeHash === href;
            return (
              <a
                key={href}
                href={href}
                onClick={() => handleNavClick(href)}
                aria-current={isActive ? "page" : undefined}
                className={`group relative inline-flex min-h-11 items-center justify-center rounded-xl px-3 py-2 font-medium whitespace-nowrap transition-all duration-150 select-none active:scale-[0.96] active:bg-hijau/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emas ${isActive
                    ? "bg-hijau/8 text-hijau font-semibold"
                    : "text-slate-700 hover:bg-hijau/5 hover:text-hijau"
                  }`}
              >
                <span>{label}</span>
                <span
                  aria-hidden
                  className={`absolute bottom-1.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-emas transition-all duration-200 ${isActive ? "w-3/5" : "w-0 group-hover:w-3/5"
                    }`}
                />
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#daftar"
            onClick={() => handleNavClick("#daftar")}
            className="btn inline-flex min-h-10 items-center justify-center text-center leading-none whitespace-nowrap !px-5 !py-2 text-sm transition-all duration-150 select-none hover:brightness-105 active:scale-[0.96] active:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emas"
          >
            Daftar
          </a>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}