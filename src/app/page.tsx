import { Fragment, type ReactNode } from "react";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { TechLeader } from "@/components/sections/TechLeader";
import { PeopleCulture } from "@/components/sections/PeopleCulture";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { GetInTouch } from "@/components/sections/GetInTouch";
import { homeMetadata } from "@/lib/seo";
import { getHomePayload } from "@/cms/public";
import { WebPageJsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site";

export const metadata = homeMetadata();

const HIDDEN_HOME_SECTIONS = new Set(["stats", "news", "technology"]);

export default async function HomePage() {
  const { hero, industries, homepage } = await getHomePayload();

  const sections = (homepage?.length
    ? homepage
    : [
        { key: "hero", enabled: true },
        { key: "industries", enabled: true },
        { key: "techLeader", enabled: true },
        { key: "people", enabled: true },
        { key: "trustedBy", enabled: true },
        { key: "contact", enabled: true },
      ]
  ).filter((s) => s.enabled && !HIDDEN_HOME_SECTIONS.has(s.key));

  const map: Record<string, ReactNode> = {
    hero: <Hero cms={hero} />,
    industries: <Industries cmsItems={industries} />,
    techLeader: <TechLeader />,
    people: <PeopleCulture />,
    trustedBy: <TrustedBy />,
    contact: <GetInTouch />,
  };

  return (
    <>
      <WebPageJsonLd
        path="/"
        title={`${siteConfig.name} | Critical Power Infrastructure`}
        description={siteConfig.description}
        image={siteConfig.ogImage}
      />
      {sections.map((s) => (
        <Fragment key={s.key}>{map[s.key] ?? null}</Fragment>
      ))}
    </>
  );
}
