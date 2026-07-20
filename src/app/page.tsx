import { Fragment, type ReactNode } from "react";
import { Hero } from "@/components/sections/Hero";
import { CompanyStats } from "@/components/sections/CompanyStats";
import { Industries } from "@/components/sections/Industries";
import { TechLeader } from "@/components/sections/TechLeader";
import { PeopleCulture } from "@/components/sections/PeopleCulture";
import { LatestNews } from "@/components/sections/LatestNews";
import { TechnologyBanner } from "@/components/sections/TechnologyBanner";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { GetInTouch } from "@/components/sections/GetInTouch";
import { homeMetadata } from "@/lib/seo";
import { getHomePayload } from "@/cms/public";

export const metadata = homeMetadata();

export default async function HomePage() {
  const { hero, industries, homepage } = await getHomePayload();

  const sections = (homepage?.length
    ? homepage
    : [
        { key: "hero", enabled: true },
        { key: "stats", enabled: true },
        { key: "industries", enabled: true },
        { key: "techLeader", enabled: true },
        { key: "people", enabled: true },
        { key: "news", enabled: true },
        { key: "technology", enabled: true },
        { key: "trustedBy", enabled: true },
        { key: "contact", enabled: true },
      ]
  ).filter((s) => s.enabled);

  const map: Record<string, ReactNode> = {
    hero: <Hero cms={hero} />,
    stats: <CompanyStats />,
    industries: <Industries cmsItems={industries} />,
    techLeader: <TechLeader />,
    people: <PeopleCulture />,
    news: <LatestNews />,
    technology: <TechnologyBanner />,
    trustedBy: <TrustedBy />,
    contact: <GetInTouch />,
  };

  return (
    <>
      {sections.map((s) => (
        <Fragment key={s.key}>{map[s.key] ?? null}</Fragment>
      ))}
    </>
  );
}
