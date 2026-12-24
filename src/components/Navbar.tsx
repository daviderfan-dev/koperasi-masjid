import { info, menu } from "@/data/koperasiData";
import MobileMenu from "./MobileMenu";

type SiteSettings = {
  siteName?: string;
  logoUrl?: string;
  logoAssetUrl?: string;
};

type NavbarProps = {
  settings?: SiteSettings | null;
};

export default function Navbar({ settings }: NavbarProps) {
  const logoSrc = settings?.logoUrl || settings?.logoAssetUrl || "";
  const siteName = settings?.siteName || info.nama;

  return (
    <header className="sticky top-0 z-20 border-b border-mint bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
        <a href="#" className="flex min-h-11 items-center gap-2 font-bold text-hijau">
          {logoSrc ? (
            <img
              src={logoSrc}
              alt={`Logo ${siteName}`}
              className="h-9 w-9 shrink-0 rounded-md object-contain"
            />
          ) : (
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-t-full rounded-b-md bg-hijau text-sm text-emas"
            >
              ص
            </span>
          )}
          <span className="max-w-[9.5rem] leading-tight sm:max-w-none">
            {siteName}
          </span>
        </a>
        <div className="hidden items-center gap-7 text-sm md:flex">
          {menu.map(([t, h]) => (
            <a key={h} href={h} className="py-3 hover:text-hijau">
              {t}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href="#daftar" className="btn !px-5 !py-2 text-sm">
            Daftar
          </a>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}