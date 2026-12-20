import { Metadata } from "next";
import Hero from "../components/Hero";
import HomeNewsSection from "../components/HomeNewsSection";
import FlagshipProgramSection from "../components/FlagshipProgramSection";
import ImpactStatsSection from "../components/ImpactStatsSection";
import {
  client,
  LATEST_NEWS_QUERY,
  fetchOptions,
  NewsItem,
  SITE_SETTINGS_QUERY,
  settingsFetchOptions,
  SiteSettings,
} from "@/app/lib/sanity";
import { CURRENT_LIT_EDITION } from "@/app/lib/litEdition";
import { resolveLitFlyer } from "@/app/lib/litFlyer";

export const metadata: Metadata = {
  title: "CanCAF - Strengthening Cancer Care",
  description: "CanCAF (Cancer Care Africa Foundation) is dedicated to strengthening cancer care capacity through training, awareness, partnerships, and capacity building initiatives.",
  openGraph: {
    title: "CanCAF - Strengthening Cancer Care",
    description: "Dedicated to strengthening cancer care capacity through training, awareness, partnerships, and capacity building.",
    type: "website",
  },
};

export default async function Home() {
  // Fetch latest news from Sanity
  const news = await client.fetch<NewsItem[]>(LATEST_NEWS_QUERY, {}, fetchOptions);

  // Drives the upcoming-programme flyer in the hero
  const settings = await client.fetch<SiteSettings | null>(
    SITE_SETTINGS_QUERY,
    {},
    settingsFetchOptions
  );
  const litFlyer = resolveLitFlyer();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero section - full bleed, navbar overlays on top */}
      {/* Unset in Sanity reads as open, matching /programs/lit and the server action.
          Shown only once the current edition's flyer is in /public. */}
      <Hero
        upcomingFlyer={
          settings?.litRegistrationOpen !== false && litFlyer
            ? { src: litFlyer, alt: CURRENT_LIT_EDITION.flyerAlt }
            : null
        }
        notice={
          settings?.litRegistrationOpen === false
            ? CURRENT_LIT_EDITION.postponement?.short
            : undefined
        }
      />

      {/* News Section */}
      <HomeNewsSection news={news} />

      {/* Flagship Program Section */}
      <FlagshipProgramSection />

      {/* Impact Stats Section - Cancer figures */}
      <ImpactStatsSection />
    </div>
  );
}
