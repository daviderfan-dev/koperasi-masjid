"use client";

import { ArrowUpRight, Briefcase, HeartHandshake, Landmark, Wallet } from "lucide-react";
import { layanan } from "@/data/koperasiData";
export default ServicesSection;

const icons = [Wallet, Landmark, Briefcase, HeartHandshake];
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

export function ServicesSection({ onSelectService }: { onSelectService?: (title: string) => void }) {
  return (
    <section id="layanan" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-daun">Layanan Utama</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-hijau sm:text-3xl">
            Empat layanan, semuanya berakad jelas
          </h2>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        {layanan.map((item, i) => {
          const Icon = icons[i % icons.length];
          const featured = i === 0;

          return (
            <article
              key={item.judul}
              className={`card-active group flex flex-col justify-between rounded-3xl p-6 sm:p-7 ${spans[i]} ${featured ? "bg-hijau text-white" : "bg-white text-stone-800"
                }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${featured ? "bg-white/15 text-emas" : "bg-mint text-hijau"
                      }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  {item.label && (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${featured ? "bg-emas text-hijau" : "bg-mint text-hijau"
                        }`}
                    >
                      {item.label}
                    </span>
                  )}
                </div>

                <h3 className={`mt-5 text-xl font-bold ${featured ? "text-white" : "text-hijau"}`}>
                  {item.judul}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${featured ? "text-white/80" : "text-stone-600"}`}>
                  {item.isi}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSelectService?.(item.judul);
                  document.getElementById("daftar")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 ${featured
                  ? "text-emas hover:text-white focus-visible:outline-emas"
                  : "text-hijau hover:text-daun focus-visible:outline-hijau"
                  }`}
              >
                <span>Ajukan layanan</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}