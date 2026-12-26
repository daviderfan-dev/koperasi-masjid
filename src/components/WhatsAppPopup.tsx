"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, Send, X } from "lucide-react";

const WA_NUMBER = "6281234567890"; // Ganti dengan nomor WA pengelola (format internasional tanpa +)

const QUICK_TOPICS = [
  "Info pendaftaran anggota",
  "Konsultasi akad & layanan",
  "Konfirmasi administrasi",
];

export default function WhatsAppPopup() {
  const [open, setOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [message, setMessage] = useState(
    "Assalamu'alaikum, saya ingin bertanya terkait layanan Koperasi Masjid As-Sholihin."
  );

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const waUrl = `https://wa.me/$6281332334058?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div
          role="dialog"
          aria-label="Chat WhatsApp Pengelola"
          className="w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-[#0F3D2E] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">Pengelola Koperasi</p>
              <p className="text-[11px] text-white/80">Balas via WhatsApp resmi</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup popup WhatsApp"
              className="rounded-lg p-1 text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3 p-4">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() =>
                    setMessage(
                      `Assalamu'alaikum, saya ingin menanyakan: ${topic.toLowerCase()}.`
                    )
                  }
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:border-[#0F3D2E]/40 hover:bg-[#0F3D2E]/5"
                >
                  {topic}
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-700 focus:border-[#0F3D2E] focus:outline-none"
            />

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#15803D] active:scale-[0.98]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Kirim ke WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        {showScrollTop && (
          <button
            type="button"
            onClick={handleScrollTop}
            aria-label="Gulir ke halaman paling atas"
            title="Ke atas"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0F3D2E]/15 bg-white text-[#0F3D2E] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#eaf4ee] active:scale-[0.95]"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Buka chat WhatsApp pengelola"
          className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#15803D] active:scale-[0.96]"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">Chat Pengelola</span>
        </button>
      </div>
    </div>
  );
}