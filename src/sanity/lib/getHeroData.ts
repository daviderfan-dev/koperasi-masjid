import { client } from "./client";

export type HeroData = {
  badge?: string;
  title?: string;
  subtitle?: string;
  backgroundImage?: {
    asset?: {
      url?: string;
    };
  };
  backgroundImageUrl?: string;
  overlayOpacity?: number;
  primaryCtaText?: string;
  secondaryCtaText?: string;
};

export async function getHeroData(): Promise<HeroData | null> {
  return client.fetch(
    `*[_type == "heroSection" && _id == "heroSection"][0]{
      badge,
      "title": coalesce(title, headline),
      "subtitle": coalesce(subtitle, subheadline),
      "backgroundImageUrl": coalesce(
        backgroundImage.asset->url,
        heroImage.asset->url,
        image.asset->url
      ),
      overlayOpacity,
      primaryCtaText,
      secondaryCtaText
    }`,
    {},
    { next: { revalidate: 60 } }
  );
}