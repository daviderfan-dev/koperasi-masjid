import HomeClient from "@/components/HomeClient";
import { getSiteSettings } from "@/sanity/lib/getSiteSettings";
import { getManagementData } from "@/sanity/lib/getManagementData";
import { getHeroData } from "@/sanity/lib/getHeroData";

export default async function Home() {
  const [settings, management, hero] = await Promise.all([
    getSiteSettings(),
    getManagementData(),
    getHeroData(),
  ]);

  return <HomeClient settings={settings} management={management} hero={hero} />;
}