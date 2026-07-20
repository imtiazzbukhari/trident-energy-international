import type { PageDefinition } from "@/data/pages-types";

export const industryPages = {
  industries: {
    metaTitle: "Industries We Serve | Trident Energy International",
    metaDescription:
      "Critical power programmes for data centres, telecom networks, manufacturing, healthcare, utilities, battery storage, and renewable energy operators worldwide.",
    eyebrow: "Industries",
    title: "Power for the sectors that cannot pause",
    description:
      "Trident Energy International designs, delivers, and sustains electrical infrastructure for operators whose uptime, safety, and throughput define the business-across digital, industrial, clinical, and energy markets.",
    image: "/images/hero-datacenter.png",
    body: [
      {
        title: "How we engage industry programmes",
        paragraphs: [
          "Trident opens every sector engagement by mapping load criticality, disturbance history, and growth envelopes before product shortlists form. That sequence keeps capital decisions anchored to operating consequence-whether the metric is hall availability, clinical continuity, network uptime, or scrap reduction on a process line.",
          "Cross-industry programmes still share one engineering discipline: single-line clarity, protection coordination, and commissioning proof. What changes is the hierarchy of loads and the compliance regime that must survive audit years after energization.",
        ],
      },
      {
        title: "Standards and delivery across sectors",
        paragraphs: [
          "We align designs to the codes and owner standards that govern each sector-utility interconnection rules, clinical electrical classifications, telecom fleet BOMs, and data-centre concurrent-maintainability targets-then document settings and test criteria so operations can defend the architecture under review.",
          "Delivery models flex between greenfield campuses and brownfield cutovers, but accountability does not: engineering intent, installation method, and lifecycle verification remain one chain rather than three vendor handoffs.",
        ],
      },
      {
        title: "Capability depth that compounds",
        paragraphs: [
          "Operators engage Trident when UPS, storage, telecom DC, and hybrid solar must coexist without ambiguous behaviour during transfers. Our industry pages translate that system view into sector language so facility, network, and plant leaders can brief boards with technical precision.",
        ],
      },
    ],
    portfolioTitle: "Sectors where Trident operates",
    portfolioIntro:
      "Each industry brings distinct load profiles, compliance regimes, and expansion patterns. Our programmes are built around those realities-not generic product catalogues.",
    portfolio: [
      {
        title: "Data centres",
        description:
          "Hyperscale, colocation, and enterprise campuses requiring layered redundancy, high-density UPS, and electrical growth paths that keep halls online during expansion.",
        image: "/images/industry-datacenter.png",
        href: "/industries/data-centres",
      },
      {
        title: "Telecommunications",
        description:
          "Tower fleets, 5G densification, and core sites powered by efficient rectifiers, battery backup, and remote monitoring at national scale.",
        image: "/images/industry-telecom.png",
        href: "/industries/telecommunications",
      },
      {
        title: "Manufacturing",
        description:
          "Factories and heavy-industry plants protected against sags, outages, and power-quality events that scrap product and idle entire shifts.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
      {
        title: "Healthcare",
        description:
          "Hospital electrical infrastructure for critical care, OT, ICU, imaging, and labs-engineered for clinical continuity and documented compliance.",
        image: "/images/contact-support.png",
        href: "/industries/healthcare",
      },
    ],
    feature: {
      eyebrow: "Cross-sector capability",
      title: "From grid edge to protected load-one accountable power partner",
      description:
        "Whether you harden substations, firm renewables with storage, or modernise UPS rooms in live facilities, Trident coordinates products, engineering, and lifecycle service as a single programme.",
      image: "/images/industry-bess.png",
      ctaLabel: "Explore utilities",
      ctaHref: "/industries/utilities",
    },
    applicationsTitle: "Capability themes across industries",
    applicationsIntro:
      "Operators engage Trident when electrical risk, energy cost, or growth plans demand more than a single equipment purchase.",
    applications: [
      {
        title: "Critical power architectures",
        description:
          "UPS, distribution, and redundancy strategies for facilities that treat interruption as a business or clinical failure.",
        image: "/images/industry-ups.png",
        href: "/industries/critical-power",
      },
      {
        title: "Battery energy storage",
        description:
          "Behind-the-meter and utility-connected storage for peak management, backup extension, and renewable firming.",
        image: "/images/industry-bess.png",
        href: "/industries/battery-storage",
      },
      {
        title: "Solar & hybrid energy",
        description:
          "Industrial solar platforms integrated with critical power-not bolted on as an afterthought to an unreliable grid.",
        image: "/images/industry-solar.png",
        href: "/industries/solar-energy",
      },
    ],
    faqsTitle: "Industry programmes - frequently asked questions",
    faqsIntro:
      "Answers for owners, EPCs, and facility leaders evaluating Trident as a sector partner.",
    faqs: [
      {
        question: "Which industries does Trident Energy International focus on?",
        answer:
          "We concentrate on data centres, telecommunications, manufacturing, healthcare, utilities, battery storage deployments, critical power facilities, and solar-integrated industrial sites. Engagements outside these sectors are evaluated when the electrical and uptime requirements align with our engineering model.",
      },
      {
        question: "Do you supply equipment only, or full programmes?",
        answer:
          "Both. Many clients specify Trident platforms into consultant designs. Others engage us for architecture advisory, engineered packages, live-site installation, commissioning, and multi-year lifecycle support under one accountable relationship.",
      },
      {
        question: "Can Trident work within an existing consultant or EPC team?",
        answer:
          "Yes. We routinely support owners’ engineers, design consultants, and EPCs with equipment selection, coordination drawings, factory witness testing, and commissioning plans that fit the project’s contractual structure.",
      },
      {
        question: "How early should we involve Trident in a capital project?",
        answer:
          "Ideal engagement is during concept or schematic design-when redundancy topology, battery chemistry, and distribution pathways still influence capital cost and white-space planning. We also support brownfield modernisation with phased cutovers.",
      },
      {
        question: "Where can I see sector-specific detail?",
        answer:
          "Open any industry page below for case-study-style capabilities, application focus areas, and FAQs tailored to that operating environment. Our solutions and products sections provide complementary architecture and platform detail.",
      },
    ],
    expertTitle: "Speak with a sector specialist",
    expertDescription:
      "Tell us your industry, facility type, and the uptime or energy outcome you need. We will connect you with engineers who have delivered in similar operating environments.",
    discover: [
      {
        title: "Integrated solutions",
        image: "/images/hero-datacenter.png",
        href: "/solutions",
        linkLabel: "Explore solutions",
      },
      {
        title: "Product platforms",
        image: "/images/industry-ups.png",
        href: "/products",
        linkLabel: "View products",
      },
      {
        title: "Insights & results",
        image: "/images/industry-datacenter.png",
        href: "/insights",
        linkLabel: "Read insights",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "industries/data-centres": {
    metaTitle: "Data Centre Power Infrastructure | Trident Energy International",
    metaDescription:
      "Hyperscale and colocation power architectures-UPS, BESS, redundancy, cooling-related electrical design, and disaster-recovery readiness from Trident Energy International.",
    eyebrow: "Industries",
    title: "Data centre power that scales with density",
    description:
      "Electrical architectures for hyperscale, colocation, and enterprise campuses-engineered for layered redundancy, rising rack loads, cooling-related power demand, and continuous hall expansion without sacrificing availability.",
    image: "/images/industry-datacenter.png",
    body: [
      {
        title: "Electrical architecture for density growth",
        paragraphs: [
          "Data-centre power programmes succeed when block plans absorb rack-density increases and liquid-cooling auxiliaries without rewriting redundancy intent at every hall release. Trident develops UPS topologies, A/B distribution, and STS coordination as a campus pattern-so later phases inherit proven concurrent maintainability rather than improvised exceptions.",
          "Cooling-related electrical loads are treated as part of availability physics: CRAH, CDU, and pump systems receive explicit pathway decisions so thermal collapse cannot undermine an otherwise resilient IT bus.",
        ],
      },
      {
        title: "Commissioning discipline and DR readiness",
        paragraphs: [
          "Integrated systems testing is where brochure redundancy becomes operational fact. We support scripts, hold points, and failure-injection scenarios that exercise UPS, batteries, generators, and transfers under staged load-producing evidence owners can carry into customer and insurer conversations.",
          "Disaster-recovery electrical design extends the same discipline across sites: aligned autonomy assumptions, failover procedures, and documented playbooks so recovery is an engineered pathway rather than a hopeful diagram.",
        ],
      },
      {
        title: "BESS coordination with UPS chains",
        paragraphs: [
          "When storage extends ride-through or manages utility peaks beside UPS plant, controls hierarchy and fault coordination are designed together. Ambiguous paralleling is rejected early; explicit operating modes keep protected IT buses deterministic during grid events and generator acceptance.",
        ],
      },
    ],
    portfolioTitle: "Data centre capabilities we deliver",
    portfolioIntro:
      "Programmes built for operators who measure success in nines of availability, PUE discipline, and the ability to add megawatts without rewriting the campus electrical story.",
    portfolio: [
      {
        title: "Hyperscale UPS topologies",
        description:
          "Modular and block-redundant UPS designs sized for phased data-hall release, hot-swappable growth, and maintenance without exposing IT load.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "BESS for ride-through & peak shaving",
        description:
          "Battery energy storage coordinated with UPS and generators to extend backup windows, manage utility peaks, and support demand-response participation.",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
      },
      {
        title: "Redundant distribution & DR readiness",
        description:
          "A/B path design, STS coordination, and disaster-recovery electrical playbooks so failover between halls or campuses is engineered-not improvised.",
        image: "/images/hero-datacenter.png",
        href: "/solutions/data-centres",
      },
      {
        title: "Cooling-related power integration",
        description:
          "Electrical planning for CRAH, CDU, and liquid-cooling auxiliaries treated as critical loads-aligned with IT UPS strategy rather than left on unprotected plant power.",
        image: "/images/industry-datacenter.png",
        href: "/services/engineering",
      },
    ],
    feature: {
      eyebrow: "Campus growth",
      title: "Add capacity without rewriting your redundancy model",
      description:
        "Trident helps owners and consultants define electrical block plans that absorb density increases, liquid cooling, and new halls while preserving N+1 or 2N intent-and proving it through IST and commissioning discipline.",
      image: "/images/hero-datacenter.png",
      ctaLabel: "View data centre solutions",
      ctaHref: "/solutions/data-centres",
    },
    applicationsTitle: "Where data centre operators engage us",
    applicationsIntro:
      "From first-build campuses to brownfield densification, these are the operating problems Trident is asked to solve most often.",
    applications: [
      {
        title: "Hyperscale & cloud campuses",
        description:
          "Multi-megawatt UPS rooms, standardised block designs, and factory-to-field programmes that keep parallel construction on schedule.",
        image: "/images/industry-datacenter.png",
        href: "/solutions/data-centres",
      },
      {
        title: "Colocation & wholesale halls",
        description:
          "Flexible power envelopes for tenant density growth, metered UPS capacity, and clear demarcation between house and customer loads.",
        image: "/images/company-building.png",
        href: "/products/critical-power",
      },
      {
        title: "Enterprise & DR facilities",
        description:
          "Right-sized redundancy, battery strategies, and cutover plans for corporate data centres and disaster-recovery sites that must stay quietly reliable.",
        image: "/images/contact-handshake.png",
        href: "/services/lifecycle",
      },
    ],
    faqsTitle: "Data centre power - FAQs",
    faqsIntro:
      "Practical questions from campus owners, consultants, and commissioning teams.",
    faqs: [
      {
        question: "How do you approach UPS redundancy for hyperscale halls?",
        answer:
          "We start from your availability target and maintenance model-then map block, distributed, or catcher topologies that allow module or string isolation without exposing IT load. Growth increments and spare policy are fixed early so the architecture does not become a retrofit problem at hall three.",
      },
      {
        question: "Where does BESS fit alongside traditional UPS batteries?",
        answer:
          "BESS can extend ride-through beyond classic UPS windows, support peak shaving against utility tariffs, and coordinate with generators to reduce runtime. Controls integration and fault coordination are designed with the UPS and BMS as one system, not parallel silos.",
      },
      {
        question: "Do you address cooling plant as a critical electrical load?",
        answer:
          "Yes. Modern density and liquid cooling make CRAH, CDU, and pump systems essential to IT continuity. We help define which cooling auxiliaries sit on UPS, generator, or dual-path power so thermal collapse is not the weak link in an otherwise resilient electrical design.",
      },
      {
        question: "Can Trident support live-site expansions and cutovers?",
        answer:
          "Our installation and commissioning teams plan work around live halls-including temporary feeds, sequential IST, and rollback criteria-so capacity additions do not become unplanned outage events.",
      },
      {
        question: "How do you support disaster-recovery electrical design?",
        answer:
          "We align primary and DR site electrical philosophies, battery runtimes, and failover procedures so recovery is an engineered pathway-documented for operations-not a diagram that only works on paper.",
      },
    ],
    expertTitle: "Talk to our data centre power team",
    expertDescription:
      "Share your campus stage, redundancy target, and density roadmap. We will bring engineers experienced in hyperscale UPS, BESS coordination, and live-hall expansion.",
    discover: [
      {
        title: "Data centre solutions",
        image: "/images/hero-datacenter.png",
        href: "/solutions/data-centres",
        linkLabel: "Explore solutions",
      },
      {
        title: "UPS systems",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
        linkLabel: "View UPS platforms",
      },
      {
        title: "Battery energy storage",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
        linkLabel: "Explore BESS",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "industries/telecommunications": {
    metaTitle: "Telecom Power Systems | Trident Energy International",
    metaDescription:
      "Tower, 5G, and core-site power-rectifiers, battery backup, remote monitoring, and fleet programmes that protect network uptime for telecom operators.",
    eyebrow: "Industries",
    title: "Telecom power built for network uptime",
    description:
      "Standardised power packages for towers, 5G densification, central offices, and edge sites-rectifiers, battery backup, and remote monitoring engineered for fleets measured in thousands of locations.",
    image: "/images/industry-telecom.png",
    body: [
      {
        title: "Fleet-standard DC plant engineering",
        paragraphs: [
          "Telecom power is a logistics and standards problem as much as an electrical one. Trident locks site-class packages-macro outdoor, edge densification, and core/CO-so rectifier capacity, battery chemistry, and enclosure thermal design remain repeatable across thousands of nodes without SKU sprawl.",
          "Field reality drives enclosure and corrosion choices: service access, ambient extremes, and truck-roll cost shape the plant more than laboratory nameplate efficiency alone.",
        ],
      },
      {
        title: "Remote visibility and hybrid energy",
        paragraphs: [
          "NOC-ready telemetry turns rectifier faults and battery degradation into actionable alarms before sites drop. We define severity, points of measurement, and escalation so energy events sit beside radio alarms rather than in an orphaned portal nobody watches.",
          "Hybrid solar-battery architectures on weak-grid towers prioritize PV and storage for daily load while generators become backup-cutting diesel hours only when SOC rules and remote generator-hour tracking remain honest.",
        ],
      },
      {
        title: "Battery programmes at national scale",
        paragraphs: [
          "VRLA and lithium selections follow runtime SLAs, structural weight limits, and cycle duty under hybrid use-not a single chemistry mandate. Refresh waves are health-prioritized so capital lands where autonomy risk is highest.",
        ],
      },
    ],
    portfolioTitle: "Telecom power capabilities",
    portfolioIntro:
      "Operators need repeatable site designs, efficient DC plants, and visibility across the estate. These programmes are how Trident keeps voice and data services online when the grid is not.",
    portfolio: [
      {
        title: "Tower & outdoor DC plants",
        description:
          "Compact rectifier systems and enclosures sized for macro towers and outdoor cabinets-thermal, corrosion, and service access designed for field reality.",
        image: "/images/industry-telecom.png",
        href: "/products/telecom-power",
      },
      {
        title: "5G densification power packs",
        description:
          "Right-sized power and backup for small cells and mid-band densification, with standardised BOMs that procurement and field teams can deploy at pace.",
        image: "/images/industry-ups.png",
        href: "/products/telecom-power",
      },
      {
        title: "Battery backup programmes",
        description:
          "VRLA and lithium strategies matched to runtime SLAs, site weight limits, and replacement cycles across national tower fleets.",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
      },
      {
        title: "Remote monitoring & NOC integration",
        description:
          "Alarming, telemetry, and health metrics that feed network operations centres-so rectifier faults and battery degradation are visible before they become outages.",
        image: "/images/contact-phone.png",
        href: "/services/lifecycle",
      },
    ],
    feature: {
      eyebrow: "Fleet scale",
      title: "One power standard across thousands of sites",
      description:
        "Trident helps carriers and tower companies lock a site power architecture-then industrialise it through spares policy, remote diagnostics, and field-friendly service models that protect network uptime at national scale.",
      image: "/images/industry-telecom.png",
      ctaLabel: "Explore telecom solutions",
      ctaHref: "/solutions/telecom-networks",
    },
    applicationsTitle: "Network environments we support",
    applicationsIntro:
      "From rural macro sites to dense urban 5G and core switching facilities, power design must match the role each node plays in the network.",
    applications: [
      {
        title: "Macro towers & rural coverage",
        description:
          "Hybrid energy options, deep backup, and rugged outdoor plants for sites where grid quality is poor and truck rolls are expensive.",
        image: "/images/industry-telecom.png",
        href: "/solutions/telecom-networks",
      },
      {
        title: "5G & edge densification",
        description:
          "Compact, efficient power for street furniture and rooftop nodes where footprint, acoustics, and rapid rollout dominate the brief.",
        image: "/images/company-building.png",
        href: "/products/telecom-power",
      },
      {
        title: "Central offices & core sites",
        description:
          "Higher-capacity DC and UPS architectures for MSC, data, and switching facilities that anchor regional network availability.",
        image: "/images/industry-datacenter.png",
        href: "/products/critical-power",
      },
    ],
    faqsTitle: "Telecom power - FAQs",
    faqsIntro:
      "Questions we hear from network engineering, energy, and NOC teams.",
    faqs: [
      {
        question: "How do Trident rectifier systems support 5G densification?",
        answer:
          "We provide compact, high-efficiency DC plants with standardised configurations that match small-cell and rooftop constraints. The goal is a repeatable power pack your rollout teams can install consistently while meeting runtime and thermal requirements.",
      },
      {
        question: "What battery options are available for tower backup?",
        answer:
          "Both VRLA and lithium chemistries are supported. Selection depends on runtime SLAs, ambient temperature, structural weight limits, cycle duty, and total cost of ownership across the fleet-not a one-chemistry mandate.",
      },
      {
        question: "Can remote monitoring integrate with our existing NOC tools?",
        answer:
          "Yes. We design telemetry and alarm points to feed common network management and energy platforms so rectifier status, battery health, and site power events appear alongside other network alarms.",
      },
      {
        question: "Do you support hybrid solar-plus-battery at off-grid towers?",
        answer:
          "We do. Hybrid architectures combine solar, storage, and generator or grid interfaces to cut diesel runtime while protecting radio uptime-particularly valuable for remote coverage sites.",
      },
      {
        question: "How do you help reduce truck rolls?",
        answer:
          "Through standardised designs, remote diagnostics, predictive battery health indicators, and lifecycle programmes that prioritise interventions before sites fail. Fewer emergency visits means lower opex and higher network availability.",
      },
    ],
    expertTitle: "Talk to our telecom power engineers",
    expertDescription:
      "Share your site types, runtime SLAs, and rollout volumes. We will recommend rectifier, battery, and monitoring packages built for fleet-scale network uptime.",
    discover: [
      {
        title: "Telecom network solutions",
        image: "/images/industry-telecom.png",
        href: "/solutions/telecom-networks",
        linkLabel: "Explore solutions",
      },
      {
        title: "Telecom power products",
        image: "/images/industry-ups.png",
        href: "/products/telecom-power",
        linkLabel: "View platforms",
      },
      {
        title: "Lifecycle & monitoring",
        image: "/images/contact-phone.png",
        href: "/services/lifecycle",
        linkLabel: "Learn more",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "industries/manufacturing": {
    metaTitle: "Manufacturing & Industrial Power | Trident Energy International",
    metaDescription:
      "Factory and heavy-industry power-industrial UPS, distribution, automation protection, and energy programmes that protect throughput and product quality.",
    eyebrow: "Industries",
    title: "Industrial power that protects the production line",
    description:
      "Electrical resilience for factories, automation cells, and heavy industry-industrial UPS, power distribution, and quality solutions that stop sags and outages from scrapping product or idling entire shifts.",
    image: "/images/company-building.png",
    body: [
      {
        title: "Plant distribution and automation sensitivity",
        paragraphs: [
          "Manufacturing losses rarely wait for a full blackout; sub-cycle sags and flicker trip drives, PLCs, and robotics long before generators synchronize. Trident maps disturbance history to scrap and restart cost, then segregates sensitive automation from dirty plant loads through distribution strategy and industrial UPS placement.",
          "MCC coordination and harmonic-rich environments are first-class design inputs. Protection studies keep faults local so a single feeder event does not cascade into a multi-line shutdown.",
        ],
      },
      {
        title: "Throughput-led programme delivery",
        paragraphs: [
          "Brownfield upgrades are sequenced to turnarounds and weekend windows with temporary feeds and staged cutovers. The objective is measurable risk reduction on the lines that move the P&L-not a plant-wide rebuild that production cannot afford.",
          "Where electrification and peak tariffs reshape demand, storage and solar are integrated behind clear critical-load boundaries so energy cost programmes never compromise process continuity.",
        ],
      },
      {
        title: "Heavy-industry hardening",
        paragraphs: [
          "Metals, chemicals, and cement environments impose dust, heat, and aggressive load signatures. Packages are selected for rugged thermal envelopes and maintainability under those conditions, with service models that match shift realities rather than clean-room assumptions.",
        ],
      },
    ],
    portfolioTitle: "Manufacturing power capabilities",
    portfolioIntro:
      "Plant managers and electrical engineers engage Trident when process continuity, automation integrity, and energy cost must be managed as one electrical agenda.",
    portfolio: [
      {
        title: "Industrial UPS for process lines",
        description:
          "UPS platforms sized for PLCs, DCS, robotics, and continuous-process loads-clean transfer behaviour that prevents nuisance trips and unfinished batches.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "Power distribution & MCC coordination",
        description:
          "Distribution strategies that segregate sensitive automation from dirty plant loads, with coordination studies that keep faults local and recovery fast.",
        image: "/images/company-building.png",
        href: "/products/critical-power",
      },
      {
        title: "Automation & robotics protection",
        description:
          "Targeted ride-through for high-value cells and packaging lines where a sub-cycle sag costs more than hours of production-and weeks of recovery planning.",
        image: "/images/contact-handshake.png",
        href: "/solutions/industrial-power",
      },
      {
        title: "Heavy-industry hardening",
        description:
          "Rugged electrical packages for metals, chemicals, cement, and other harsh environments where dust, heat, and harmonic-rich loads are the baseline.",
        image: "/images/hero-datacenter.png",
        href: "/services/engineering",
      },
    ],
    feature: {
      eyebrow: "Throughput first",
      title: "Treat power quality as a production KPI",
      description:
        "Trident maps disturbance history to scrap, restart time, and safety interlocks-then designs industrial UPS and distribution upgrades that protect the lines that actually move the P&L.",
      image: "/images/company-building.png",
      ctaLabel: "Explore industrial solutions",
      ctaHref: "/solutions/industrial-power",
    },
    applicationsTitle: "Plant environments we support",
    applicationsIntro:
      "From discrete manufacturing to continuous process and heavy industry, the electrical failure modes differ-and so do the remedies.",
    applications: [
      {
        title: "Discrete manufacturing & assembly",
        description:
          "Protection for robotics, vision systems, and conveyor automation where brief voltage events cascade into line stoppages.",
        image: "/images/company-building.png",
        href: "/solutions/industrial-power",
      },
      {
        title: "Continuous process plants",
        description:
          "Ride-through strategies for process control and critical auxiliaries so thermal or chemical processes do not go into unsafe or scrap states.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "Electrification & energy cost programmes",
        description:
          "Storage and solar integration that cut peak demand and diesel dependency while keeping production power quality intact.",
        image: "/images/industry-solar.png",
        href: "/industries/solar-energy",
      },
    ],
    faqsTitle: "Manufacturing power - FAQs",
    faqsIntro:
      "Common questions from plant engineering, EHS, and operations leadership.",
    faqs: [
      {
        question: "Why do we need industrial UPS if we already have generators?",
        answer:
          "Generators address sustained outages after start-up delay. Most production losses come from sags, flickers, and short interruptions that trip drives and PLCs long before a generator is online. Industrial UPS bridges that gap and cleans the supply for sensitive automation.",
      },
      {
        question: "Can Trident protect only critical cells instead of the whole plant?",
        answer:
          "Yes. Many programmes start with high-value automation cells, packaging lines, or control rooms-then expand. Selective protection often delivers the best ROI while capital budgets ramp.",
      },
      {
        question: "How do you handle harmonic-rich and motor-heavy environments?",
        answer:
          "We assess load signatures, filter needs, and UPS topology suitability for industrial harmonics and inrush. The design accounts for MCC behaviour and coordination so protection devices operate as intended during faults.",
      },
      {
        question: "Do you support brownfield upgrades without long shutdowns?",
        answer:
          "Our installation plans use phased cutovers, temporary feeds, and weekend or turnaround windows wherever possible. The objective is measurable risk reduction without waiting for a full plant rebuild.",
      },
      {
        question: "Can storage and solar be added without risking process power?",
        answer:
          "They can-when controls, islanding behaviour, and critical-load segregation are engineered correctly. We integrate hybrid energy behind the meter so cost and sustainability goals do not compromise production continuity.",
      },
    ],
    expertTitle: "Talk to our industrial power team",
    expertDescription:
      "Share your process type, disturbance history, and which lines hurt most when power quality fails. We will propose an industrial UPS and distribution path that protects throughput.",
    discover: [
      {
        title: "Industrial power solutions",
        image: "/images/company-building.png",
        href: "/solutions/industrial-power",
        linkLabel: "Explore solutions",
      },
      {
        title: "UPS systems",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
        linkLabel: "View UPS platforms",
      },
      {
        title: "Engineering services",
        image: "/images/contact-handshake.png",
        href: "/services/engineering",
        linkLabel: "Learn more",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "industries/healthcare": {
    metaTitle: "Hospital & Healthcare Critical Power | Trident Energy International",
    metaDescription:
      "Hospital electrical infrastructure for critical care, OT, ICU, medical imaging, and labs-UPS, emergency backup, redundancy, and compliance-ready power from Trident.",
    eyebrow: "Industries",
    title: "Hospital power that protects clinical continuity",
    description:
      "Critical electrical infrastructure for hospitals and clinical campuses-emergency backup, UPS for hospitals, and redundant pathways serving OT, ICU, medical imaging, labs, and life-safety systems where patient outcomes depend on uninterrupted power.",
    image: "/images/contact-support.png",
    body: [
      {
        title: "Clinical power hierarchy and compliance",
        paragraphs: [
          "Hospital electrical design begins with essential, critical, and life-safety branch classification-then places OT, ICU, imaging, labs, and IT loads on pathways that match clinical consequence. Trident coordinates UPS, generators, ATS, and distribution so transfer behaviour protects ventilators, monitors, and surgical equipment rather than merely energizing panels.",
          "Documentation is treated as a deliverable: drawings, settings records, test reports, and maintenance evidence structured for accreditation and audit-not assembled after inspectors arrive.",
        ],
      },
      {
        title: "Imaging power quality and live-campus delivery",
        paragraphs: [
          "MRI, CT, cath labs, and analytical suites are sensitive to sags, harmonics, and brief interruptions that corrupt studies or damage high-value assets. We assess supply quality, UPS and filter options, and chilled-water or HVAC auxiliaries that imaging depends on-so scanners remain clinically available.",
          "Most healthcare work is brownfield. Phased cutovers, temporary power, and clinical liaison keep emergency and critical-care services protected throughout modernisation.",
        ],
      },
      {
        title: "Emergency backup as a proven system",
        paragraphs: [
          "Generator-UPS coordination, load sequencing, and rehearsed test regimes convert emergency power from checklist theatre into demonstrated readiness. N+1 strategies are sized for maintenance reality in live hospitals, not brochure diagrams.",
        ],
      },
    ],
    portfolioTitle: "Healthcare electrical capabilities",
    portfolioIntro:
      "Facility and biomedical engineering teams trust Trident when clinical spaces need documented resilience-not generic commercial UPS selections.",
    portfolio: [
      {
        title: "Hospital electrical infrastructure",
        description:
          "Essential, critical, and life-safety branch strategies coordinated with generators, ATS, and distribution so clinical loads land on the correct pathway.",
        image: "/images/company-building.png",
        href: "/products/critical-power",
      },
      {
        title: "UPS for OT, ICU & critical care",
        description:
          "Clean, dual-conversion UPS behaviour for operating theatres, intensive care, and critical care wards-transfer characteristics that protect ventilators, monitors, and surgical equipment.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "Medical imaging & laboratory power",
        description:
          "Power quality and ride-through for MRI, CT, cath labs, and analytical equipment where voltage events corrupt studies, delay diagnosis, or damage high-value assets.",
        image: "/images/hero-datacenter.png",
        href: "/solutions/mission-critical",
      },
      {
        title: "Emergency backup & redundancy programmes",
        description:
          "Generator-UPS coordination, N+1 strategies, and documented testing regimes that support compliance audits and real emergency readiness-not checklist theatre.",
        image: "/images/contact-handshake.png",
        href: "/services/lifecycle",
      },
    ],
    feature: {
      eyebrow: "Clinical continuity",
      title: "Design hospital power around the spaces that cannot fail",
      description:
        "Trident maps OT, ICU, imaging, labs, and emergency departments into a coherent electrical hierarchy-UPS, emergency backup, and redundancy sized for clinical reality and inspection-ready documentation.",
      image: "/images/contact-support.png",
      ctaLabel: "Explore mission-critical solutions",
      ctaHref: "/solutions/mission-critical",
    },
    applicationsTitle: "Clinical environments we protect",
    applicationsIntro:
      "Different clinical spaces impose different electrical behaviours. We design for those differences explicitly.",
    applications: [
      {
        title: "Operating theatres & critical care",
        description:
          "Uninterruptible pathways for surgical suites, ICU, and recovery-where even brief interruption is a clinical incident.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "Imaging suites & interventional labs",
        description:
          "Stable supply for MRI, CT, PET, and cath labs, including coordination with chilled-water and HVAC auxiliaries that imaging depends on.",
        image: "/images/industry-datacenter.png",
        href: "/solutions/mission-critical",
      },
      {
        title: "Pathology, pharmacy & diagnostic labs",
        description:
          "Protected power for analysers, cold chain, and data systems so diagnostic throughput survives utility disturbances.",
        image: "/images/contact-support.png",
        href: "/products/critical-power",
      },
    ],
    faqsTitle: "Healthcare critical power - FAQs",
    faqsIntro:
      "Questions from hospital engineering, clinical leadership, and compliance teams.",
    faqs: [
      {
        question: "How does Trident approach UPS selection for hospitals?",
        answer:
          "We classify loads by clinical criticality-OT, ICU, imaging, labs, IT, and life safety-then select UPS topology, runtime, and redundancy that match each class. Hospital UPS must deliver clean transfer behaviour and maintainability without exposing patients to risk during service.",
      },
      {
        question: "Do you coordinate UPS with emergency generators and ATS?",
        answer:
          "Yes. Emergency backup is only as strong as the coordination between UPS, generators, automatic transfer switches, and branch distribution. We design and commission these as one system, including load sequencing and test procedures.",
      },
      {
        question: "Can you support medical imaging power quality issues?",
        answer:
          "Imaging suites are sensitive to sags, harmonics, and brief interruptions. We assess supply quality, UPS and filter options, and auxiliary cooling power so scanners remain clinically available and protected from costly damage.",
      },
      {
        question: "How do you help with compliance and documentation?",
        answer:
          "We provide drawings, settings records, test reports, and maintenance evidence that facility teams can present during audits and accreditation reviews. Documentation is treated as part of the deliverable, not an afterthought.",
      },
      {
        question: "Can upgrades be done in a live hospital?",
        answer:
          "Most healthcare work is brownfield. Our teams plan phased cutovers, temporary power, and clinical liaison so OT, ICU, and emergency services remain protected throughout the modernisation programme.",
      },
    ],
    expertTitle: "Talk to our healthcare power specialists",
    expertDescription:
      "Share your campus layout, clinical priorities, and compliance timeline. We will design hospital UPS, emergency backup, and redundancy strategies around the spaces that cannot lose power.",
    discover: [
      {
        title: "Mission-critical solutions",
        image: "/images/contact-support.png",
        href: "/solutions/mission-critical",
        linkLabel: "Explore solutions",
      },
      {
        title: "UPS systems",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
        linkLabel: "View UPS platforms",
      },
      {
        title: "Lifecycle & testing programmes",
        image: "/images/contact-handshake.png",
        href: "/services/lifecycle",
        linkLabel: "Learn more",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "industries/utilities": {
    metaTitle: "Utilities & Grid Power Solutions | Trident Energy International",
    metaDescription:
      "Utility and grid programmes-substations, distribution hardening, renewable integration, energy management, and critical site power from Trident Energy International.",
    eyebrow: "Industries",
    title: "Utility infrastructure for a more flexible grid",
    description:
      "Power programmes for utilities and grid operators-substation and distribution hardening, renewable integration, energy management, and critical site resilience as networks absorb new loads and intermittent generation.",
    image: "/images/industry-bess.png",
    body: [
      {
        title: "Substation and control-site resilience",
        paragraphs: [
          "Utility critical sites need auxiliary power that keeps protection relays, SCADA, and communications online precisely when the grid is disturbed. Trident engineers UPS and DC systems for control buildings so operators retain visibility and control through faults and storms-not only during fair-weather maintenance.",
          "Designs respect utility procurement frameworks, witness-testing expectations, and approved-vendor processes so factory and site documentation survive assurance review.",
        ],
      },
      {
        title: "Distribution flexibility and renewable interfaces",
        paragraphs: [
          "Electrification-driven load growth and intermittent generation concentrate risk on constrained feeders. Strategically placed BESS can support peaks, relieve congestion, and firm resources when siting and EMS modes align with network planning objectives.",
          "Renewable interconnection support focuses on predictable plant behaviour under grid codes-electrical and control interfaces that operations can trust, not nameplate megawatts alone.",
        ],
      },
      {
        title: "Energy management as an operating asset",
        paragraphs: [
          "Storage and energy-management architectures are delivered with clear operating envelopes, telemetry, and lifecycle service so assets remain useful as tariffs, DER penetration, and reliability metrics evolve.",
        ],
      },
    ],
    portfolioTitle: "Utilities capabilities we deliver",
    portfolioIntro:
      "From control-centre UPS to distribution-edge storage, Trident helps utilities strengthen reliability while integrating cleaner, more flexible energy resources.",
    portfolio: [
      {
        title: "Substation & critical site power",
        description:
          "UPS and DC systems for protection, SCADA, and control buildings-so grid intelligence survives the disturbances it is meant to manage.",
        image: "/images/industry-ups.png",
        href: "/products/critical-power",
      },
      {
        title: "Distribution resilience programmes",
        description:
          "Targeted hardening and backup strategies for key nodes in the distribution network where outage minutes and customer minutes lost concentrate.",
        image: "/images/company-building.png",
        href: "/services/engineering",
      },
      {
        title: "Renewable integration support",
        description:
          "Electrical and control interfaces that help solar and hybrid resources interconnect cleanly with utility operating practices and protection schemes.",
        image: "/images/industry-solar.png",
        href: "/solutions/renewable-integration",
      },
      {
        title: "Energy management & storage",
        description:
          "BESS and energy-management architectures for peak support, congestion relief, and firming intermittent generation on constrained feeders.",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
      },
    ],
    feature: {
      eyebrow: "Grid transition",
      title: "Harden the grid while integrating flexible resources",
      description:
        "Trident works with utility planners and operations teams to place storage, critical power, and renewable interfaces where they improve reliability metrics-not where they create new operational risk.",
      image: "/images/industry-bess.png",
      ctaLabel: "Explore renewable integration",
      ctaHref: "/solutions/renewable-integration",
    },
    applicationsTitle: "Utility environments we support",
    applicationsIntro:
      "Different layers of the network need different electrical tools. We align programmes to the asset and the operating metric that matters.",
    applications: [
      {
        title: "Transmission & substation facilities",
        description:
          "Reliable auxiliary power for protection, telecom, and control systems that keep grid assets operable during faults and storms.",
        image: "/images/industry-ups.png",
        href: "/products/critical-power",
      },
      {
        title: "Distribution networks & depots",
        description:
          "Resilience and energy programmes for depots, switching centres, and constrained feeders facing electrification-driven load growth.",
        image: "/images/company-building.png",
        href: "/industries/battery-storage",
      },
      {
        title: "Renewable & hybrid plant interfaces",
        description:
          "Bankable interconnection support for utility-scale and community renewables that must behave predictably under grid codes.",
        image: "/images/industry-solar.png",
        href: "/industries/solar-energy",
      },
    ],
    faqsTitle: "Utilities programmes - FAQs",
    faqsIntro:
      "Questions from utility engineering, planning, and operations leadership.",
    faqs: [
      {
        question: "What does Trident provide for substation critical power?",
        answer:
          "We supply and engineer UPS and DC auxiliary systems that keep protection relays, SCADA, communications, and control loads online through grid disturbances-precisely when operators need visibility and control most.",
      },
      {
        question: "How do you support renewable integration projects?",
        answer:
          "We help with electrical design, storage pairing, and control interfaces so renewable plants interconnect with predictable behaviour. The focus is operability and compliance-not simply nameplate megawatts.",
      },
      {
        question: "Can BESS help with distribution congestion and peaks?",
        answer:
          "Yes. Strategically placed storage can defer upgrades, support peaks, and firm intermittent generation on constrained feeders. We work with planners to site and control assets against clear network objectives.",
      },
      {
        question: "Do you work within utility procurement and standards frameworks?",
        answer:
          "We routinely deliver into utility specifications, witness-testing requirements, and approved-vendor processes. Documentation and factory testing are structured for utility assurance teams.",
      },
      {
        question: "Can Trident support both generation-side and customer-edge programmes?",
        answer:
          "Yes. Our portfolio spans utility critical sites, renewable plants, and large customer energy systems-useful when utilities and key accounts are solving related flexibility problems together.",
      },
    ],
    expertTitle: "Talk to our utilities specialists",
    expertDescription:
      "Share your network challenge-substation resilience, congestion, renewable firming, or energy management. We will bring engineers who understand utility operating constraints.",
    discover: [
      {
        title: "Renewable integration",
        image: "/images/industry-solar.png",
        href: "/solutions/renewable-integration",
        linkLabel: "Explore solutions",
      },
      {
        title: "Battery energy storage",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
        linkLabel: "View BESS platforms",
      },
      {
        title: "Critical power products",
        image: "/images/industry-ups.png",
        href: "/products/critical-power",
        linkLabel: "Learn more",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "industries/battery-storage": {
    metaTitle: "Battery Storage Industry Solutions | Trident Energy International",
    metaDescription:
      "Battery energy storage for peak management, backup extension, renewable firming, and industrial resilience-engineered and supported by Trident Energy International.",
    eyebrow: "Industries",
    title: "Battery storage that earns its place on site",
    description:
      "BESS programmes for industrial campuses, critical facilities, and energy operators-storage that manages peaks, firms renewables, and extends backup beyond traditional UPS windows with controls and safety as first-class requirements.",
    image: "/images/industry-bess.png",
    body: [
      {
        title: "Use-case-led BESS engineering",
        paragraphs: [
          "Storage creates value only when the primary duty-peak management, backup extension, or renewable firming-is sized first and secondary benefits are layered with explicit priority rules. Trident models tariff intervals, outage history, and solar plans before freezing power and energy ratios.",
          "Dual-duty designs enforce SOC floors so economic cycling cannot deplete the resilience reserve when an outage arrives. EMS modes are written for operators, not for demonstration screens.",
        ],
      },
      {
        title: "Safety, integration, and lifecycle assurance",
        paragraphs: [
          "Fire strategy, thermal management, detection interfaces, and AHJ/insurer coordination are embedded in proposals. Containerized and indoor solutions are selected against site constraints rather than defaulting to the fastest SKU.",
          "Multi-year monitoring and capacity-health programmes keep the asset delivering the use case that justified capital-performance drift is treated as a managed risk, not a surprise at year five.",
        ],
      },
      {
        title: "Coordination with UPS and generators",
        paragraphs: [
          "Hybrid programmes define hierarchy before equipment orders: which bus the BESS ties to, what it may do during UPS transfer or generator operation, and how fault responses remain deterministic under stress.",
        ],
      },
    ],
    portfolioTitle: "Battery storage capabilities",
    portfolioIntro:
      "Storage only creates value when use cases, controls, and electrical integration are clear. These are the programmes Trident delivers end to end.",
    portfolio: [
      {
        title: "Behind-the-meter peak & resilience",
        description:
          "Facility-scale BESS that cuts demand charges, shifts load, and reinforces backup strategies when utility or generator performance alone is not enough.",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
      },
      {
        title: "UPS-coordinated extended backup",
        description:
          "Storage architectures that work with UPS systems to deepen ride-through, reduce generator starts, and support orderly shutdown or continued operation.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "Renewable firming & hybrid plants",
        description:
          "Solar-plus-storage controls that turn intermittent generation into a more predictable energy resource for industrial and utility counterparts.",
        image: "/images/industry-solar.png",
        href: "/solutions/renewable-integration",
      },
      {
        title: "Safety, EMS & lifecycle assurance",
        description:
          "Fire and thermal strategies, energy management systems, and multi-year service programmes that keep storage performing as the asset ages.",
        image: "/images/contact-phone.png",
        href: "/services/lifecycle",
      },
    ],
    feature: {
      eyebrow: "Bankable storage",
      title: "Specify storage around the use case-not the container",
      description:
        "Trident sizes power and energy, defines EMS modes, and integrates protection so BESS delivers measurable peak, backup, or firming outcomes-with operability your teams can live with every day.",
      image: "/images/industry-bess.png",
      ctaLabel: "Explore BESS products",
      ctaHref: "/products/battery-energy-storage",
    },
    applicationsTitle: "Where storage creates the most value",
    applicationsIntro:
      "Different sites buy storage for different reasons. We design to the dominant value stack first, then layer secondary benefits.",
    applications: [
      {
        title: "Industrial & commercial campuses",
        description:
          "Peak shaving, demand response, and resilience for manufacturing and commercial estates with high tariff exposure.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
      {
        title: "Data centres & critical sites",
        description:
          "Extended backup and generator optimisation for facilities where every minute of ride-through has a quantified cost of downtime.",
        image: "/images/industry-datacenter.png",
        href: "/industries/data-centres",
      },
      {
        title: "Utility & renewable plants",
        description:
          "Firming, congestion relief, and flexible capacity that help intermittent resources behave as reliable grid participants.",
        image: "/images/industry-solar.png",
        href: "/industries/utilities",
      },
    ],
    faqsTitle: "Battery storage - FAQs",
    faqsIntro:
      "Questions from energy managers, facility engineers, and project developers.",
    faqs: [
      {
        question: "How do I know if BESS is the right investment for my site?",
        answer:
          "We start with tariff analysis, load profiles, outage history, and renewable plans. If peak charges, backup gaps, or firming needs create a clear payback-or a risk reduction your board values-we size a system around that primary use case.",
      },
      {
        question: "Can storage work with our existing UPS and generators?",
        answer:
          "Yes. Many of our strongest programmes coordinate BESS with UPS and gensets so each asset does what it does best. Controls and protection must be designed together to avoid conflicting responses during events.",
      },
      {
        question: "What about fire safety and compliance?",
        answer:
          "Safety design-spacing, detection, suppression interfaces, and thermal management-is integral to our proposals. We align with applicable codes and insurer expectations for the jurisdiction and enclosure type.",
      },
      {
        question: "How long does a typical behind-the-meter project take?",
        answer:
          "Timelines vary with interconnection, civil works, and permitting. Concept through energisation often spans months rather than weeks; we provide a stage-gate plan so capital and outage windows are predictable.",
      },
      {
        question: "Do you provide ongoing performance monitoring?",
        answer:
          "Lifecycle programmes include monitoring, preventive maintenance, and capacity health tracking so the asset continues to deliver the use-case value that justified it.",
      },
    ],
    expertTitle: "Talk to our energy storage engineers",
    expertDescription:
      "Share your tariff structure, backup gaps, or renewable firming goals. We will model whether BESS belongs in your architecture-and how it should operate day to day.",
    discover: [
      {
        title: "BESS product platforms",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
        linkLabel: "View products",
      },
      {
        title: "Renewable integration",
        image: "/images/industry-solar.png",
        href: "/solutions/renewable-integration",
        linkLabel: "Explore solutions",
      },
      {
        title: "Utilities industry",
        image: "/images/company-building.png",
        href: "/industries/utilities",
        linkLabel: "Learn more",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "industries/critical-power": {
    metaTitle: "Critical Power Industry | Trident Energy International",
    metaDescription:
      "Uninterruptible power and distribution strategies for mission-critical facilities-UPS architectures, redundancy, and lifecycle programmes from Trident Energy International.",
    eyebrow: "Industries",
    title: "Critical power for operations that cannot stop",
    description:
      "Uninterruptible power and distribution strategies for facilities that treat downtime as unacceptable-UPS topologies, redundant pathways, and lifecycle programmes engineered for continuous operations.",
    image: "/images/industry-ups.png",
    body: [
      {
        title: "Redundancy that survives maintenance",
        paragraphs: [
          "Critical power is a system property spanning UPS topology, distribution pathways, bypass design, and generator-ATS sequencing. Trident selects N, N+1, or 2N against true concurrent-maintainability needs-not marketing labels-so planned service never becomes the outage root cause.",
          "Single points of failure are hunted through physical and electrical segregation: shared bypasses, common battery rooms, and undocumented field changes are treated as availability debt.",
        ],
      },
      {
        title: "Verification and modernisation programmes",
        paragraphs: [
          "Load-bank testing, battery health cadence, and transfer drills prove capability on a defined calendar. Untested schemes are latent outages; we help facilities institutionalize proof without unnecessary operational risk.",
          "Brownfield UPS-room modernisation uses temporary capacity and staged cutovers so ageing assets can be refreshed while protected loads remain online.",
        ],
      },
      {
        title: "Multi-site critical power standards",
        paragraphs: [
          "Enterprises with multiple campuses benefit from repeatable topologies, spare strategies, and test procedures that shared teams can execute. Standardization here is governance-not forced identical BOMs on unlike facilities.",
        ],
      },
    ],
    portfolioTitle: "Critical power capabilities",
    portfolioIntro:
      "When the cost of interruption is measured in safety, revenue, or reputation, electrical architecture must be deliberate. These are the building blocks Trident delivers.",
    portfolio: [
      {
        title: "UPS architecture & topology design",
        description:
          "N, N+1, and 2N strategies selected for maintenance model, growth path, and true single points of failure-not brochure diagrams.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "Critical distribution pathways",
        description:
          "A/B feeds, PDU strategy, and bypass design that keep protected loads energised through maintenance and fault scenarios.",
        image: "/images/hero-datacenter.png",
        href: "/products/critical-power",
      },
      {
        title: "Generator & ATS coordination",
        description:
          "Sequencing, load steps, and transfer logic that make emergency power a proven system rather than a hopeful diagram.",
        image: "/images/company-building.png",
        href: "/services/engineering",
      },
      {
        title: "Lifecycle testing & modernisation",
        description:
          "Periodic load bank testing, battery replacement programmes, and live cutovers that keep ageing critical power assets fit for purpose.",
        image: "/images/contact-handshake.png",
        href: "/services/lifecycle",
      },
    ],
    feature: {
      eyebrow: "Availability engineering",
      title: "Make redundancy real-on paper and under test",
      description:
        "Trident designs critical power chains that survive maintenance windows and component failures, then proves them through commissioning and ongoing test regimes your operations team can execute.",
      image: "/images/industry-ups.png",
      ctaLabel: "Explore critical power products",
      ctaHref: "/products/critical-power",
    },
    applicationsTitle: "Facilities that demand critical power",
    applicationsIntro:
      "Critical power is a requirement across sectors. The electrical pattern is shared; the operating consequences are not.",
    applications: [
      {
        title: "Digital infrastructure",
        description:
          "Data centres and IT facilities where availability targets and density growth drive UPS and distribution choices.",
        image: "/images/industry-datacenter.png",
        href: "/industries/data-centres",
      },
      {
        title: "Clinical & life-safety environments",
        description:
          "Hospitals and laboratories where power loss is a patient-safety and compliance event, not merely an inconvenience.",
        image: "/images/contact-support.png",
        href: "/industries/healthcare",
      },
      {
        title: "Industrial continuous operations",
        description:
          "Process plants and automation-heavy factories where restart cost and scrap risk justify dedicated UPS architectures.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
    ],
    faqsTitle: "Critical power - FAQs",
    faqsIntro:
      "Questions from facility directors, consultants, and reliability engineers.",
    faqs: [
      {
        question: "What is the difference between N+1 and 2N in practice?",
        answer:
          "N+1 provides spare capacity for a failure or maintenance event within a shared system. 2N provides fully independent paths so one side can be isolated entirely. The right choice depends on maintenance philosophy, capital, and how much concurrent maintainability you truly need.",
      },
      {
        question: "How often should critical UPS systems be load-tested?",
        answer:
          "Most programmes combine manufacturer guidance with site risk appetite-typically annual or semi-annual load bank tests, plus battery health checks on a defined cadence. We help define a test calendar that proves capability without unnecessary operational risk.",
      },
      {
        question: "Can you modernise UPS rooms without a full outage?",
        answer:
          "Often yes. Parallel temporary capacity, staged cutovers, and carefully sequenced bypasses allow brownfield upgrades. Success depends on early survey accuracy and disciplined commissioning.",
      },
      {
        question: "Where does battery chemistry choice matter most?",
        answer:
          "Footprint, weight, cycle life, recharge behaviour, and thermal management all change with chemistry. We match lithium or VRLA to runtime targets, space constraints, and total cost of ownership-not fashion.",
      },
      {
        question: "Do you support multi-site critical power standards?",
        answer:
          "Yes. Many enterprises want a repeatable critical power standard across campuses. We help lock topologies, spares, and test procedures so sites remain operable by shared teams.",
      },
    ],
    expertTitle: "Talk to our critical power architects",
    expertDescription:
      "Share your availability target, maintenance model, and facility constraints. We will recommend UPS and distribution architectures that remain resilient under real operating conditions.",
    discover: [
      {
        title: "Critical power products",
        image: "/images/industry-ups.png",
        href: "/products/critical-power",
        linkLabel: "View platforms",
      },
      {
        title: "UPS systems",
        image: "/images/hero-datacenter.png",
        href: "/products/ups-systems",
        linkLabel: "Explore UPS",
      },
      {
        title: "Mission-critical solutions",
        image: "/images/contact-support.png",
        href: "/solutions/mission-critical",
        linkLabel: "Learn more",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "industries/solar-energy": {
    metaTitle: "Solar & Renewables for Industry | Trident Energy International",
    metaDescription:
      "Industrial solar and hybrid energy systems integrated with critical power-bankable generation, storage pairing, and controls from Trident Energy International.",
    eyebrow: "Industries",
    title: "Solar engineered for industrial reality",
    description:
      "Clean energy systems for industrial and critical infrastructure-solar and hybrid platforms designed to generate bankably, integrate with storage and UPS strategies, and respect the operating constraints of live facilities.",
    image: "/images/industry-solar.png",
    body: [
      {
        title: "Industrial solar as electrical infrastructure",
        paragraphs: [
          "On-site PV earns its place when yield models, structural limits, and interconnection realities are engineered together-not when nameplate targets ignore roof warranties, access paths, or feeder headroom. Trident sizes rooftop and ground-mount systems to plant demand shapes and campus logistics.",
          "Critical-power-aware integration defines anti-islanding, load priority, and transfer behaviour so renewables contribute energy without creating unexpected UPS or generator responses during grid events.",
        ],
      },
      {
        title: "Hybrid firming and performance assurance",
        paragraphs: [
          "Solar-plus-storage hybrids shift surplus into evening peaks, firm output, and reinforce resilience when export limits or tariff structures leave value on the table. Storage is modelled as an intentional investment, not a default add-on.",
          "O&M programmes track inverter health, soiling, and string performance so degradation cannot silently erode the business case that won capital approval.",
        ],
      },
      {
        title: "Bankability for industrial offtake",
        paragraphs: [
          "Finance, engineering, and facilities need one coherent picture of risk and return. Handover packages, warranty alignment, and operating-mode documentation keep industrial solar projects operable on day two-not only bankable at financial close.",
        ],
      },
    ],
    portfolioTitle: "Solar & renewables capabilities",
    portfolioIntro:
      "Renewables create value when they are engineered into the electrical and commercial fabric of the site-not when they are treated as a separate project that happens to share a fence line.",
    portfolio: [
      {
        title: "Industrial rooftop & ground-mount solar",
        description:
          "Generation designs matched to plant load profiles, structural and land constraints, and interconnection realities of industrial campuses.",
        image: "/images/industry-solar.png",
        href: "/products/solar-energy",
      },
      {
        title: "Solar-plus-storage hybrids",
        description:
          "Paired BESS that shifts solar into evening peaks, firms output, and supports resilience objectives behind the meter.",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
      },
      {
        title: "Critical-power-aware integration",
        description:
          "Controls and protection that keep renewables from conflicting with UPS, generators, and essential loads during grid events.",
        image: "/images/industry-ups.png",
        href: "/products/critical-power",
      },
      {
        title: "Performance & O&M programmes",
        description:
          "Monitoring, inverter care, and yield assurance so generation assets deliver the energy and carbon outcomes the business case promised.",
        image: "/images/contact-phone.png",
        href: "/services/maintenance",
      },
    ],
    feature: {
      eyebrow: "Integrated energy",
      title: "Make solar work with the loads that matter most",
      description:
        "Trident designs renewable systems that respect critical power hierarchies-so sustainability programmes reduce energy cost and emissions without introducing new interruption risk to production or clinical operations.",
      image: "/images/industry-solar.png",
      ctaLabel: "Explore solar products",
      ctaHref: "/products/solar-energy",
    },
    applicationsTitle: "Where industrial solar performs best",
    applicationsIntro:
      "High daytime loads, strong tariffs, and clear carbon targets create the strongest industrial solar cases-especially when storage can capture surplus.",
    applications: [
      {
        title: "Manufacturing & logistics campuses",
        description:
          "Daytime-heavy loads that align with solar production, with optional storage for evening peaks and backup reinforcement.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
      {
        title: "Data centres & technical campuses",
        description:
          "Renewable contribution and PPAs structured carefully around continuous critical loads and utility interconnection limits.",
        image: "/images/industry-datacenter.png",
        href: "/industries/data-centres",
      },
      {
        title: "Utility & community energy projects",
        description:
          "Bankable plant design and storage pairing for utilities and aggregators integrating distributed renewables into the network.",
        image: "/images/industry-bess.png",
        href: "/industries/utilities",
      },
    ],
    faqsTitle: "Solar & renewables - FAQs",
    faqsIntro:
      "Questions from sustainability leads, plant engineers, and energy procurement teams.",
    faqs: [
      {
        question: "Can solar be added to a site with critical UPS systems?",
        answer:
          "Yes-when interconnection, anti-islanding, and load priority are engineered correctly. We design renewables so they contribute energy without creating unexpected transfer behaviour for UPS-protected loads during grid events.",
      },
      {
        question: "When does solar-plus-storage make more sense than solar alone?",
        answer:
          "When evening peaks, backup gaps, or export limits leave value on the table. Storage captures surplus generation and can support resilience; we model both energy and power value before recommending hybridisation.",
      },
      {
        question: "How do you approach rooftop structural and fire considerations?",
        answer:
          "Early surveys assess structural capacity, access, and firefighting pathways. Layouts respect codes and insurer guidance so the generation project does not create new facility risk.",
      },
      {
        question: "Do you support power purchase and offtake structures?",
        answer:
          "We support the technical side of on-site generation and hybrid plants that sit behind commercial structures. Our role is bankable engineering and performance-so commercial models rest on reliable physical assets.",
      },
      {
        question: "What ongoing support do solar assets need?",
        answer:
          "Inverter health, soiling, string performance, and communications all drift over time. Maintenance and monitoring programmes protect yield and catch degradation before it erodes the business case.",
      },
    ],
    expertTitle: "Talk to our solar & hybrid energy team",
    expertDescription:
      "Share your load profile, tariff structure, and carbon targets. We will design solar-and storage where it earns its place-around the electrical realities of your facility.",
    discover: [
      {
        title: "Solar energy products",
        image: "/images/industry-solar.png",
        href: "/products/solar-energy",
        linkLabel: "View platforms",
      },
      {
        title: "Renewable integration solutions",
        image: "/images/industry-bess.png",
        href: "/solutions/renewable-integration",
        linkLabel: "Explore solutions",
      },
      {
        title: "Battery storage industry",
        image: "/images/contact-handshake.png",
        href: "/industries/battery-storage",
        linkLabel: "Learn more",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,
} as const;
