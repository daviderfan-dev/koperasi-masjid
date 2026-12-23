import { SYARIAH, prinsip } from "@/data/koperasiData";

export default function PrinciplesSection() {
  if (!SYARIAH) return null;
  return (
    <section className="bg-mint">
      <div className="wrap">
        <h2 className="h2 reveal">Amanah, adil, dan transparan</h2>
        <div className="grid gap-px overflow-hidden rounded-3xl bg-daun/20 sm:grid-cols-2 lg:grid-cols-4">
          {prinsip.map((p, i) => (
            <div key={p.judul} className="reveal bg-white p-6 sm:p-7">
              <span className="tnum text-sm font-bold text-hijau/60">0{i + 1}</span>
              <h3 className="my-2 font-bold text-hijau">{p.judul}</h3>
              <p className="text-sm">{p.isi}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
