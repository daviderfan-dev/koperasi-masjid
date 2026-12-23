"use client";
import { useEffect, useState } from "react";
import { menu } from "@/data/koperasiData";

export default function MobileMenu() {
  const [buka, setBuka] = useState(false);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setBuka(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <div className="relative md:hidden">
      <button
        onClick={() => setBuka(!buka)}
        aria-expanded={buka}
        aria-controls="menu-hp"
        aria-label={buka ? "Tutup menu" : "Buka menu"}
        className="grid h-11 w-11 place-items-center rounded-full border border-hijau/20 text-hijau transition-transform active:scale-[0.97]"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          {buka ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {buka && (
        <div id="menu-hp" className="enter absolute right-0 mt-2 w-56 rounded-2xl border border-mint bg-white p-2 shadow-lg">
          {menu.map(([t, h]) => (
            <a key={h} href={h} onClick={() => setBuka(false)} className="block rounded-xl px-4 py-3 hover:bg-mint">{t}</a>
          ))}
        </div>
      )}
    </div>
  );
}
