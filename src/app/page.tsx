import HomeClient from "@/components/HomeClient";
import { getSiteSettings } from "@/sanity/lib/getSiteSettings";
import { getManagementData } from "@/sanity/lib/getManagementData";

export default async function Home() {
  const [settings, management] = await Promise.all([
    getSiteSettings(),
    getManagementData(),
  ]);

  return <HomeClient settings={settings} management={management} />;
}