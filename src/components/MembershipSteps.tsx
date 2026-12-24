"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle, ClipboardList, UserCheck, WalletCards } from "lucide-react";
import { langkah } from "@/data/koperasiData";

const stepIcons = [ClipboardList, UserCheck, WalletCards, CheckCircle];

export default function MembershipSteps() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="bergabung" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-daun">Alur Keanggotaan</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-hijau sm:text-3xl">
              Cara bergabung
            </h2>
          </div>
          <a
            href="#daftar"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-hijau hover:text-daun focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hijau"
          >
            <span>Mulai isi formulir</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {langkah.map((step, index) => {
            const Icon = stepIcons[index % stepIcons.length];
            const isSelected = activeStep === index;

            return (
              <li key={step.judul}>
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`card-active flex h-full w-full flex-col justify-between rounded-2xl border p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hijau ${isSelected
                      ? "border-hijau bg-mint/70"
                      : "border-stone-200 bg-[#F8F9F6]"
                    }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-hijau text-emas">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-xs font-bold text-hijau tabular-nums ring-1 ring-stone-200">
                        Langkah {index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-bold text-hijau">{step.judul}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">{step.isi}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}