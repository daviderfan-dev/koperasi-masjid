import { client } from './client';

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  siteName,
  logoUrl,
  "logoAssetUrl": logo.asset->url
}`;

export async function getSiteSettings() {
  return client.fetch(SITE_SETTINGS_QUERY, {}, { next: { revalidate: 60 } });
}