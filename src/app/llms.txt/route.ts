import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

function block() {
  const site = siteConfig.url;
  return `# Trident Energy International

> ${siteConfig.description}

## Identity

- Name: ${siteConfig.name}
- Website: ${site}

Trident Energy International engineers critical power infrastructure for industries that cannot pause. Public pages cover UPS systems, battery energy storage, telecom power, solar and hybrid energy, and related engineering services.

## Products

- UPS Systems: ${absoluteUrl("/products/ups-systems")}
- Battery Energy Storage: ${absoluteUrl("/products/battery-energy-storage")}
- Telecom Power: ${absoluteUrl("/products/telecom-power")}
- Solar Energy: ${absoluteUrl("/products/solar-energy")}
- Critical Power: ${absoluteUrl("/products/critical-power")}
- Product overview: ${absoluteUrl("/products")}

## Solutions

- Data Centres: ${absoluteUrl("/solutions/data-centres")}
- Industrial Power: ${absoluteUrl("/solutions/industrial-power")}
- Telecom Networks: ${absoluteUrl("/solutions/telecom-networks")}
- Renewable Integration: ${absoluteUrl("/solutions/renewable-integration")}
- Mission-Critical Sites: ${absoluteUrl("/solutions/mission-critical")}
- Solutions overview: ${absoluteUrl("/solutions")}

## Industries

- Data Centres: ${absoluteUrl("/industries/data-centres")}
- Telecommunications: ${absoluteUrl("/industries/telecommunications")}
- Manufacturing: ${absoluteUrl("/industries/manufacturing")}
- Healthcare: ${absoluteUrl("/industries/healthcare")}
- Utilities: ${absoluteUrl("/industries/utilities")}
- Battery Storage: ${absoluteUrl("/industries/battery-storage")}
- Critical Power: ${absoluteUrl("/industries/critical-power")}
- Solar Energy: ${absoluteUrl("/industries/solar-energy")}
- Industries overview: ${absoluteUrl("/industries")}

## Services

- Engineering & Design: ${absoluteUrl("/services/engineering")}
- Installation: ${absoluteUrl("/services/installation")}
- Maintenance & Support: ${absoluteUrl("/services/maintenance")}
- Energy Consulting: ${absoluteUrl("/services/consulting")}
- Lifecycle Services: ${absoluteUrl("/services/lifecycle")}
- Services overview: ${absoluteUrl("/services")}

## Company

- About: ${absoluteUrl("/about")}
- Partners: ${absoluteUrl("/partners")}
- Careers: ${absoluteUrl("/careers")}
- Insights: ${absoluteUrl("/insights")}
- Sustainability: ${absoluteUrl("/sustainability")}
- Contact: ${absoluteUrl("/contact")}
- Phone contacts: ${absoluteUrl("/contact/phone")}
- Partner with us: ${absoluteUrl("/contact/partners")}

## Legal

- Privacy policy: ${absoluteUrl("/legal/privacy")}
- Cookie policy: ${absoluteUrl("/legal/cookies")}
- Terms of use: ${absoluteUrl("/legal/terms")}
- Supply chain: ${absoluteUrl("/legal/supply-chain")}

## Optional

- Sitemap: ${absoluteUrl("/sitemap.xml")}
`;
}

export function GET() {
  return new NextResponse(block(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
