import { ArrowUpRight, Building2, MapPin, MessageCircle } from "lucide-react";
import { KOPERASI_INFO } from "@/data/koperasiData";

const COPYRIGHT_YEAR = 2026;

type SiteSettings = {
  siteName?: string;
  logoUrl?: string;
  logoAssetUrl?: string;
};

type FooterProps = {
  settings?: SiteSettings | null;
};

export default function Footer({ settings }: FooterProps) {
  const logoSrc = settings?.logoUrl || settings?.logoAssetUrl || "";
  const siteName = settings?.siteName || KOPERASI_INFO.name;

  const cleanWa = KOPERASI_INFO.whatsappNumber.replace(/\D/g, "");
  const waHref = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
      `Assalamu'alaikum Pengurus ${siteName}, saya ingin bertanya terkait keanggotaan.`
    )}`
    : "#daftar";

  return (
    <footer className="border-t border-white/10 bg-hijau text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <div className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`Logo ${siteName}`}
                  className="h-9 w-9 shrink-0 rounded-md bg-white/10 object-contain p-0.5"
                />
              ) : (
                <Building2 className="h-5 w-5 text-emas" />
              )}
              <span>{siteName}</span>
            </div>
            <p className="text-sm leading-relaxed text-white/75">
              Ekonomi umat yang berkah, bebas riba, dan dikelola secara terbuka untuk jamaah.
            </p>
            <p className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs text-emas">
              <span>Pengawasan & akad muamalah sesuai prinsip syariah</span>
            </p>
          </div>

          <div className="space-y-2.5 text-sm md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-emas">Navigasi</p>
            <ul className="space-y-2 text-white/80">
              {[
                ["#layanan", "Layanan & Akad"],
                ["#profil", "Visi, Misi & Pengurus"],
                ["#prinsip", "Prinsip Syariah"],
                ["#bergabung", "Cara Bergabung"],
                ["#kegiatan", "Kegiatan"],
                ["#faq", "FAQ & Pendaftaran"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-flex items-center gap-1 transition hover:text-emas focus-visible:outline-2 focus-visible:outline-emas"
                  >
                    <span>{label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-emas">Sekretariat</p>
            <div className="flex items-start gap-2.5 text-white/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emas" />
              <span>{KOPERASI_INFO.address}</span>
            </div>
            <a
              href={waHref}
              target={cleanWa ? "_blank" : undefined}
              rel={cleanWa ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emas hover:text-hijau"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Hubungi Sekretariat WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60">
          <p>
            © {COPYRIGHT_YEAR} {siteName}. Seluruh hak cipta dilindungi.
          </p>
          <p>Berbasis akad muamalah terbuka untuk jamaah.</p>
        </div>
      </div>
    </footer>
  );
}