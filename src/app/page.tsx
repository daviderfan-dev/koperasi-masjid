import HomeClient from "@/components/HomeClient";
import { getSiteSettings } from "@/sanity/lib/getSiteSettings";

export default async function Home() {
  const settings = await getSiteSettings();

  return <HomeClient settings={settings} />;
}