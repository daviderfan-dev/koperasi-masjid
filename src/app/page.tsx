import AboutVisiMisi from "@/components/AboutVisiMisi";
import ActivitiesSection from "@/components/ActivitiesSection";
import FaqAndRegister from "@/components/FaqAndRegister";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MembershipSteps from "@/components/MembershipSteps";
import Navbar from "@/components/Navbar";
import PrinciplesSection from "@/components/PrinciplesSection";
import ServicesSection from "@/components/ServicesSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutVisiMisi />
        <PrinciplesSection />
        <MembershipSteps />
        <ActivitiesSection />
        <FaqAndRegister />
      </main>
      <Footer />
    </>
  );
}
