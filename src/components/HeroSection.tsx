import { SYARIAH, ayat } from "@/data/koperasiData";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-hijau text-white">
      <div className="wrap grid items-center gap-10 md:grid-cols-[1.2fr_1fr] md:gap-12">
        <div>
          <p className="enter mb-4 text-emas">Dikelola jamaah, untuk jamaah</p>
          <h1 className="enter text-[2.25rem] font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl" style={{ animationDelay: "60ms" }}>
            Ekonomi umat yang berkah{SYARIAH && ", bebas riba."}
          </h1>
          <p className="enter my-6 max-w-[60ch] text-base text-white/80 sm:text-lg" style={{ animationDelay: "120ms" }}>
            Menabung, mengembangkan usaha, dan saling membantu lewat koperasi yang tumbuh dari lingkungan Masjid As-Sholihin.
          </p>
          <div className="enter flex flex-wrap gap-3" style={{ animationDelay: "180ms" }}>
            <a href="#daftar" className="btn !bg-emas !text-hijau hover:!bg-white">Daftar jadi anggota</a>
            <a href="#layanan" className="btn !bg-transparent border border-white/40 hover:!bg-white/10">Lihat layanan</a>
          </div>
        </div>
        {/* Ganti dengan foto: <Image src="/masjid.jpg" fill alt="Masjid As-Sholihin" className="object-cover" /> */}
        <div aria-hidden className="enter relative mx-auto aspect-[4/5] w-full max-w-[17rem] overflow-hidden rounded-t-full border-[10px] border-emas/90 bg-gradient-to-b from-daun to-mint sm:max-w-sm" style={{ animationDelay: "120ms" }}>
          <div className="absolute inset-x-0 bottom-0 mx-auto h-2/5 w-3/4 rounded-t-full bg-hijau" />
        </div>
      </div>
      {SYARIAH && (
        <div className="border-t border-white/10 bg-black/20 px-4 py-4 text-center text-sm">
          <p className="italic">“{ayat.teks}”</p>
          <p className="text-emas">{ayat.sumber}</p>
        </div>
      )}
    </section>
  );
}
