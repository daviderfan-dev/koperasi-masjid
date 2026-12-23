import { kegiatan } from "@/data/koperasiData";

export default function ActivitiesSection() {
  const [utama, ...lain] = kegiatan;
  return (
    <section id="kegiatan" className="bg-mint">
      <div className="wrap">
        <h2 className="h2">Kegiatan bersama</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <article className="reveal lift rounded-2xl bg-white p-6 sm:p-8">
            <p className="text-sm font-semibold text-daun">{utama.label}</p>
            <h3 className="my-3 text-2xl font-bold text-hijau">{utama.judul}</h3>
            <p>{utama.isi}</p>
          </article>
          <ul className="divide-y divide-daun/20">
            {lain.map((k) => (
              <li key={k.judul} className="reveal py-4">
                <h3 className="font-bold text-hijau">{k.judul}</h3>
                <p>{k.isi}</p>
                <p className="text-sm text-daun">{k.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
