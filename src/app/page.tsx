import AboutVisiMisi from "@/components/AboutVisiMisi";
import ActivitiesSection from "@/components/ActivitiesSection";
import FaqAndRegister from "@/components/FaqAndRegister";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MembershipSteps from "@/components/MembershipSteps";
import Navbar from "@/components/Navbar";
import PrinciplesSection from "@/components/PrinciplesSection";
import ServicesSection from "@/components/ServicesSection";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <Reveal delay={200}><ServicesSection /> </Reveal>
        <Reveal delay={200}><AboutVisiMisi /></Reveal>
        <Reveal delay={200}><PrinciplesSection /></Reveal>
        <Reveal delay={200}><MembershipSteps /></Reveal>
        <Reveal delay={200}><ActivitiesSection /></Reveal>
        <Reveal delay={200}><FaqAndRegister /></Reveal>
      </main>
      <Footer />
    </>
  );
}
