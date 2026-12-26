export type HeroData = {
  badge?: string;
  title?: string;
  subtitle?: string;
  backgroundImage?: {
    asset?: {
      url?: string;
    };
  };
  backgroundImageUrl?: string;
  overlayOpacity?: number;
  primaryCtaText?: string;
  secondaryCtaText?: string;
};

type HeroSectionProps = {
  hero?: HeroData | null;
};

export default function HeroSection({ hero }: HeroSectionProps) {
  const bgUrl = hero?.backgroundImageUrl || hero?.backgroundImage?.asset?.url || '';
  const overlayAlpha = (hero?.overlayOpacity ?? 75) / 100;

  const badge = hero?.badge || 'Koperasi Masjid As-Sholihin';
  const title = hero?.title || 'Ekonomi umat yang berkah, bebas riba.';
  const subtitle =
    hero?.subtitle ||
    'Bersama membangun ekonomi jamaah yang transparan, amanah, dan sesuai akad muamalah syariah.';
  const primaryCtaText = hero?.primaryCtaText || 'Daftar Sekarang';
  const secondaryCtaText = hero?.secondaryCtaText || 'Pelajari Akad';

  return (
    <section
      className="relative overflow-hidden bg-[#0F3D2E] text-white"
      style={
        bgUrl
          ? {
            backgroundImage: `url(${bgUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }
          : undefined
      }
    >
      {/* Layer Overlay Hijau Tema (tidak menghalangi klik CTA) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(135deg, rgba(15, 61, 46, ${overlayAlpha}) 0%, rgba(15, 61, 46, ${Math.min(
            overlayAlpha + 0.12,
            0.95
          )}) 100%)`,
        }}
      />

      {/* Konten Hero & CTA (50% lebar container di desktop) */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="w-full lg:w-1/2">
          <span className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
            {badge}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            {title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-white/90 md:text-lg">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#daftar"
              className="rounded-xl bg-[#D4A017] px-6 py-3 text-sm font-semibold text-[#0F3D2E] transition hover:opacity-90"
            >
              {primaryCtaText}
            </a>
            <a
              href="#prinsip"
              className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              {secondaryCtaText}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}