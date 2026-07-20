import type { PageDefinition } from "@/data/pages-types";

export const solutionPages = {
  solutions: {
    metaTitle: "Power Solutions for Data Centres & Industry | Trident Energy",
    metaDescription:
      "Integrated power architectures for data centres, industrial plants, telecom networks, renewable campuses, and mission-critical facilities-designed as accountable systems.",
    eyebrow: "Solutions",
    title: "Integrated architectures, not isolated equipment",
    description:
      "Trident solutions assemble UPS, storage, solar, telecom power, and lifecycle services around load reality, risk tolerance, and growth-so capital, commissioning, and day-two operations share one design intent.",
    image: "/images/hero-datacenter.png",
    body: [
      {
        title: "Architecture programmes over equipment lists",
        paragraphs: [
          "Trident solutions exist when availability depends on more than one device class-UPS plus distribution plus generators, or PV plus BESS plus critical buses-and when growth, compliance, and maintenance windows make a single SKU choice insufficient. Programme structure keeps capital, commissioning, and day-two operations under one design intent.",
          "Engagement ideally begins at concept or schematic stage, before room sizes and interconnection assumptions harden. Late rescue is possible; early clarity is cheaper.",
        ],
      },
      {
        title: "Delivery sequenced to live operations",
        paragraphs: [
          "Concept studies freeze topology before packages freeze. Live-site installation uses method statements suited to occupied environments. Lifecycle verification keeps IST-era performance from drifting after the ribbon is cut.",
          "Portfolio owners receive site classes and standards per class-shared governance without forcing identical BOMs onto data halls, towers, and plant substations.",
        ],
      },
      {
        title: "Interface clarity with consultants and EPCs",
        paragraphs: [
          "We act as critical-power specialists inside broader design teams or as accountable architecture lead when owners want a single power programme. Interfaces and commissioning ownership are defined early so responsibility does not dissolve at energization.",
        ],
      },
    ],
    portfolioTitle: "Solution domains",
    portfolioIntro:
      "Each domain has distinct availability physics, compliance pressure, and growth patterns. We start there-then select products and delivery models that fit.",
    portfolio: [
      {
        title: "Data centres",
        description:
          "Resilient electrical architectures for hyperscale and enterprise facilities-UPS, distribution, battery strategy, and IST discipline.",
        image: "/images/industry-datacenter.png",
        href: "/solutions/data-centres",
      },
      {
        title: "Industrial power",
        description:
          "Plant modernization for reliability, power quality, peak economics, and electrification without sacrificing throughput.",
        image: "/images/company-building.png",
        href: "/solutions/industrial-power",
      },
      {
        title: "Telecom networks",
        description:
          "Fleet-standardized power programmes for towers, core sites, and edge densification with hybrid energy options.",
        image: "/images/industry-telecom.png",
        href: "/solutions/telecom-networks",
      },
      {
        title: "Renewable integration",
        description:
          "Solar and storage brought into live facilities with controls that protect uptime and clarify operating modes.",
        image: "/images/industry-solar.png",
        href: "/solutions/renewable-integration",
      },
    ],
    feature: {
      eyebrow: "Highest consequence sites",
      title: "Mission-critical facilities that stay online under pressure",
      description:
        "Healthcare, finance, and public-safety environments need power strategies that are tested, documented, and serviceable for decades-not only commissioned once.",
      image: "/images/contact-support.png",
      ctaLabel: "Explore mission-critical",
      ctaHref: "/solutions/mission-critical",
    },
    applicationsTitle: "How solution programmes are structured",
    applicationsIntro:
      "Delivery is sequenced so decisions that lock capital happen after topology and risk are clear-and so live operations are never an afterthought.",
    applications: [
      {
        title: "Concept & single-line clarity",
        description:
          "Load, redundancy, and constraint studies before equipment packages are frozen-so the architecture fits the site, not the reverse.",
        image: "/images/company-building.png",
        href: "/services/engineering",
      },
      {
        title: "Live-site delivery",
        description:
          "Installation, testing, and cutovers planned with method statements suited to occupied critical environments.",
        image: "/images/contact-handshake.png",
        href: "/services/installation",
      },
      {
        title: "Lifecycle verification",
        description:
          "Maintenance, monitoring, and modernization that keep performance honest after the ribbon is cut.",
        image: "/images/contact-phone.png",
        href: "/services/lifecycle",
      },
    ],
    faqsTitle: "Solutions programme FAQs",
    faqsIntro:
      "What executives and engineering leads ask before engaging a full architecture programme.",
    faqs: [
      {
        question: "When do we need a solution programme versus a product purchase?",
        answer:
          "When availability depends on more than one device class-UPS plus distribution plus generators, or PV plus BESS plus critical buses-or when growth, compliance, and maintenance windows make a one-line SKU choice insufficient. Solutions exist to keep those decisions coherent.",
      },
      {
        question: "Do you work with our existing consultants and EPCs?",
        answer:
          "Yes. We commonly act as product and critical-power specialists inside a broader design team, or as the accountable architecture lead when owners want a single power programme. Interfaces are defined early so responsibility is clear at commissioning.",
      },
      {
        question: "How early should Trident join a capital project?",
        answer:
          "Ideally at concept or schematic stage-before room sizes, redundancy topology, and interconnection assumptions harden. Late engagement can still rescue a design, but it costs more in redesign and schedule risk.",
      },
      {
        question: "Can one programme cover multiple site types?",
        answer:
          "Yes for portfolio owners-with site classes and standards per class. A data hall, a tower, and a plant substation should not share a forced identical BOM; they should share governance, telemetry discipline, and vendor accountability.",
      },
      {
        question: "What does a first engagement typically produce?",
        answer:
          "A structured view of risks and options: preferred topology, product shortlist, delivery constraints, and recommended next engineering steps. Enough clarity to brief boards and design teams without pretending detailed design is finished.",
      },
    ],
    expertTitle: "Talk to our solutions architects",
    expertDescription:
      "Tell us about the site, the risk you cannot accept, and the growth you expect. We will outline an architecture and a delivery path that operations can run.",
    discoverTitle: "Explore the wider platform",
    discover: [
      {
        title: "Products",
        image: "/images/industry-ups.png",
        href: "/products",
        linkLabel: "Browse platforms",
      },
      {
        title: "Industries",
        image: "/images/industry-datacenter.png",
        href: "/industries",
        linkLabel: "Sector expertise",
      },
      {
        title: "Services",
        image: "/images/contact-handshake.png",
        href: "/services",
        linkLabel: "Delivery & lifecycle",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "solutions/data-centres": {
    metaTitle: "Data Centre Power Architecture Solutions | Trident Energy",
    metaDescription:
      "Design hyperscale and enterprise data centre electrical architectures-modular UPS, critical distribution, battery strategy, and IST support aligned to availability targets.",
    eyebrow: "Solutions · Data centres",
    title: "Data centre power built for density and growth",
    description:
      "Trident designs and delivers electrical architectures for hyperscale and enterprise facilities-UPS, distribution, battery strategy, and commissioning discipline matched to Tier objectives and phased campus releases.",
    image: "/images/industry-datacenter.png",
    body: [
      {
        title: "Campus electrical patterns for phased release",
        paragraphs: [
          "Hyperscale and enterprise solutions lock topology, room strategy, and growth modules early so later halls inherit a proven electrical pattern. Modular UPS, reserved pathways, and spare policy prevent early phases from consuming shared infrastructure without a documented growth envelope.",
          "Battery and autonomy strategy balances ride-through to generator acceptance against white-space, thermal design, and fire case-chemistry follows those constraints, not density fashion alone.",
        ],
      },
      {
        title: "IST support and live densification",
        paragraphs: [
          "Commissioning scripts and hold points prove UPS, batteries, distribution, and transfers under load steps and failure injections-not only nameplate energization. Trident supports issue closure on the power chain so IST evidence survives customer scrutiny.",
          "Brownfield densification and mid-life refresh use cutover plans that protect existing tenants and SLAs while raising power density-method is as critical as megawatts added.",
        ],
      },
      {
        title: "Renewables with critical-bus boundaries",
        paragraphs: [
          "Campus PV/BESS can participate in energy strategy when interconnection and operating modes never undermine UPS-protected buses or IST assumptions. Many programmes treat renewables as campus energy assets with explicit boundaries to IT power.",
        ],
      },
    ],
    portfolioTitle: "What we deliver for digital infrastructure",
    portfolioIntro:
      "A coherent programme from design intent through IST-so capacity, maintainability, and proof of performance stay aligned as halls come online.",
    portfolio: [
      {
        title: "Electrical architecture",
        description:
          "Single-line development, redundancy studies, and distribution layouts aligned to availability targets, concurrent maintainability, and campus phasing.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "UPS & critical distribution",
        description:
          "Modular and enterprise UPS coordinated with critical boards, bypass paths, and selective protection so IT loads stay online during faults and service.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Battery & autonomy strategy",
        description:
          "Runtime, chemistry, and monitoring choices matched to ride-through targets, white-space limits, thermal design, and lifecycle cost.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Commissioning & IST support",
        description:
          "Integrated systems testing scripts, sequencing, and punchlist discipline that prove the architecture before customer workloads arrive.",
        image: "/images/hero-datacenter.png",
      },
    ],
    feature: {
      eyebrow: "Platform depth",
      title: "UPS platforms engineered for hall releases",
      description:
        "Pair data centre architectures with Trident modular UPS, battery strategies, and lifecycle services so growth does not reopen the availability argument every phase.",
      image: "/images/industry-ups.png",
      ctaLabel: "Explore UPS systems",
      ctaHref: "/products/ups-systems",
    },
    applicationsTitle: "Data centre engagement patterns",
    applicationsIntro:
      "Different campus moments need different emphasis-greenfield, brownfield densification, or mid-life modernization.",
    applications: [
      {
        title: "Greenfield campuses",
        description:
          "Lock topology, room strategy, and growth modules early so later halls inherit a proven electrical pattern.",
        image: "/images/industry-datacenter.png",
        href: "/industries/data-centres",
      },
      {
        title: "Live hall densification",
        description:
          "Raise power density and refresh UPS/battery plant with cutover plans that protect existing tenants and SLAs.",
        image: "/images/contact-handshake.png",
        href: "/services/installation",
      },
      {
        title: "Availability assurance",
        description:
          "Maintenance, battery health programmes, and event reviews that keep IST-era performance from drifting over years.",
        image: "/images/contact-phone.png",
        href: "/services/lifecycle",
      },
    ],
    faqsTitle: "Data centre power FAQs",
    faqsIntro:
      "Questions owners, hyperscalers, and colocation operators ask when electrical decisions set decade-long risk.",
    faqs: [
      {
        question: "How do you align UPS topology with Tier or availability goals?",
        answer:
          "By mapping concurrent maintainability and fault tolerance to concrete path independence-UPS frames, distribution, and bypass-not marketing labels. We translate the target into single-line choices, then validate with IST scenarios that exercise those paths.",
      },
      {
        question: "What battery strategy fits high-density halls?",
        answer:
          "Often lithium for footprint and telemetry, sometimes VRLA where rooms and capital models favour it. The deciding factors are autonomy to generator acceptance, thermal design, fire strategy, and replacement logistics-not density alone.",
      },
      {
        question: "How do you handle phased campus growth?",
        answer:
          "With modular capacity plans, spare and pathway reservations, and standards that let later halls copy a proven pattern. Phasing fails when early halls consume shared infrastructure without a documented growth envelope.",
      },
      {
        question: "What role does Trident play in IST?",
        answer:
          "We support scripts, hold points, and issue resolution for the power chain-UPS, batteries, distribution, and transfers-so tests prove behaviour under load steps and failure injections, not only nameplate energization.",
      },
      {
        question: "Can renewables be part of a data centre campus power plan?",
        answer:
          "Yes when interconnection, protection, and operating modes are designed so PV/BESS never undermine UPS-protected buses or IST assumptions. Many campuses treat renewables as campus energy assets with clear boundaries to critical IT power.",
      },
    ],
    expertTitle: "Talk to our data centre specialists",
    expertDescription:
      "Share campus phase plans, density targets, and availability objectives. We will return a practical architecture outline and the decisions that must be locked next.",
    discoverTitle: "Related data centre paths",
    discover: [
      {
        title: "Critical power products",
        image: "/images/industry-ups.png",
        href: "/products/critical-power",
        linkLabel: "View platforms",
      },
      {
        title: "Data centre industry",
        image: "/images/industry-datacenter.png",
        href: "/industries/data-centres",
        linkLabel: "Sector overview",
      },
      {
        title: "Engineering services",
        image: "/images/company-building.png",
        href: "/services/engineering",
        linkLabel: "Design support",
      },
    ],
    ctaLabel: "Contact data centre team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "solutions/industrial-power": {
    metaTitle: "Industrial Power Modernization Solutions | Trident Energy",
    metaDescription:
      "Modernize plant electrical systems to cut downtime risk, improve power quality, manage peaks with storage, and integrate solar-without interrupting production.",
    eyebrow: "Solutions · Industrial",
    title: "Plant power that protects throughput",
    description:
      "Trident industrial power programmes reduce downtime risk, improve power quality, and prepare campuses for electrification and renewables-engineered around production schedules, not theoretical load lists alone.",
    image: "/images/company-building.png",
    body: [
      {
        title: "Prioritizing upgrades by production consequence",
        paragraphs: [
          "Industrial solutions rank interventions by OEE impact: where sags scrap product, where peaks inflate tariffs, and where ageing UPS or switchgear creates outage exposure. Not every old asset is equally urgent; ranking is made explicit for capital governance.",
          "Plant assessments combine power-quality event history, interval utility data, and line-level consequence mapping so recommendations survive both engineering and finance review.",
        ],
      },
      {
        title: "Cutover windows and dual-duty storage",
        paragraphs: [
          "UPS and distribution upgrades are planned against production calendars with temporary feeds and staged transfers. We design for the shutdown you actually have-not an idealized outage that operations will never grant.",
          "Peak-shaving BESS coexists with process backup only when SOC floors and priority modes prevent economic cycling from emptying resilience reserves before a disturbance.",
        ],
      },
      {
        title: "Electrification-ready distribution",
        paragraphs: [
          "New process heat, vehicle fleets, and denser automation raise demand and harmonic content. Transformer and feeder headroom, power quality, and whether storage or generation should accompany load adds are assessed before electrification projects strand the electrical plan.",
        ],
      },
    ],
    portfolioTitle: "Industrial power programme scope",
    portfolioIntro:
      "Interventions are prioritized by production impact: where sags scrap product, where peaks inflate tariffs, and where ageing UPS or switchgear creates outage exposure.",
    portfolio: [
      {
        title: "Plant power assessments",
        description:
          "Power quality, reliability, and capacity reviews that identify upgrades with the highest effect on OEE and scrap reduction.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "UPS & process protection",
        description:
          "Modernize or add UPS for lines where even brief disturbances halt automation, spoil batches, or force lengthy restarts.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Peak & tariff management",
        description:
          "Behind-the-meter storage and controls that cut demand charges while preserving reserves for process-critical continuity.",
        image: "/images/industry-bess.png",
      },
      {
        title: "On-site solar integration",
        description:
          "Rooftop and yard PV designed around structural limits, switchgear capacity, and shift patterns already running the plant.",
        image: "/images/industry-solar.png",
      },
    ],
    feature: {
      eyebrow: "Manufacturing fluency",
      title: "Designed for the realities of live production",
      description:
        "Cutover windows, seasonal peaks, and multi-building campuses shape every recommendation. We pair industrial solutions with manufacturing-sector practice and lifecycle coverage that fits maintenance shutdowns.",
      image: "/images/company-building.png",
      ctaLabel: "Explore manufacturing",
      ctaHref: "/industries/manufacturing",
    },
    applicationsTitle: "Where industrial programmes pay back",
    applicationsIntro:
      "Different plants start in different places-quality complaints, utility bills, or ageing critical rooms. The programme adapts.",
    applications: [
      {
        title: "Continuous process lines",
        description:
          "Sag immunity and controlled stop strategies that prevent hours of lost production from milliseconds of disturbance.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
      {
        title: "Multi-building campuses",
        description:
          "Coordinated substations, UPS rooms, and storage so growth and electrification do not create hidden bottlenecks.",
        image: "/images/hero-datacenter.png",
        href: "/services/engineering",
      },
      {
        title: "Energy cost & carbon programmes",
        description:
          "Tariff-driven BESS and PV that finance teams can model and facilities teams can operate after commissioning.",
        image: "/images/industry-solar.png",
        href: "/solutions/renewable-integration",
      },
    ],
    faqsTitle: "Industrial power FAQs",
    faqsIntro:
      "What plant engineers and energy managers ask before committing to modernization.",
    faqs: [
      {
        question: "How do you prioritize upgrades when everything looks ageing?",
        answer:
          "By mapping failure modes to production consequence and recovery time-then stacking tariff and quality benefits where they reinforce the same investment. Not every old asset is equally urgent; we make the ranking explicit.",
      },
      {
        question: "Can we install UPS without a long shutdown?",
        answer:
          "Often yes with temporary feeds, parallel paths, or staged cutovers planned against production calendars. The method statement is as important as the equipment. We design for the shutdown you actually have, not an idealized outage.",
      },
      {
        question: "Will peak-shaving storage risk process backup?",
        answer:
          "Only if economic cycling is allowed to deplete the resilience reserve. Dual-duty designs need SOC floors, priority modes, and operator clarity so tariff optimization never empties the battery before an outage.",
      },
      {
        question: "How does electrification change the electrical plan?",
        answer:
          "New process heat, vehicle fleets, or denser automation raise demand and harmonic content. We assess transformer and feeder headroom, power quality, and whether storage or generation should accompany the load adds.",
      },
      {
        question: "What data accelerates an industrial assessment?",
        answer:
          "Interval utility data, recent power-quality event captures if available, single-lines, UPS/generator inventory, and a shortlist of lines that hurt most when power is imperfect. Even partial data is enough to start a ranked opportunity map.",
      },
    ],
    expertTitle: "Talk to our industrial power specialists",
    expertDescription:
      "Share the lines you cannot afford to stop, your tariff pressure, and any electrification roadmap. We will outline upgrades sequenced to production reality.",
    discoverTitle: "Industrial next steps",
    discover: [
      {
        title: "Battery energy storage",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
        linkLabel: "Peak & backup",
      },
      {
        title: "UPS systems",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
        linkLabel: "Process protection",
      },
      {
        title: "Consulting services",
        image: "/images/contact-support.png",
        href: "/services/consulting",
        linkLabel: "Energy strategy",
      },
    ],
    ctaLabel: "Contact industrial team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "solutions/telecom-networks": {
    metaTitle: "Telecom Network Power Programmes | Trident Energy",
    metaDescription:
      "Standardize remotely managed power for towers, core sites, and edge facilities-with hybrid solar-battery options and maintenance models built for national fleets.",
    eyebrow: "Solutions · Telecom",
    title: "Network power programmes that scale with the fleet",
    description:
      "Trident delivers standardized, remotely managed power for towers, central offices, and edge sites-so connectivity stays up while operations teams escape one-off cabinet chaos.",
    image: "/images/industry-telecom.png",
    body: [
      {
        title: "Standards-led fleet programmes",
        paragraphs: [
          "Telecom network solutions define enough site classes to cover real load and access differences-typically outdoor tower, sheltered edge, and higher-capacity core-without recreating SKU sprawl. Standards collapse training burden, spare inventory, and alarm playbooks across regions.",
          "KPIs that prove programme value include site availability, mean time to power restoration, generator run hours, battery replacement rate, and truck rolls per thousand sites-not cabinet aesthetics.",
        ],
      },
      {
        title: "Hybrid densification and battery refresh waves",
        paragraphs: [
          "5G and edge densification right-size power for radio and compute without oversized rooms or silent autonomy erosion. Hybrid diesel-reduction campaigns integrate PV and battery with NOC-visible SOC and generator-hour tracking.",
          "Battery refresh across thousands of sites uses health-based prioritization and regional logistics waves so every location does not become a custom engineering visit.",
        ],
      },
      {
        title: "Multi-vendor estate rationalization",
        paragraphs: [
          "Assessment and selective replacement secure the worst sites first, then converge BOMs as refresh cycles land. Full standardization is phased; operational debt is retired deliberately rather than denied.",
        ],
      },
    ],
    portfolioTitle: "Fleet-scale telecom power delivery",
    portfolioIntro:
      "From site standards to hybrid energy and field maintenance, the programme is built for thousands of locations with consistent alarms, spares, and escalation.",
    portfolio: [
      {
        title: "Site class standards",
        description:
          "Repeatable designs, BOMs, and spare strategies for tower, core, and edge classes that simplify multi-region operations.",
        image: "/images/industry-telecom.png",
      },
      {
        title: "Tower & outdoor packages",
        description:
          "Climate-ready rectifier and battery kits engineered for rapid install, remote visibility, and harsh site conditions.",
        image: "/images/company-building.png",
      },
      {
        title: "Hybrid energy at the edge",
        description:
          "Grid, battery, and solar combinations that cut diesel runtime on weak-grid and remote sites without eroding autonomy.",
        image: "/images/industry-solar.png",
      },
      {
        title: "Network maintenance model",
        description:
          "Preventive programmes, battery health cycles, and escalation paths sized for national and regional footprints.",
        image: "/images/contact-phone.png",
      },
    ],
    feature: {
      eyebrow: "Product foundation",
      title: "Built on telecom DC power platforms",
      description:
        "Solution programmes sit on Trident telecom power products-rectifiers, batteries, and hybrid kits-so standards and hardware stay one accountable stack.",
      image: "/images/industry-telecom.png",
      ctaLabel: "Explore telecom power",
      ctaHref: "/products/telecom-power",
    },
    applicationsTitle: "Programme priorities by network moment",
    applicationsIntro:
      "Rollout, densification, and mid-life battery refresh each need a different mix of standards, logistics, and field skill.",
    applications: [
      {
        title: "National rollout waves",
        description:
          "Compress time-to-site with kit logistics, installer playbooks, and acceptance criteria that do not reinvent every region.",
        image: "/images/industry-telecom.png",
        href: "/products/telecom-power",
      },
      {
        title: "5G & edge densification",
        description:
          "Right-size power for denser radio and compute without oversized rooms or silent autonomy erosion.",
        image: "/images/industry-datacenter.png",
        href: "/industries/telecommunications",
      },
      {
        title: "Diesel reduction campaigns",
        description:
          "Hybrid PV and battery programmes with remote generator-hour tracking that finance and NOC teams can both trust.",
        image: "/images/industry-bess.png",
        href: "/products/solar-energy",
      },
    ],
    faqsTitle: "Telecom network power FAQs",
    faqsIntro:
      "What CTOs, network ops, and tower companies ask when power becomes a fleet problem.",
    faqs: [
      {
        question: "How many site classes should a fleet standard include?",
        answer:
          "Enough to cover real load and access differences-typically tower outdoor, sheltered edge, and higher-capacity core-without creating a unique design per site. Too few classes force bad fits; too many recreate SKU sprawl.",
      },
      {
        question: "What KPIs prove a telecom power programme is working?",
        answer:
          "Site availability, mean time to power restoration, generator run hours, battery replacement rate, and truck-roll rate per thousand sites. Power programmes earn budget when those metrics move, not when cabinets look new.",
      },
      {
        question: "How do you manage battery refresh across thousands of sites?",
        answer:
          "With health-based prioritization, regional logistics waves, and chemistry standards that keep BMS and charger compatibility coherent. Refresh fails when every site becomes a custom engineering visit.",
      },
      {
        question: "Can hybrid energy be NOC-visible like radio alarms?",
        answer:
          "Yes when telemetry is integrated into existing monitoring and escalation-SOC, rectifier faults, generator starts, and environmental alarms with clear severity. Hybrid without NOC visibility becomes diesel with solar decoration.",
      },
      {
        question: "Do you support multi-vendor estates?",
        answer:
          "Often yes for assessment, standards rationalization, and selective replacement. Full fleet standardization may be phased: secure the worst sites first, then converge BOMs as refresh cycles land.",
      },
    ],
    expertTitle: "Talk to our telecom network specialists",
    expertDescription:
      "Share fleet size, site mix, and diesel or battery pain points. We will propose a standards-led programme and rollout sequence that ops can execute.",
    discoverTitle: "Telecom programme links",
    discover: [
      {
        title: "Telecom power products",
        image: "/images/industry-telecom.png",
        href: "/products/telecom-power",
        linkLabel: "View platforms",
      },
      {
        title: "Maintenance services",
        image: "/images/contact-phone.png",
        href: "/services/maintenance",
        linkLabel: "Field support",
      },
      {
        title: "Telecommunications industry",
        image: "/images/hero-datacenter.png",
        href: "/industries/telecommunications",
        linkLabel: "Sector context",
      },
    ],
    ctaLabel: "Contact telecom team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "solutions/renewable-integration": {
    metaTitle: "Renewable Integration for Critical Sites | Trident Energy",
    metaDescription:
      "Integrate solar and battery storage into live industrial and critical facilities with interconnection, EMS modes, and protection that protect uptime and bankability.",
    eyebrow: "Solutions · Renewables",
    title: "Renewables integrated without compromising uptime",
    description:
      "Trident brings solar and storage into existing facilities with interconnection, protection, and operating models that protect critical loads-so sustainability goals strengthen the electrical plan instead of fighting it.",
    image: "/images/industry-solar.png",
    body: [
      {
        title: "Hybrid architecture without new single points of failure",
        paragraphs: [
          "Renewable integration coordinates PV, BESS, UPS, and generators so sustainability assets add value without ambiguous behaviour on protected buses. The “easy” electrical tap is often the wrong operational tap; interconnection point selection is a risk decision.",
          "Utility requirements, metering, and protection schemes are clarified before equipment orders freeze schedule and capital-late interconnection surprises are a primary bankability killer.",
        ],
      },
      {
        title: "EMS modes operators will actually run",
        paragraphs: [
          "Control interfaces limit modes to what facilities will use, with plain-language triggers and scenario training. An EMS with twelve unused modes becomes a manual-override culture that defeats the investment case.",
          "Dual tariff-and-resilience duty requires SOC reserves and reporting that show both economic cycling and resilience readiness-without those rules, one objective quietly consumes the other.",
        ],
      },
      {
        title: "Performance verification one year on",
        paragraphs: [
          "Success means yield within modelled bands, alarm discipline that drives timely action, documented mode tests, and tariff or diesel metrics that match the original business case-not merely a working SCADA screen at handover.",
        ],
      },
    ],
    portfolioTitle: "Renewable integration workstreams",
    portfolioIntro:
      "Each workstream closes a common failure point: hybrid design ambiguity, late interconnection surprises, unusable EMS modes, or unverified performance after go-live.",
    portfolio: [
      {
        title: "Hybrid architecture design",
        description:
          "Coordinate PV, BESS, UPS, and generators so renewables add value without new single points of failure on protected buses.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "Interconnection & protection",
        description:
          "Utility requirements, metering, and protection schemes clarified before equipment orders freeze schedule and capital.",
        image: "/images/industry-ups.png",
      },
      {
        title: "EMS & operating modes",
        description:
          "Control interfaces and mode definitions that facilities and energy teams can run during normal, islanded, and contingency states.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Performance verification",
        description:
          "Commissioning and monitoring that prove yield, availability, and contribution to tariff and sustainability targets.",
        image: "/images/industry-solar.png",
      },
    ],
    feature: {
      eyebrow: "Generation platforms",
      title: "Anchored in industrial solar and storage products",
      description:
        "Integration programmes use Trident solar and BESS platforms with lifecycle services-so hardware, controls, and O&M stay aligned after financial close.",
      image: "/images/industry-solar.png",
      ctaLabel: "Explore solar energy",
      ctaHref: "/products/solar-energy",
    },
    applicationsTitle: "Integration scenarios we see most",
    applicationsIntro:
      "The right sequence differs for a manufacturing roof, a data campus, and a weak-grid industrial site-but the discipline is the same.",
    applications: [
      {
        title: "Behind-the-meter industrial PV",
        description:
          "Offset daytime loads with structural and switchgear constraints respected, and export or curtailment rules made explicit.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
      {
        title: "Critical campus hybrids",
        description:
          "Add PV/BESS beside UPS architectures with mode boundaries that IST and operations teams can defend.",
        image: "/images/industry-datacenter.png",
        href: "/solutions/data-centres",
      },
      {
        title: "Weak-grid resilience stacks",
        description:
          "Firm local generation with storage so diesel becomes backup, not the daily operating plan.",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
      },
    ],
    faqsTitle: "Renewable integration FAQs",
    faqsIntro:
      "What energy and facilities leaders ask when PV and storage meet critical power.",
    faqs: [
      {
        question: "Where should renewables interconnect on a critical site?",
        answer:
          "Typically on a non-critical or campus bus with protection and mode control that prevent unwanted backfeed or transfer interference on UPS-protected paths. The “easy” electrical tap is often the wrong operational tap.",
      },
      {
        question: "How do you avoid EMS modes that operators ignore?",
        answer:
          "By limiting modes to what operators will actually use, documenting triggers in plain language, and training against real scenarios. An EMS with twelve modes and no playbook becomes a manual override culture.",
      },
      {
        question: "What kills bankability after a strong yield study?",
        answer:
          "Unresolved interconnection, protection that forces chronic curtailment, weak O&M, or hybrid behaviour that facilities will not trust. We keep engineering and operating constraints inside the investment case early.",
      },
      {
        question: "Can storage serve tariffs and resilience at once?",
        answer:
          "Yes with explicit SOC reserves, priority rules, and reporting that shows both economic cycling and resilience readiness. Without those rules, one objective quietly consumes the other.",
      },
      {
        question: "What does success look like one year after commissioning?",
        answer:
          "Yield within modelled bands, alarm discipline that drives timely action, documented mode tests, and tariff or diesel metrics that match the original business case-not only a working SCADA screen.",
      },
    ],
    expertTitle: "Talk to our renewable integration specialists",
    expertDescription:
      "Share site single-lines, interval demand, and sustainability or tariff goals. We will outline a hybrid architecture and the interconnection steps that unlock it.",
    discoverTitle: "Renewable stack",
    discover: [
      {
        title: "Solar energy products",
        image: "/images/industry-solar.png",
        href: "/products/solar-energy",
        linkLabel: "PV platforms",
      },
      {
        title: "Battery storage",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
        linkLabel: "BESS platforms",
      },
      {
        title: "Sustainability",
        image: "/images/contact-handshake.png",
        href: "/sustainability",
        linkLabel: "Our commitments",
      },
    ],
    ctaLabel: "Contact renewables team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "solutions/mission-critical": {
    metaTitle: "Mission-Critical Power Resilience Solutions | Trident Energy",
    metaDescription:
      "Engineer power resilience for healthcare, finance, public safety, and other facilities where failure is unacceptable-risk-led design, fast recovery, and always-on service.",
    eyebrow: "Solutions · Mission-critical",
    title: "Power resilience where failure is not an option",
    description:
      "Trident mission-critical programmes protect healthcare, finance, public safety, and other high-consequence facilities with risk-led design, proven transfer behaviour, compliance-ready documentation, and service that stays vigilant between events.",
    image: "/images/hero-datacenter.png",
    body: [
      {
        title: "Consequence-led load classification",
        paragraphs: [
          "Mission-critical solutions map what must never drop-life-safety, clinical, trading, or command loads-through structured workshops with the owners of consequence. Not every receptacle on a “critical” panel deserves identical investment; clarity protects capital and outcomes.",
          "Architecture places redundancy around those loads with transfer schemes rehearsed under conditions that match real disturbances, not only generator crank tests.",
        ],
      },
      {
        title: "Compliance documentation and always-on verification",
        paragraphs: [
          "Current single-lines, test records, and procedures that match installed reality support accreditation and audit. Orphan drawings and undocumented field changes are treated as root-cause risks before incidents arrive.",
          "Lifecycle cover mixes preventive inspections, battery programmes, controls reviews, and scheduled transfer drills at a cadence matching consequence-annual checkbox visits are rarely enough.",
        ],
      },
      {
        title: "Modernization without extended downtime",
        paragraphs: [
          "Temporary power paths, parallel installation, and cutovers timed to clinical or trading calendars keep outage exposure engineered as carefully as the final topology. Mission-critical refresh fails when schedule optimism replaces method.",
        ],
      },
    ],
    portfolioTitle: "Mission-critical programme pillars",
    portfolioIntro:
      "Consequence drives design. We map what must never drop, how fast sources must recover, and how the organization proves readiness year after year.",
    portfolio: [
      {
        title: "Risk-led architecture",
        description:
          "Map failure modes and place redundancy around life-safety, clinical, trading, or command loads-not average facility demand.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "Fast, tested recovery",
        description:
          "Transfer schemes and procedures that restore preferred power in seconds, rehearsed under conditions that match real disturbances.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Compliance & documentation",
        description:
          "Testing records, single-lines, and operating procedures aligned to sector programmes and facility accreditation expectations.",
        image: "/images/contact-support.png",
      },
      {
        title: "Always-on lifecycle cover",
        description:
          "Inspection, battery health, and event drills that keep systems verified between major incidents-not only at commissioning.",
        image: "/images/contact-handshake.png",
      },
    ],
    feature: {
      eyebrow: "Critical power core",
      title: "Grounded in critical power platforms and controls",
      description:
        "Mission-critical solutions sit on Trident UPS, distribution, and monitoring products-with engineering and lifecycle services that treat availability as an operating discipline.",
      image: "/images/industry-datacenter.png",
      ctaLabel: "Explore critical power",
      ctaHref: "/products/critical-power",
    },
    applicationsTitle: "Environments that define the programme",
    applicationsIntro:
      "The physics of transfer is shared; the loads that decide life, money, or public safety are not. Design starts with those loads.",
    applications: [
      {
        title: "Healthcare & clinical continuity",
        description:
          "Life-safety and clinical priorities with transfer behaviour and documentation that support continuous care environments.",
        image: "/images/contact-support.png",
        href: "/industries/healthcare",
      },
      {
        title: "Finance & trading floors",
        description:
          "Clean power and rapid recovery for environments where seconds of disruption carry outsized market and reputational cost.",
        image: "/images/company-building.png",
        href: "/products/ups-systems",
      },
      {
        title: "Public safety & command centres",
        description:
          "Resilience architectures for facilities that must coordinate response when the wider grid is under stress.",
        image: "/images/hero-datacenter.png",
        href: "/services/lifecycle",
      },
    ],
    faqsTitle: "Mission-critical FAQs",
    faqsIntro:
      "Questions facility and clinical engineering leaders ask when power risk is existential.",
    faqs: [
      {
        question: "How do you decide which loads are truly mission-critical?",
        answer:
          "Through structured workshops with clinical, trading, or operations owners-mapping consequence of loss, restart time, and regulatory classification. Not every receptacle on a “critical” panel deserves the same investment; clarity here protects capital and outcomes.",
      },
      {
        question: "Why are transfer tests more important than generator start tests alone?",
        answer:
          "Because availability fails in the sequence-sensing, transfer, UPS behaviour, sequential loading-not only in whether an engine cranks. We test the chain the facility will actually experience during a utility event.",
      },
      {
        question: "How does documentation support accreditation or audit?",
        answer:
          "By maintaining current single-lines, test records, and procedures that match installed reality. Orphan drawings and undocumented field changes are common root causes when audits or incidents arrive.",
      },
      {
        question: "What service cadence fits mission-critical sites?",
        answer:
          "A risk-based mix of preventive inspections, battery programmes, firmware/controls reviews, and scheduled transfer drills-more frequent where consequence is highest. Annual “check the box” visits are rarely enough.",
      },
      {
        question: "Can we modernize without accepting extended downtime?",
        answer:
          "Often yes with temporary power paths, parallel installation, and cutovers timed to clinical or trading calendars. Mission-critical modernization succeeds when outage exposure is engineered as carefully as the final topology.",
      },
    ],
    expertTitle: "Talk to our mission-critical specialists",
    expertDescription:
      "Share the loads that must never drop and the standards you must meet. We will outline a resilience architecture and a verification plan operations can own.",
    discoverTitle: "Mission-critical resources",
    discover: [
      {
        title: "Critical power products",
        image: "/images/industry-ups.png",
        href: "/products/critical-power",
        linkLabel: "Platforms",
      },
      {
        title: "Healthcare industry",
        image: "/images/contact-support.png",
        href: "/industries/healthcare",
        linkLabel: "Clinical power",
      },
      {
        title: "Lifecycle services",
        image: "/images/contact-handshake.png",
        href: "/services/lifecycle",
        linkLabel: "Stay ready",
      },
    ],
    ctaLabel: "Contact mission-critical team",
    ctaHref: "/contact",
  } satisfies PageDefinition,
} as const;
