import { client } from './client';

export const LANDING_PAGE_QUERY = `*[_type == "landingPage" && _id == "landingPage"][0]{
  heroBadge,
  heroTitle,
  heroSubtitle,
  vision,
  missions,
  principles,
  membershipSteps,
  activities,
  footerName,
  footerAddress,
  footerWhatsapp,
  footerTagline
}`;

export async function getLandingContent() {
  return client.fetch(LANDING_PAGE_QUERY, {}, { next: { revalidate: 60 } });
}