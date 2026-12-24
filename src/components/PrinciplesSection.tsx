"use client";

import { useState } from "react";
import { Coins, FileCheck2, Landmark, ShieldCheck } from "lucide-react";
import { prinsip } from "@/data/koperasiData";

const principleIcons = [ShieldCheck, Landmark, FileCheck2, Coins];

export default function PrinciplesSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="prinsip" className="bg-mint/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-daun">Landasan Nilai</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-hijau sm:text-3xl">
            Amanah, adil, dan transparan
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {prinsip.map((item, idx) => {
            const Icon = principleIcons[idx % principleIcons.length];
            const isActive = activeIndex === idx;

            return (
              <button
                key={item.judul}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`card-active flex flex-col justify-between rounded-2xl border p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hijau ${isActive
                    ? "border-hijau/40 bg-white ring-1 ring-hijau/15"
                    : "border-stone-200/80 bg-white/90"
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-hijau">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-xs font-semibold text-stone-400 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-hijau">{item.judul}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.isi}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}