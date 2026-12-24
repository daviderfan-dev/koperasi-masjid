"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number; // Opsi untuk menunda animasi (dalam milidetik)
}

export default function Reveal({ children, delay = 0 }: RevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Membuat 'pengamat' untuk mengecek apakah elemen sudah masuk ke area layar (viewport)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Hentikan pengamatan setelah elemen muncul (agar animasi tidak berulang-ulang)
          if (ref.current) observer.unobserve(ref.current);
        }
      },
      {
        threshold: 0.1, // Animasi terpicu saat 10% bagian elemen sudah terlihat di layar
        rootMargin: "0px 0px -50px 0px" // Sedikit margin agar animasi terasa lebih natural
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      // Tailwind magic: Transisi halus selama 1 detik
      className={`transition-all duration-1000 ease-out ${isVisible
        ? "opacity-100 translate-y-0" // Posisi akhir (terlihat & di tempat asal)
        : "opacity-0 translate-y-16"  // Posisi awal (transparan & turun 64px)
        }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}