export type IndustryPartner = {
  slug: string;
  name: string;
  shortName: string;
  logo: string;
  region: string;
  sector: string;
  summary: string;
  about: string;
  relationship: string;
  deals: { title: string; detail: string }[];
  investments: { title: string; detail: string }[];
  focus: string[];
};

export const industryPartners: IndustryPartner[] = [
  {
    slug: "adnoc",
    name: "ADNOC",
    shortName: "ADNOC",
    logo: "/images/trusted/adnoc.png",
    region: "Abu Dhabi, UAE",
    sector: "Oil, gas & energy",
    summary:
      "Supporting ADNOC’s energy operations with resilient critical power for facilities that cannot afford interruption.",
    about:
      "ADNOC is one of the world’s leading energy producers, operating across upstream, midstream, and downstream value chains. Continuous, high-quality power is essential for production sites, control rooms, and digital operations.",
    relationship:
      "Trident partners with energy-sector stakeholders on UPS, backup architectures, and lifecycle services that protect uptime across ADNOC-related industrial and operational environments.",
    deals: [
      {
        title: "Industrial critical power packages",
        detail:
          "Engineered UPS and backup solutions for energy facilities, control systems, and operational hubs.",
      },
      {
        title: "Reliability modernization programs",
        detail:
          "Staged upgrades that improve power continuity while minimizing disruption to live operations.",
      },
    ],
    investments: [
      {
        title: "Energy-sector delivery capability",
        detail:
          "Investment in engineering and commissioning teams experienced with industrial energy environments.",
      },
      {
        title: "Lifecycle readiness",
        detail:
          "Parts, monitoring, and service models aligned with high-availability energy operations.",
      },
    ],
    focus: ["Critical Power", "UPS Systems", "Industrial Uptime"],
  },
  {
    slug: "saudi-aramco",
    name: "Saudi Aramco",
    shortName: "Saudi Aramco",
    logo: "/images/trusted/saudi-aramco.png",
    region: "Kingdom of Saudi Arabia",
    sector: "Oil, gas & energy",
    summary:
      "Aligned with Saudi Aramco’s scale of operations through mission-critical power and storage solutions.",
    about:
      "Saudi Aramco is a global energy leader with vast industrial infrastructure. Reliable electrical systems protect production, refining, and digital operations across complex sites.",
    relationship:
      "Trident supports energy-industry programs with critical power, storage, and lifecycle services designed for always-on industrial environments.",
    deals: [
      {
        title: "Mission-critical facility power",
        detail:
          "High-availability UPS architectures for control rooms, data facilities, and industrial operations.",
      },
      {
        title: "Storage and backup depth",
        detail:
          "Battery energy storage integration that extends resilience for priority loads.",
      },
    ],
    investments: [
      {
        title: "GCC industrial coverage",
        detail:
          "Expanded regional delivery and service capacity for large energy infrastructure programs.",
      },
      {
        title: "Engineering standards alignment",
        detail:
          "Processes and documentation matched to industrial energy project expectations.",
      },
    ],
    focus: ["Critical Power", "Battery Storage", "Industrial Facilities"],
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    shortName: "Abu Dhabi",
    logo: "/images/trusted/abu-dhabi.png",
    region: "United Arab Emirates",
    sector: "Government & economic development",
    summary:
      "Strategic engagement with Abu Dhabi’s infrastructure and energy ecosystem for mission-critical power delivery.",
    about:
      "Abu Dhabi is a global hub for energy investment, industrial growth, and large-scale infrastructure. Trident Energy supports programs that require high availability, engineered UPS, and resilient power architectures across public and private developments.",
    relationship:
      "Trident partners with stakeholders across Abu Dhabi’s infrastructure landscape to deliver critical power systems aligned with long-term energy security and smart-city growth.",
    deals: [
      {
        title: "Critical facility power packages",
        detail:
          "Supply and engineering support for UPS and backup architectures protecting government and commercial facilities.",
      },
      {
        title: "Data centre readiness programs",
        detail:
          "Power architecture consulting and staged equipment packages for hyperscale and enterprise data centre growth.",
      },
    ],
    investments: [
      {
        title: "Regional delivery capability",
        detail:
          "Investment in local engineering coordination, spare parts readiness, and lifecycle service coverage for Abu Dhabi projects.",
      },
      {
        title: "Energy storage integration",
        detail:
          "Joint focus on battery energy storage deployments that stabilize loads and support cleaner generation mix.",
      },
    ],
    focus: ["UPS Systems", "Battery Storage", "Lifecycle Services"],
  },
  {
    slug: "abu-dhabi-city-municipality",
    name: "Abu Dhabi City Municipality",
    shortName: "Abu Dhabi Municipality",
    logo: "/images/trusted/abu-dhabi-city-municipality.png",
    region: "Abu Dhabi, UAE",
    sector: "Municipal infrastructure",
    summary:
      "Supporting municipal facilities with reliable power systems for continuous public services.",
    about:
      "Abu Dhabi City Municipality oversees essential urban services and civic infrastructure. Continuous power availability is critical for operations, public safety systems, and municipal digital platforms.",
    relationship:
      "Trident collaborates on power reliability initiatives for municipal buildings, control rooms, and service facilities requiring dependable UPS and maintenance programs.",
    deals: [
      {
        title: "Municipal facility UPS modernization",
        detail:
          "Replacement and upgrade of aging uninterruptible power systems across priority civic sites.",
      },
      {
        title: "Operations continuity framework",
        detail:
          "Engineering assessments and staged rollout plans that reduce downtime during modernization windows.",
      },
    ],
    investments: [
      {
        title: "Service response network",
        detail:
          "Investment in trained field teams and parts logistics to support municipal uptime SLAs.",
      },
      {
        title: "Monitoring readiness",
        detail:
          "Capability building for remote health checks and predictive maintenance on installed assets.",
      },
    ],
    focus: ["Critical Power", "Maintenance", "Facility Upgrades"],
  },
  {
    slug: "abu-dhabi-distribution",
    name: "Abu Dhabi Distribution Co.",
    shortName: "ADDC",
    logo: "/images/trusted/abu-dhabi-distribution.png",
    region: "Abu Dhabi, UAE",
    sector: "Power & water utilities",
    summary:
      "Utility-grade collaboration on resilient power and storage interfaces for distribution environments.",
    about:
      "Abu Dhabi Distribution Co. (ADDC) delivers electricity and water services across the emirate. Modern grids require resilient power electronics, storage, and high-reliability systems at operational sites.",
    relationship:
      "Trident supports utility and industrial interfaces with engineered power solutions that complement distribution infrastructure and operational continuity.",
    deals: [
      {
        title: "Utility site critical power",
        detail:
          "UPS and control-power packages for substations, control rooms, and operational facilities.",
      },
      {
        title: "Storage-ready architectures",
        detail:
          "Design support for battery systems that improve peak management and backup depth.",
      },
    ],
    investments: [
      {
        title: "Grid-adjacent storage programs",
        detail:
          "Focused investment in BESS engineering capability for utility and industrial partners.",
      },
      {
        title: "Technical enablement",
        detail:
          "Training and documentation programs for operations teams managing new power assets.",
      },
    ],
    focus: ["Battery Energy Storage", "UPS", "Utility Support"],
  },
  {
    slug: "government-of-dubai",
    name: "Government of Dubai",
    shortName: "Government of Dubai",
    logo: "/images/trusted/government-of-dubai.png",
    region: "Dubai, UAE",
    sector: "Government & city infrastructure",
    summary:
      "Aligned with Dubai’s infrastructure excellence agenda through reliable critical power delivery.",
    about:
      "The Government of Dubai drives world-class city infrastructure, digital government, and economic diversification. Mission-critical power underpins transport, municipal services, and smart-city systems.",
    relationship:
      "Trident engages with Dubai government-linked programs to supply engineered power systems that protect uptime for public and strategic facilities.",
    deals: [
      {
        title: "Smart-city facility power",
        detail:
          "Critical power packages for government digital platforms and operational hubs.",
      },
      {
        title: "Infrastructure resilience projects",
        detail:
          "Multi-site UPS and lifecycle service agreements supporting continuous city operations.",
      },
    ],
    investments: [
      {
        title: "Dubai delivery hub",
        detail:
          "Investment in regional project management and commissioning teams based around Dubai programs.",
      },
      {
        title: "Standards alignment",
        detail:
          "Engineering processes mapped to local compliance and government delivery expectations.",
      },
    ],
    focus: ["Critical Power", "Smart Infrastructure", "Lifecycle"],
  },
  {
    slug: "dubai-municipality",
    name: "Dubai Municipality",
    shortName: "Dubai Municipality",
    logo: "/images/trusted/dubai-municipality.png",
    region: "Dubai, UAE",
    sector: "Municipal services",
    summary:
      "Power reliability support for municipal assets that keep city services running without interruption.",
    about:
      "Dubai Municipality manages urban planning, facilities, and essential civic services. Dependable electrical infrastructure is foundational to public service continuity.",
    relationship:
      "Trident works with municipal stakeholders on UPS modernization, backup power, and maintenance programs for priority facilities.",
    deals: [
      {
        title: "Civic building UPS programs",
        detail:
          "Specification, supply, and commissioning of modular UPS systems for municipal buildings.",
      },
      {
        title: "Preventive maintenance contracts",
        detail:
          "Scheduled inspection and service plans that extend asset life and reduce emergency callouts.",
      },
    ],
    investments: [
      {
        title: "Local spare inventory",
        detail:
          "Stocking critical modules and batteries to accelerate response times for municipal sites.",
      },
      {
        title: "Operator training",
        detail:
          "Hands-on enablement for facility teams managing day-to-day power system health.",
      },
    ],
    focus: ["UPS Modernization", "Maintenance", "Public Facilities"],
  },
  {
    slug: "rta",
    name: "Roads & Transport Authority",
    shortName: "RTA",
    logo: "/images/trusted/rta.png",
    region: "Dubai, UAE",
    sector: "Transport & mobility",
    summary:
      "Critical power solutions for transport networks where downtime is not an option.",
    about:
      "RTA operates Dubai’s roads, public transport, and mobility systems. Control centres, stations, and network assets require continuous, high-quality power.",
    relationship:
      "Trident supports transport infrastructure with UPS, telecom power, and lifecycle services designed for always-on mobility operations.",
    deals: [
      {
        title: "Transport control-room power",
        detail:
          "High-availability UPS architectures protecting signalling and operations centres.",
      },
      {
        title: "Station and network sites",
        detail:
          "Compact power solutions for distributed transport assets and communications rooms.",
      },
    ],
    investments: [
      {
        title: "Always-on service model",
        detail:
          "Investment in 24/7 escalation paths and rapid replacement logistics for transport-critical sites.",
      },
      {
        title: "Telecom power capability",
        detail:
          "Expanded portfolio for network rooms and edge sites supporting mobility communications.",
      },
    ],
    focus: ["Telecom Power", "UPS", "Always-on Operations"],
  },
  {
    slug: "eand",
    name: "e& (etisalat and)",
    shortName: "e&",
    logo: "/images/trusted/eand.png",
    region: "UAE & international",
    sector: "Telecommunications",
    summary:
      "Telecom-grade power partnerships for networks that must stay online.",
    about:
      "e& is a global technology and investment group with deep roots in telecommunications. Network uptime depends on efficient, resilient power at core and edge sites.",
    relationship:
      "Trident partners on telecom power architectures - from tower sites to core facilities - helping protect coverage and digital services.",
    deals: [
      {
        title: "Tower and edge power kits",
        detail:
          "Standardized telecom power packages that accelerate rollout and simplify maintenance.",
      },
      {
        title: "Core facility UPS",
        detail:
          "Modular UPS platforms sized for data and network hubs with clear growth paths.",
      },
    ],
    investments: [
      {
        title: "Telecom power R&D alignment",
        detail:
          "Investment in compact, high-efficiency systems tailored to telecom thermal and space constraints.",
      },
      {
        title: "Regional stock & SLA coverage",
        detail:
          "Parts positioning and response commitments matched to network operator expectations.",
      },
    ],
    focus: ["Telecom Power", "Edge Sites", "Network Uptime"],
  },
  {
    slug: "du",
    name: "du",
    shortName: "du",
    logo: "/images/trusted/du.png",
    region: "United Arab Emirates",
    sector: "Telecommunications",
    summary:
      "Supporting du’s network infrastructure with reliable telecom and critical power systems.",
    about:
      "du is a leading UAE telecom and digital services provider. Continuous power at network sites underpins customer connectivity and enterprise services.",
    relationship:
      "Trident collaborates on power solutions for telecom rooms, data facilities, and distributed network assets requiring proven uptime performance.",
    deals: [
      {
        title: "Network room power upgrades",
        detail:
          "Efficient rectifier and UPS upgrades for growing traffic and densification programs.",
      },
      {
        title: "Hybrid backup strategies",
        detail:
          "Integration of battery systems that extend backup depth while controlling energy cost.",
      },
    ],
    investments: [
      {
        title: "UAE telecom delivery capacity",
        detail:
          "Expanded engineering and commissioning capacity dedicated to telecom rollout schedules.",
      },
      {
        title: "Lifecycle analytics",
        detail:
          "Investment in monitoring practices that flag battery and UPS health before outages occur.",
      },
    ],
    focus: ["Telecom Power", "Battery Backup", "Network Facilities"],
  },
  {
    slug: "sharjah-municipality",
    name: "Sharjah Municipality",
    shortName: "Sharjah Municipality",
    logo: "/images/trusted/sharjah-municipality.png",
    region: "Sharjah, UAE",
    sector: "Municipal infrastructure",
    summary:
      "Reliable power partnerships for Sharjah’s municipal facilities and public services.",
    about:
      "Sharjah Municipality delivers essential civic services and urban infrastructure across the emirate. Power continuity protects public operations and community facilities.",
    relationship:
      "Trident supports municipal modernization with UPS systems, maintenance programs, and engineered upgrades for priority buildings.",
    deals: [
      {
        title: "Municipal UPS deployments",
        detail:
          "Supply and commissioning of critical power systems for administrative and service facilities.",
      },
      {
        title: "Multi-year service coverage",
        detail:
          "Maintenance agreements that stabilize budgets and protect installed asset performance.",
      },
    ],
    investments: [
      {
        title: "Northern Emirates coverage",
        detail:
          "Investment in regional service reach to support Sharjah and nearby facilities efficiently.",
      },
      {
        title: "Sustainable upgrades",
        detail:
          "Higher-efficiency platforms that reduce energy waste while improving backup reliability.",
      },
    ],
    focus: ["Municipal Power", "UPS", "Service Contracts"],
  },
];

export function getIndustryPartner(slug: string) {
  return industryPartners.find((p) => p.slug === slug) ?? null;
}

export function getAllPartnerSlugs() {
  return industryPartners.map((p) => p.slug);
}
