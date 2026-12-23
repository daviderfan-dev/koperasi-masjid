import { langkah } from "@/data/koperasiData";

export default function MembershipSteps() {
  return (
    <section className="wrap">
      <h2 className="h2">Cara bergabung</h2>
      <ol className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
        {langkah.map((l, i) => (
          <li key={l.judul} className="reveal border-t-4 border-emas pt-4">
            <span className="tnum text-3xl font-extrabold text-daun">{i + 1}</span>
            <h3 className="my-2 font-bold text-hijau">{l.judul}</h3>
            <p className="text-sm">{l.isi}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
