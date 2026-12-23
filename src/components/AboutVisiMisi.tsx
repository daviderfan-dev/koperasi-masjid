import { misi, pengurus, visi } from "@/data/koperasiData";

export default function AboutVisiMisi() {
  return (
    <section id="tentang" className="bg-hijau text-white">
      <div className="wrap">
        <h2 className="mb-4 text-lg font-semibold text-emas">Visi kami</h2>
        <p className="max-w-4xl text-2xl font-semibold leading-snug md:text-4xl">{visi}</p>
        <h2 className="mb-4 mt-12 text-lg font-semibold text-emas">Misi kami</h2>
        <ol className="grid list-decimal gap-4 pl-5 md:grid-cols-2 md:gap-10">
          {misi.map((m) => <li key={m}>{m}</li>)}
        </ol>
        <h2 className="mb-4 mt-12 text-lg font-semibold text-emas">Pengurus</h2>
        <dl className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {pengurus.map((p) => (
            <div key={p.jabatan} className="reveal border-t border-white/20 pt-3">
              <dt className="font-semibold">{p.jabatan}</dt>
              <dd className="text-white/70">{p.nama}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
