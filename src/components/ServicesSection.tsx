import { layanan } from "@/data/koperasiData";

const span = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4"];

export default function ServicesSection() {
  return (
    <section id="layanan" className="wrap">
      <h2 className="h2 reveal">Empat layanan, semuanya berakad jelas</h2>
      <div className="grid gap-4 sm:gap-5 md:grid-cols-6">
        {layanan.map((l, i) => (
          <article key={l.judul} className={`reveal lift rounded-3xl p-6 sm:p-8 ${span[i]} ${i === 0 ? "bg-hijau text-white" : "bg-mint"}`}>
            {l.label && <p className={`mb-6 inline-block rounded-full px-3 py-1 text-xs font-bold ${i === 0 ? "bg-emas text-hijau" : "bg-white text-daun"}`}>{l.label}</p>}
            <h3 className={`text-xl font-bold sm:text-2xl ${i === 0 ? "" : "text-hijau"}`}>{l.judul}</h3>
            <p className={`mt-2 max-w-[60ch] ${i === 0 ? "text-white/80" : ""}`}>{l.isi}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
