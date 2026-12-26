"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Compass, Shield, Users } from "lucide-react";
import { misi as defaultMisi, pengurus as defaultPengurus, visi as defaultVisi } from "@/data/koperasiData";

type RoleFilter = "all" | "harian" | "pengawas";

export interface PengurusItem {
  nama: string;
  jabatan: string;
  kelompok?: "pengurus" | "pengawas";
}

interface AboutVisiMisiProps {
  visiText?: string;
  misiList?: string[];
  managementTitle?: string;
  managementSubtitle?: string;
  pengurusList?: PengurusItem[];
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function AboutVisiMisi({
  visiText,
  misiList,
  managementTitle,
  managementSubtitle,
  pengurusList,
}: AboutVisiMisiProps) {
  const [filter, setFilter] = useState<RoleFilter>("all");

  const activeVisi = visiText || defaultVisi;
  const activeMisi = misiList && misiList.length > 0 ? misiList : defaultMisi;
  const activePengurus = pengurusList && pengurusList.length > 0 ? pengurusList : defaultPengurus;

  const filteredPengurus = useMemo(() => {
    if (filter === "all") return activePengurus;
    return activePengurus.filter((item) => {
      if ("kelompok" in item && item.kelompok) {
        return filter === "pengawas" ? item.kelompok === "pengawas" : item.kelompok === "pengurus";
      }
      const role = item.jabatan.toLowerCase();
      const isSupervisory =
        role.includes("pengawas") || role.includes("syariah") || role.includes("dps");
      return filter === "pengawas" ? isSupervisory : !isSupervisory;
    });
  }, [filter, activePengurus]);

  return (
    <section id="profil" className=" scroll-mt-20 bg-hijau py-16 text-white sm:py-24">
      <div id="tentang" className="sr-only" />
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="card-active rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-emas/20 px-3 py-1 text-xs font-semibold text-emas">
              <Compass className="h-3.5 w-3.5" />
              <span>Visi Koperasi</span>
            </div>
            <h2 className="mt-4 text-xl font-bold leading-snug tracking-tight sm:text-2xl">
              {activeVisi}
            </h2>
          </div>

          <div className="card-active rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-8 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emas">
              <Shield className="h-3.5 w-3.5" />
              <span>Misi Utama</span>
            </div>
            <ul className="mt-4 space-y-3.5">
              {activeMisi.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-white/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emas" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-emas">
                <Users className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-lg font-bold tracking-tight">
                  {managementTitle || "Struktur Pengurus & Pengawas"}
                </h3>
                <p className="text-xs text-white/70">
                  {managementSubtitle || "Tata kelola terbuka untuk anggota jamaah"}
                </p>
              </div>
            </div>

            <div className="inline-flex rounded-xl border border-white/15 bg-black/15 p-1 text-xs font-semibold">
              {(
                [
                  ["all", "Semua"],
                  ["harian", "Pengurus"],
                  ["pengawas", "Pengawas & DPS"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-lg px-3 py-1.5 transition focus-visible:outline-2 focus-visible:outline-emas ${filter === key ? "bg-emas text-hijau" : "text-white/80 hover:text-white"
                    }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPengurus.map((org, idx) => (
              <article
                key={`${org.jabatan}-${org.nama}-${idx}`}
                className="card-active flex items-center gap-3.5 rounded-2xl border border-white/12 bg-white/[0.05] p-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emas/20 text-xs font-bold text-emas">
                  {getInitials(org.jabatan)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-white">{org.jabatan}</p>
                  <p className="truncate text-xs text-white/75">{org.nama}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}