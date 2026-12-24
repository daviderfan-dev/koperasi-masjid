"use client";

import { useState } from "react";
import AboutVisiMisi from "@/components/AboutVisiMisi";
import ActivitiesSection from "@/components/ActivitiesSection";
import FaqAndRegister from "@/components/FaqAndRegister";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MembershipSteps from "@/components/MembershipSteps";
import Navbar from "@/components/Navbar";
import PrinciplesSection from "@/components/PrinciplesSection";
import Reveal from "@/components/Reveal";
import { ServicesSection } from "@/components/ServicesSection";

type SiteSettings = {
  siteName?: string;
  logoUrl?: string;
  logoAssetUrl?: string;
};

type HomeClientProps = {
  settings?: SiteSettings | null;
};

export default function HomeClient({ settings }: HomeClientProps) {
  const [selectedService, setSelectedService] = useState<string>("");

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-hijau focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      <Navbar settings={settings} />

      <main id="main-content">
        <HeroSection />

        <Reveal delay={80}>
          <ServicesSection onSelectService={setSelectedService} />
        </Reveal>

        <Reveal delay={120}>
          <AboutVisiMisi />
        </Reveal>

        <Reveal delay={140}>
          <PrinciplesSection />
        </Reveal>

        <Reveal delay={160}>
          <MembershipSteps />
        </Reveal>

        <Reveal delay={180}>
          <ActivitiesSection />
        </Reveal>

        <Reveal delay={200}>
          <FaqAndRegister selectedService={selectedService} />
        </Reveal>
      </main>

      <Footer settings={settings} />
    </>
  );
}