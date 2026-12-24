"use client";

import { useState } from "react";
import { BookOpen, Calendar, ChevronRight, GraduationCap, HeartHandshake } from "lucide-react";
import { kegiatan } from "@/data/koperasiData";

const sideIcons = [BookOpen, GraduationCap, HeartHandshake];

export default function ActivitiesSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const utama = kegiatan[0];
  const lainnya = kegiatan.slice(1);

  if (!utama) return null;

  return (
    <section id="kegiatan" className="bg-mint/50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-daun">Agenda Jamaah</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-hijau sm:text-3xl">
            Kegiatan bersama
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <article className="card-active flex flex-col justify-between rounded-3xl border border-hijau/15 bg-white p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-hijau">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{utama.label ?? "Agenda Utama"}</span>
                </span>
                <span className="text-xs font-medium text-stone-500">Prioritas Tahunan</span>
              </div>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-hijau">{utama.judul}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{utama.isi}</p>
            </div>

            <a
              href="#daftar"
              className="mt-8 inline-flex w-fit items-center gap-1.5 rounded-xl bg-hijau px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-daun active:scale-[0.98]"
            >
              <span>Ikut Terdaftar Anggota</span>
              <ChevronRight className="h-4 w-4" />
            </a>
          </article>

          <div className="space-y-3 lg:col-span-6">
            {lainnya.map((item, idx) => {
              const Icon = sideIcons[idx % sideIcons.length];
              const isActive = selectedIdx === idx;

              return (
                <button
                  key={item.judul}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`card-active flex w-full items-start gap-4 rounded-2xl border p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hijau ${isActive
                      ? "border-hijau/40 bg-white ring-1 ring-hijau/15"
                      : "border-stone-200/80 bg-white/85"
                    }`}
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-hijau">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-hijau">{item.judul}</h3>
                      {item.label && (
                        <span className="rounded-full bg-[#F8F9F6] px-2.5 py-0.5 text-[11px] font-semibold text-daun ring-1 ring-stone-200">
                          {item.label}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{item.isi}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}