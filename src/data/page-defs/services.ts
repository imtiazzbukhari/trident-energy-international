import type { PageDefinition } from "@/data/pages-types";

export const servicePages = {
  services: {
    metaTitle: "Critical Power Services | Engineering to Lifecycle | Trident Energy",
    metaDescription:
      "Accountable engineering design, live-site installation, preventive maintenance, lifecycle programmes, and consulting for UPS, BESS, telecom power, and renewable-integrated facilities.",
    eyebrow: "Services",
    title: "Services that own the outcome, not the handoff",
    description:
      "Trident services bind design intent to commissioning proof and multi-year performance-so critical power programmes do not fracture across consultants, installers, and aftermarket vendors who never shared one architecture.",
    image: "/images/contact-handshake.png",
    body: [
      {
        title: "One accountability chain from design to day two",
        paragraphs: [
          "Trident services bind design intent to commissioning proof and multi-year performance so critical power programmes do not fracture across consultants, installers, and aftermarket vendors who never shared one architecture. Owners can engage a single chain or defined packages inside a broader EPC-interfaces stay explicit either way.",
          "Early engagement at concept or schematic stage prevents room sizes, redundancy topology, and cutover assumptions from hardening around the wrong risk model.",
        ],
      },
      {
        title: "Service lines matched to asset horizon",
        paragraphs: [
          "Engineering clarifies constructible packages; installation executes under live-load method statements; maintenance delivers hands-on readiness; consulting resolves decisions before capital hardens; lifecycle programmes govern verification and modernization across decades.",
          "Mixed fleets are supported after honest condition assessment-we state OEM-level depth we can deliver and boundaries we will not claim.",
        ],
      },
      {
        title: "Evidence operators and auditors can use",
        paragraphs: [
          "Test records, hold points, visit reports, and firmware baselines make uptime claims auditable. Service quality shows up as fewer cutover surprises and cleaner reviews-not as slide decks after the fact.",
        ],
      },
    ],
    portfolioTitle: "Service lines built for critical environments",
    portfolioIntro:
      "Five accountable lines cover the full asset horizon: engineering clarity, live-site installation, hands-on maintenance, independent consulting, and long-horizon lifecycle programmes.",
    portfolio: [
      {
        title: "Engineering & design",
        description:
          "Concept through detailed design for UPS, storage, telecom DC, solar hybrids, and critical distribution-constructible packages operators can actually run.",
        image: "/images/company-building.png",
        href: "/services/engineering",
      },
      {
        title: "Installation & delivery",
        description:
          "Installation, energization, and cutover discipline for occupied sites where method statements matter as much as the bill of materials.",
        image: "/images/contact-handshake.png",
        href: "/services/installation",
      },
      {
        title: "Maintenance & support",
        description:
          "Preventive and corrective visits, battery testing, UPS service, SLA response, thermal imaging, and spare-parts readiness for assets that cannot wait.",
        image: "/images/industry-ups.png",
        href: "/services/maintenance",
      },
      {
        title: "Consulting",
        description:
          "Independent guidance on topology choices, investment sequencing, and vendor accountability before capital locks into the wrong architecture.",
        image: "/images/contact-support.png",
        href: "/services/consulting",
      },
      {
        title: "Lifecycle programmes",
        description:
          "Multi-year verification, modernization roadmaps, and firmware governance that keep IST-era performance from drifting over decades.",
        image: "/images/contact-phone.png",
        href: "/services/lifecycle",
      },
    ],
    feature: {
      eyebrow: "Hands-on readiness",
      title: "Maintenance that keeps critical power serviceable",
      description:
        "Scheduled inspections, battery capacity tests, thermal surveys, and contracted SLA response keep UPS and storage fleets ready between capital events-not only after an unplanned transfer.",
      image: "/images/industry-ups.png",
      ctaLabel: "Explore maintenance services",
      ctaHref: "/services/maintenance",
    },
    applicationsTitle: "What owners measure when services work",
    applicationsIntro:
      "Service quality shows up as fewer surprises at cutover, cleaner audits, and decisions that survive board scrutiny-not as slide decks after the fact.",
    applications: [
      {
        title: "Availability that stays proven",
        description:
          "Test records, hold points, and escalation paths that make uptime claims auditable-not aspirational.",
        image: "/images/industry-ups.png",
        href: "/services/lifecycle",
      },
      {
        title: "Projects that respect live load",
        description:
          "Sequenced delivery with bypass and contingency plans so construction never becomes the outage you were trying to prevent.",
        image: "/images/hero-datacenter.png",
        href: "/services/installation",
      },
      {
        title: "Capital decisions with engineering teeth",
        description:
          "Consulting that turns options into executable single-line choices before procurement freezes the wrong path.",
        image: "/images/contact-support.png",
        href: "/services/consulting",
      },
    ],
    faqsTitle: "Services programme FAQs",
    faqsIntro:
      "What facilities, EPC, and operations leaders ask before committing to a multi-year service partner.",
    faqs: [
      {
        question: "Can Trident run design and delivery as one programme?",
        answer:
          "Yes. Many owners prefer a single accountable chain from schematic design through commissioning so design intent does not evaporate at the installer handoff. We can also work inside a broader EPC with clear interface packages when that model fits governance.",
      },
      {
        question: "Do you support fleets we did not originally supply?",
        answer:
          "Often yes-after a condition assessment and documentation review. Mixed fleets need honest scope: we will not claim OEM-level depth we cannot deliver, and we will say so before a contract is signed.",
      },
      {
        question: "How early should services engage on a capital project?",
        answer:
          "Ideally at concept or schematic stage, before room sizes, redundancy topology, and cutover assumptions harden. Late engagement can still rescue a design, but schedule and redesign risk rise sharply.",
      },
      {
        question: "What does a typical first engagement produce?",
        answer:
          "A scoped view of risks, preferred topology or delivery method, and the next engineering or site steps-enough clarity to brief boards and design teams without pretending detailed design is finished.",
      },
      {
        question: "How do lifecycle programmes differ from break-fix maintenance?",
        answer:
          "Break-fix reacts after failure. Lifecycle programmes schedule verification, battery and firmware governance, spare strategy, and modernization triggers so performance stays honest between events-not only after them. Day-to-day preventive and corrective maintenance sits in our dedicated maintenance line.",
      },
    ],
    expertTitle: "Talk to our service directors",
    expertDescription:
      "Share the site class, risk you cannot accept, and whether you need design, delivery, maintenance cover, lifecycle programmes, or independent consulting. We will recommend a service model that matches that risk.",
    discoverTitle: "Connect services to the wider platform",
    discover: [
      {
        title: "Products",
        image: "/images/industry-ups.png",
        href: "/products",
        linkLabel: "Browse platforms",
      },
      {
        title: "Solutions",
        image: "/images/hero-datacenter.png",
        href: "/solutions",
        linkLabel: "Architecture programmes",
      },
      {
        title: "Contact",
        image: "/images/contact-phone.png",
        href: "/contact",
        linkLabel: "Start a conversation",
      },
    ],
    ctaLabel: "Contact services",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "services/engineering": {
    metaTitle: "Engineering & Design for Critical Power | Trident Energy",
    metaDescription:
      "Concept-to-detail engineering for UPS, battery storage, telecom DC, solar hybrids, and critical distribution-single-lines, protection, and constructible packages.",
    eyebrow: "Services · Engineering & design",
    title: "Engineering that survives the field, not only the review",
    description:
      "Trident engineering turns availability targets into single-lines, room strategies, protection coordination, and constructible packages-so drawings, settings, and commissioning scripts share one design intent before steel and copper move.",
    image: "/images/company-building.png",
    body: [
      {
        title: "From availability targets to constructible packages",
        paragraphs: [
          "Engineering converts uptime goals into load studies, redundancy options, single-lines, layouts, cable schedules, and interface definitions that installation teams can execute. Protection coordination, transfer logic, and operating modes are documented so commissioning tests behaviour rather than guessing at it.",
          "Constructability-temporary power plans, access constraints, and as-built expectations-is built into design so field reality does not silently rewrite the architecture overnight.",
        ],
      },
      {
        title: "Codes, mixed platforms, and multi-site standards",
        paragraphs: [
          "Applicable standards are mapped early with transparent deviation management. We design around Trident platforms when they fit and engineer mixed systems when sites already hold committed assets-interface clarity outweighs forced brand uniformity.",
          "Fleet programmes use site classes and standard packages with local variants for grid strength, climate, and load class, so every post does not invent a new architecture.",
        ],
      },
      {
        title: "Commissioning-ready design outputs",
        paragraphs: [
          "When scoped, settings packs and test criteria travel with the drawings. Design without proof criteria is incomplete for critical power-IST and factory acceptance need executable intent, not concept narrative alone.",
        ],
      },
    ],
    portfolioTitle: "What engineering & design delivers",
    portfolioIntro:
      "Deliverables operators and EPCs can use under pressure: scoped studies, coordinated drawings, settings packs, and test criteria-not orphaned concept slides.",
    portfolio: [
      {
        title: "Load & topology studies",
        description:
          "Demand profiles, redundancy options, and concurrent-maintainability checks that lock the right architecture before equipment packages freeze.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "Detailed design packages",
        description:
          "Single-lines, layouts, cable schedules, and interface definitions aligned to UPS, BESS, telecom DC, PV, and critical boards as one system.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Protection & controls intent",
        description:
          "Selective coordination, transfer logic, and operating modes documented so commissioning teams test behaviour-not guess at it.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Constructability & handover",
        description:
          "Installation constraints, temporary power plans, and as-built expectations built into the design so field reality does not rewrite the architecture overnight.",
        image: "/images/contact-handshake.png",
      },
    ],
    feature: {
      eyebrow: "From paper to proof",
      title: "Design packages that installation teams can execute",
      description:
        "Engineering and installation share hold points, method assumptions, and test criteria-so the field team is not reverse-engineering intent from a PDF alone.",
      image: "/images/hero-datacenter.png",
      ctaLabel: "See installation services",
      ctaHref: "/services/installation",
    },
    applicationsTitle: "Where design depth pays for itself",
    applicationsIntro:
      "Different capital moments need different engineering emphasis-greenfield topology, brownfield densification, or fleet standardization.",
    applications: [
      {
        title: "Data centre campuses",
        description:
          "Phased hall growth with reserved pathways, modular UPS strategies, and IST-ready documentation.",
        image: "/images/industry-datacenter.png",
        href: "/solutions/data-centres",
      },
      {
        title: "Industrial modernization",
        description:
          "Power-quality and backup redesign that protects throughput while electrification loads climb.",
        image: "/images/company-building.png",
        href: "/solutions/industrial-power",
      },
      {
        title: "Telecom fleet standards",
        description:
          "Repeatable DC plant and hybrid energy packages for towers, core sites, and edge densification.",
        image: "/images/industry-telecom.png",
        href: "/solutions/telecom-networks",
      },
    ],
    faqsTitle: "Engineering & design FAQs",
    faqsIntro:
      "Questions owners and consultants ask when electrical decisions set decade-long risk.",
    faqs: [
      {
        question: "Do you design only Trident equipment?",
        answer:
          "We design around Trident platforms when they fit, and we engineer mixed systems when the site already has committed assets. Interface clarity matters more than forcing a single brand into every line.",
      },
      {
        question: "What stage should we engage Trident engineering?",
        answer:
          "Concept or schematic is ideal-before room volumes, bus ratings, and generator acceptance assumptions harden. We also rescue late designs when schedule pressure forces a second-pass topology review.",
      },
      {
        question: "How do you handle codes and local authority requirements?",
        answer:
          "By mapping applicable standards early, coordinating with local partners for authority submissions, and documenting deviations transparently. Critical sites cannot treat compliance as a punchlist afterthought.",
      },
      {
        question: "Will we receive commissioning-ready documentation?",
        answer:
          "Yes when scoped that way: settings packs, test criteria, and operating-mode definitions that IST or factory acceptance can execute. Design without proof criteria is incomplete for critical power.",
      },
      {
        question: "Can engineering support multi-site programmes?",
        answer:
          "Yes through site classes and standard packages-shared governance with local variants for grid strength, climate, and load class-so fleets do not invent a new architecture at every post.",
      },
    ],
    expertTitle: "Talk to our power systems engineers",
    expertDescription:
      "Bring load lists, single-lines, growth plans, and the availability target you must defend. We will outline the engineering scope and the decisions that must lock next.",
    discoverTitle: "Related engineering paths",
    discover: [
      {
        title: "Installation & delivery",
        image: "/images/contact-handshake.png",
        href: "/services/installation",
        linkLabel: "Execute the design",
      },
      {
        title: "Critical power products",
        image: "/images/industry-ups.png",
        href: "/products/critical-power",
        linkLabel: "Platform depth",
      },
      {
        title: "Consulting",
        image: "/images/contact-support.png",
        href: "/services/consulting",
        linkLabel: "Independent review",
      },
    ],
    ctaLabel: "Contact engineering",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "services/installation": {
    metaTitle: "Critical Power Installation & Delivery | Trident Energy",
    metaDescription:
      "Live-site installation, energization, and cutover programmes for UPS, storage, telecom power, and renewable hybrids-method statements for occupied critical facilities.",
    eyebrow: "Services · Installation",
    title: "Delivery that protects the load already online",
    description:
      "Trident installation installs and commissions critical power in occupied environments-sequenced cutovers, temporary power plans, and hold points that treat interruption as a design failure, not a scheduling inconvenience.",
    image: "/images/contact-handshake.png",
    body: [
      {
        title: "Method statements for occupied critical sites",
        paragraphs: [
          "Installation treats interruption as a design failure. Work packaging, LOTO strategy, and access controls match live halls, plants, and network sites-not generic construction templates. Hold points carry named authorities and abort criteria agreed before windows open.",
          "UPS frames, battery systems, DC plants, distribution, and hybrid interfaces are installed to design intent with interface punchlists that do not wait for final inspection to surface conflicts.",
        ],
      },
      {
        title: "Energization, cutover, and acceptance discipline",
        paragraphs: [
          "Staged transfers and bypass use preserve a known safe state if conditions change mid-window. Factory and site acceptance support proves behaviour under load-not only nameplate energization-when scoped into the delivery package.",
          "Incomplete design packages trigger constructability reviews before copper moves; field improvisation on critical power is how availability debt accumulates.",
        ],
      },
      {
        title: "Handover into maintenance and lifecycle",
        paragraphs: [
          "Commissioning records, spare lists, firmware baselines, and known issues transfer into day-two programmes so operations start with evidence rather than folklore. Delivery ends when knowledge is preserved, not when the last cable is landed.",
        ],
      },
    ],
    portfolioTitle: "What installation & delivery includes",
    portfolioIntro:
      "From method statements to as-builts: execution discipline that keeps construction, electrical, and operations aligned through every energization step.",
    portfolio: [
      {
        title: "Method & access planning",
        description:
          "Work packaging, LOTO strategy, and site-access controls matched to live halls, plants, and network sites-not generic construction templates.",
        image: "/images/company-building.png",
      },
      {
        title: "Installation & integration",
        description:
          "UPS frames, battery systems, DC plants, distribution, and hybrid interfaces installed to design intent with interface punchlists that do not wait for final inspection.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Energization & cutover",
        description:
          "Staged transfers, bypass use, and rollback criteria so each step has a known safe state if conditions change mid-window.",
        image: "/images/hero-datacenter.png",
      },
      {
        title: "Commissioning records",
        description:
          "Test sheets, settings captures, and handover packs that preserve knowledge for the teams who will run the plant for decades.",
        image: "/images/contact-phone.png",
      },
    ],
    feature: {
      eyebrow: "Occupied-site discipline",
      title: "Cutover windows designed for zero unplanned downtime",
      description:
        "We plan transfers as engineered events-with contingency load paths, clear abort criteria, and communication protocols operations can trust under pressure.",
      image: "/images/industry-datacenter.png",
      ctaLabel: "Connect to maintenance cover",
      ctaHref: "/services/maintenance",
    },
    applicationsTitle: "Delivery patterns we execute most",
    applicationsIntro:
      "Greenfield builds, brownfield densification, and fleet rollouts each demand different sequencing-and different failure modes to design around.",
    applications: [
      {
        title: "Hall and plant refreshes",
        description:
          "UPS and battery replacements behind live loads with temporary power and concurrent maintainability preserved.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "Storage & renewable tie-ins",
        description:
          "BESS and PV integration with protection and operating-mode proofs before energy assets touch critical buses.",
        image: "/images/industry-solar.png",
        href: "/solutions/renewable-integration",
      },
      {
        title: "Multi-site network programmes",
        description:
          "Repeatable tower and edge packages with remote-friendly commissioning and standardized punchlist language.",
        image: "/images/industry-telecom.png",
        href: "/industries/telecommunications",
      },
    ],
    faqsTitle: "Installation FAQs",
    faqsIntro:
      "What operations and project leads ask when the site cannot stop for construction.",
    faqs: [
      {
        question: "How do you manage work on live critical buses?",
        answer:
          "Through written method statements, verified temporary paths, hold points with named authorities, and abort criteria agreed before the window opens. We do not improvise transfers under live SLA pressure.",
      },
      {
        question: "Can Trident work under a principal EPC?",
        answer:
          "Yes. We commonly deliver critical-power packages inside a broader contract with clear interfaces for mechanical, structural, and fire systems-so accountability at commissioning is unambiguous.",
      },
      {
        question: "What if design packages arrive incomplete?",
        answer:
          "We flag gaps early with a constructability review. Prefer fixing drawings before copper moves; field improvisation on critical power is how availability debt accumulates.",
      },
      {
        question: "Do you provide factory and site acceptance testing support?",
        answer:
          "Yes when scoped-witnessing, scripts, and issue closure for UPS, batteries, and integrated systems so acceptance proves behaviour, not only nameplate energization.",
      },
      {
        question: "How does handover into maintenance and lifecycle work?",
        answer:
          "Commissioning records, spare lists, firmware baselines, and known issues transfer into maintenance and lifecycle programmes so day-two operations start with evidence-not folklore.",
      },
    ],
    expertTitle: "Talk to our delivery managers",
    expertDescription:
      "Share the site constraints, outage windows you can and cannot accept, and the systems in scope. We will propose a delivery method that protects live operations.",
    discoverTitle: "Before and after delivery",
    discover: [
      {
        title: "Engineering & design",
        image: "/images/company-building.png",
        href: "/services/engineering",
        linkLabel: "Lock the architecture",
      },
      {
        title: "Maintenance & support",
        image: "/images/industry-ups.png",
        href: "/services/maintenance",
        linkLabel: "Keep assets ready",
      },
      {
        title: "All services",
        image: "/images/contact-handshake.png",
        href: "/services",
        linkLabel: "Service overview",
      },
    ],
    ctaLabel: "Contact delivery team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "services/maintenance": {
    metaTitle: "Critical Power Maintenance & Support | Trident Energy",
    metaDescription:
      "Preventive and corrective maintenance for UPS, batteries, and critical power-SLA programmes, thermal imaging, firmware updates, battery testing, and spare-parts logistics.",
    eyebrow: "Services · Maintenance",
    title: "Field maintenance that keeps autonomy real",
    description:
      "Trident maintenance puts technicians on the kit that protects your load-preventive and corrective visits, battery capacity and impedance testing, UPS service, thermal imaging, firmware updates, and spare-parts programmes with contracted SLA response when minutes matter.",
    image: "/images/industry-ups.png",
    body: [
      {
        title: "Hands-on readiness for UPS and battery fleets",
        paragraphs: [
          "Maintenance programmes put technicians on the kit that protects load-preventive inspections, corrective work orders closed against measured defects, battery capacity and impedance testing, UPS service for fans and capacitors, and thermal surveys of busbars and terminations.",
          "Firmware windows use baselines, agreed change windows, and rollback criteria so updates never become silent outages. This layer is distinct from multi-year lifecycle strategy: it is the operational service that keeps autonomy real week to week.",
        ],
      },
      {
        title: "SLA response backed by spare logistics",
        paragraphs: [
          "Contracted response minutes only matter when critical boards, fans, or battery modules are already staged. Tiered remote triage and on-site windows are paired with kit lists per site class so SLA clocks are meaningful under pressure.",
          "Enterprise UPS rooms, industrial plants, and telecom DC fleets scale visit cadence and stocking differently; programmes are shaped to site class rather than a one-size checklist.",
        ],
      },
      {
        title: "Honest scope on mixed-vendor estates",
        paragraphs: [
          "After condition and documentation assessment, we state which platforms receive full-depth support versus limited corrective scope. Contracts stay honest so operators know where OEM-equivalent depth ends.",
        ],
      },
    ],
    portfolioTitle: "What maintenance & support covers",
    portfolioIntro:
      "Operational readiness work distinct from multi-year lifecycle strategy: scheduled service, fault response, parts logistics, and evidence packs operations can act on the same week.",
    portfolio: [
      {
        title: "Preventive & corrective visits",
        description:
          "Planned inspections, cleaning, torque and connection checks, and corrective work orders closed against measured defects-not open tickets that age into risk.",
        image: "/images/company-building.png",
      },
      {
        title: "Battery testing & UPS service",
        description:
          "Capacity and impedance testing, string balancing reviews, and UPS maintenance for fans, capacitors, filters, and bypass health against autonomy targets.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Thermal imaging & firmware",
        description:
          "Infrared surveys of busbars, breakers, and terminations plus controlled firmware windows with baselines and rollback so updates never become silent outages.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "SLA programmes & spare parts",
        description:
          "Tiered remote triage and on-site response with stocked critical spares, kit lists per site class, and logistics that make contracted minutes meaningful.",
        image: "/images/contact-phone.png",
      },
    ],
    feature: {
      eyebrow: "Contracted readiness",
      title: "SLA response backed by parts, not promises",
      description:
        "Response clocks only matter when the right board, fan, or battery module is already staged. Our programmes pair call-out tiers with spare strategy for UPS and storage fleets.",
      image: "/images/hero-datacenter.png",
      ctaLabel: "Discuss maintenance SLAs",
      ctaHref: "/contact",
    },
    applicationsTitle: "Where maintenance programmes earn their keep",
    applicationsIntro:
      "Single halls and multi-site fleets both need visit discipline-but spare stocking and remote triage models scale differently when edge nodes outnumber campuses.",
    applications: [
      {
        title: "Enterprise & colo UPS rooms",
        description:
          "Quarterly and annual service windows aligned to maintenance bypass, concurrent paths, and battery runtime proofs operations can show auditors.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "Industrial critical power plants",
        description:
          "Corrective response and thermal surveys that protect throughput when a single transfer can stop a production line.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
      {
        title: "Telecom DC and hybrid sites",
        description:
          "Battery and rectifier service with remote-friendly reporting across towers, CO, and edge densification fleets.",
        image: "/images/industry-telecom.png",
        href: "/industries/telecommunications",
      },
    ],
    faqsTitle: "Maintenance & support FAQs",
    faqsIntro:
      "What facilities and operations leads ask before locking preventive cover and SLA tiers.",
    faqs: [
      {
        question: "How is maintenance different from lifecycle programmes?",
        answer:
          "Maintenance is the hands-on service layer-visits, tests, corrective work, thermal surveys, firmware windows, and spare logistics. Lifecycle programmes add multi-year modernization roadmaps, obsolescence tracking, and portfolio governance. Most owners run both; they answer different questions.",
      },
      {
        question: "What battery tests do you perform?",
        answer:
          "Chemistry-appropriate impedance or conductance screening, capacity discharge where the site allows, string voltage balance reviews, and replacement recommendations tied to autonomy targets-not calendar myths alone.",
      },
      {
        question: "Can SLA tiers include after-hours response?",
        answer:
          "Yes. We define remote triage first, then on-site windows with named escalation and spare commitments. Without staged parts, aggressive response times are theatre.",
      },
      {
        question: "Do you maintain mixed-vendor UPS fleets?",
        answer:
          "Often, after a condition and documentation assessment. We state which platforms we support at full depth versus limited corrective scope so contracts stay honest.",
      },
      {
        question: "How are firmware updates controlled?",
        answer:
          "Through baselines, change windows agreed with operations, rollback criteria, and post-update verification. Firmware is treated as a controlled event-not a casual field habit.",
      },
    ],
    expertTitle: "Talk to our maintenance operations leads",
    expertDescription:
      "Share installed UPS and battery assets, current visit cadence, spare gaps, and the SLA pressure you face. We will outline a preventive and corrective programme that fits the site class.",
    discoverTitle: "Adjacent service paths",
    discover: [
      {
        title: "Lifecycle programmes",
        image: "/images/contact-phone.png",
        href: "/services/lifecycle",
        linkLabel: "Long-horizon cover",
      },
      {
        title: "UPS systems",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
        linkLabel: "Platform options",
      },
      {
        title: "Installation & delivery",
        image: "/images/contact-handshake.png",
        href: "/services/installation",
        linkLabel: "Commission cleanly",
      },
    ],
    ctaLabel: "Request maintenance review",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "services/lifecycle": {
    metaTitle: "Lifecycle Services for Critical Power | Trident Energy",
    metaDescription:
      "Multi-year maintenance governance, battery health strategy, firmware governance, and modernization programmes that keep UPS, BESS, and telecom power performing after commissioning.",
    eyebrow: "Services · Lifecycle",
    title: "Performance that stays honest after IST",
    description:
      "Trident lifecycle programmes keep critical power verifiable for decades-scheduled verification frameworks, battery and firmware discipline, event response governance, and modernization triggers so availability claims do not quietly expire between audits.",
    image: "/images/contact-phone.png",
    body: [
      {
        title: "Verification that outlasts product cycles",
        paragraphs: [
          "Lifecycle programmes keep critical power verifiable for decades through inspection intervals, condition-data frameworks, and predictive triggers that catch drift before unplanned transfers. Battery health governance aligns runtime validation and replacement planning to autonomy targets-not calendar myths.",
          "Firmware and settings control establish fleet baselines and change-window policy so unauthorized updates cannot become the outage nobody approved.",
        ],
      },
      {
        title: "Modernization roadmaps and audit-ready evidence",
        paragraphs: [
          "Obsolescence tracking, capacity growth options, and mid-life refresh plans protect capital while closing real risk. Refresh is recommended when maintainability or parts exposure outweighs continued support-not on vendor marketing calendars.",
          "Visit reports, test results, firmware baselines, and corrective actions are packaged for compliance and insurance stakeholders without translating tribal knowledge.",
        ],
      },
      {
        title: "Governance across campuses and fleets",
        paragraphs: [
          "Single halls and multi-thousand-node networks both benefit, but governance differs. Day-to-day SLA execution may run through maintenance under a lifecycle framework that owns the multi-year plan, spare strategy, and modernization triggers.",
        ],
      },
    ],
    portfolioTitle: "Lifecycle programme pillars",
    portfolioIntro:
      "Coverage designed for assets that must outlast product cycles: verification strategy, response governance, spares policy, and planned refresh-not reactive tickets alone.",
    portfolio: [
      {
        title: "Preventive & predictive programmes",
        description:
          "Inspection intervals, condition-data frameworks, and predictive triggers that catch drift before it becomes an unplanned transfer-governed across the asset horizon.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Battery health governance",
        description:
          "Runtime validation policy, chemistry-appropriate monitoring standards, and replacement planning aligned to autonomy targets-not calendar myths.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Firmware & settings control",
        description:
          "Fleet baselines, change-window policy, and rollback discipline so updates never become the silent outage nobody authorized.",
        image: "/images/industry-telecom.png",
      },
      {
        title: "Modernization roadmaps",
        description:
          "Obsolescence tracking, capacity growth options, and mid-life refresh plans that protect capital while closing real risk.",
        image: "/images/hero-datacenter.png",
      },
    ],
    feature: {
      eyebrow: "Day-two accountability",
      title: "From warranty transition to decade-long cover",
      description:
        "Lifecycle starts when project teams leave-with spare strategy, escalation paths, and evidence packages operations can defend to auditors and insurers. Day-to-day visits live in our maintenance line; lifecycle owns the multi-year plan.",
      image: "/images/industry-datacenter.png",
      ctaLabel: "Talk about coverage models",
      ctaHref: "/contact",
    },
    applicationsTitle: "Where lifecycle programmes change outcomes",
    applicationsIntro:
      "Single sites and fleets both benefit-but the governance model differs when you manage one campus versus thousands of edge nodes.",
    applications: [
      {
        title: "Hyperscale & enterprise halls",
        description:
          "UPS and battery programmes synchronized to SLA windows, concurrent maintenance, and IST-era baselines.",
        image: "/images/industry-datacenter.png",
        href: "/industries/data-centres",
      },
      {
        title: "Industrial continuity plants",
        description:
          "Power-quality and backup fleets maintained against throughput risk and electrification growth.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
      {
        title: "Telecom network fleets",
        description:
          "Remote-first health checks and standardized site visits across towers, CO, and edge densification.",
        image: "/images/industry-telecom.png",
        href: "/industries/telecommunications",
      },
    ],
    faqsTitle: "Lifecycle services FAQs",
    faqsIntro:
      "What operations and risk leaders ask when multi-year cover has to survive audits.",
    faqs: [
      {
        question: "How is lifecycle different from OEM warranty?",
        answer:
          "Warranty covers defined defects for a period. Lifecycle covers ongoing verification, response governance, and modernization so the system keeps meeting the availability argument years after the warranty clock stops.",
      },
      {
        question: "Can you cover mixed vendor fleets?",
        answer:
          "Often, after assessment. We define which assets we can support at OEM-equivalent depth versus advisory-only, and we document that boundary in the programme so expectations stay clean.",
      },
      {
        question: "What response times can programmes include?",
        answer:
          "Contracted tiers matched to site criticality-remote triage first, then on-site windows with spare strategies that make those windows meaningful. Day-to-day SLA execution is delivered through our maintenance line under the lifecycle framework.",
      },
      {
        question: "How do you decide when to modernize versus maintain?",
        answer:
          "Using condition data, obsolescence risk, capacity growth, and total cost of continued support. We recommend refresh when maintainability or parts risk outweighs capital-not on vendor marketing calendars alone.",
      },
      {
        question: "Will we receive audit-ready records?",
        answer:
          "Yes: visit reports, test results, firmware baselines, and corrective actions in a form compliance and insurance stakeholders can review without translating tribal knowledge.",
      },
    ],
    expertTitle: "Talk to our lifecycle operations leads",
    expertDescription:
      "Describe installed assets, SLA pressure, and the gaps in your current cover. We will outline a programme shape-verification, response, and modernization-that fits the risk.",
    discoverTitle: "Keep the chain intact",
    discover: [
      {
        title: "Maintenance & support",
        image: "/images/industry-ups.png",
        href: "/services/maintenance",
        linkLabel: "Hands-on readiness",
      },
      {
        title: "UPS systems",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
        linkLabel: "Platform options",
      },
      {
        title: "Insights & results",
        image: "/images/industry-datacenter.png",
        href: "/insights/results",
        linkLabel: "Performance outcomes",
      },
    ],
    ctaLabel: "Request lifecycle review",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "services/consulting": {
    metaTitle: "Critical Power Consulting | Trident Energy",
    metaDescription:
      "Independent consulting on UPS topology, storage economics, renewable integration risk, and investment sequencing for mission-critical and industrial power programmes.",
    eyebrow: "Services · Consulting",
    title: "Independent clarity before capital hardens",
    description:
      "Trident consulting helps owners and boards choose architectures under uncertainty-topology trade-offs, vendor accountability, storage and renewable boundaries, and investment sequencing that survives engineering and financial scrutiny.",
    image: "/images/contact-support.png",
    body: [
      {
        title: "Decision support before capital hardens",
        paragraphs: [
          "Consulting engagements resolve topology trade-offs, storage economics, renewable boundaries, and vendor accountability while options remain open. Studies end with a preferred path, residual risks, and the next engineering step-not a library of unowned alternatives.",
          "Recommendations prioritize architecture fit. Where Trident platforms are appropriate we say so; where they are not, we document the rationale that protects availability.",
        ],
      },
      {
        title: "Option studies, bid assurance, and portfolio standards",
        paragraphs: [
          "Architecture comparisons weigh redundancy, white space, and growth envelopes. Storage studies separate peak, backup, and firming value streams so BESS is not sold on a single spreadsheet myth. Bid evaluation forces vendors to answer the availability argument, not only unit price.",
          "Multi-site standardization defines site classes and shared governance without forcing identical BOMs onto unlike loads-essential for network and campus portfolios.",
        ],
      },
      {
        title: "From board brief to executable engineering",
        paragraphs: [
          "Many clients convert the preferred option into detailed design with team continuity; others carry the report to their consultant of record. Either model works when interfaces and decision gates stay clear and timelines match the FID or RFP clock.",
        ],
      },
    ],
    portfolioTitle: "Consulting engagements that change decisions",
    portfolioIntro:
      "Short, high-consequence studies with recommendations executives can act on-and engineers can defend-before procurement locks the wrong path.",
    portfolio: [
      {
        title: "Architecture option studies",
        description:
          "Compare redundancy topologies, UPS classes, and distribution strategies against availability targets, white space, and growth envelopes.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "Storage & hybrid economics",
        description:
          "Separate peak, backup, and renewable-firming value streams so BESS decisions are not sold on a single spreadsheet myth.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Vendor & programme assurance",
        description:
          "Independent review of bids, interfaces, and commissioning plans so accountability is clear before contracts multiply.",
        image: "/images/contact-handshake.png",
      },
      {
        title: "Portfolio standardization",
        description:
          "Site classes and standards for multi-campus or network fleets-shared governance without forcing identical BOMs onto unlike loads.",
        image: "/images/industry-telecom.png",
      },
    ],
    feature: {
      eyebrow: "Decision support",
      title: "From board brief to executable next engineering step",
      description:
        "Consulting ends with a preferred path, residual risks, and the engineering or delivery work that must follow-not a library of options with no owner.",
      image: "/images/company-building.png",
      ctaLabel: "Engage engineering next",
      ctaHref: "/services/engineering",
    },
    applicationsTitle: "When consulting is the right first move",
    applicationsIntro:
      "Use consulting when capital, politics, or technical uncertainty make a premature equipment purchase the most expensive mistake available.",
    applications: [
      {
        title: "Pre-FID campus programmes",
        description:
          "Clarify topology and phased investment before FID so later halls inherit a proven electrical pattern.",
        image: "/images/hero-datacenter.png",
        href: "/solutions/data-centres",
      },
      {
        title: "Mid-life risk reviews",
        description:
          "Reassess aging UPS, batteries, and distribution against today's density and SLA reality.",
        image: "/images/industry-ups.png",
        href: "/services/lifecycle",
      },
      {
        title: "Renewable boundary design",
        description:
          "Define how PV and storage interact with critical buses without undermining IST assumptions.",
        image: "/images/industry-solar.png",
        href: "/solutions/renewable-integration",
      },
    ],
    faqsTitle: "Consulting FAQs",
    faqsIntro:
      "What executives and engineering leads ask before commissioning an independent review.",
    faqs: [
      {
        question: "Is consulting independent of Trident product sales?",
        answer:
          "Consulting recommendations prioritize architecture fit and risk. Where Trident platforms are appropriate we say so; where they are not, we recommend the path that protects availability-and we document the rationale either way. Advisory work inside these engagements stays decision-led, not catalogue-led.",
      },
      {
        question: "How long does a typical consulting engagement take?",
        answer:
          "Most decision-support studies run weeks, not quarters-scoped to the decision gate. Portfolio standardization programmes run longer because governance and site classes need stakeholder alignment.",
      },
      {
        question: "What inputs do you need to start?",
        answer:
          "Single-lines or schematics, load and growth assumptions, outage history if available, and the constraints that are non-negotiable-SLA, white space, capital envelope, and compliance drivers.",
      },
      {
        question: "Can consulting feed directly into Trident engineering?",
        answer:
          "Yes. Many clients convert the preferred option into a detailed design package with the same team continuity. Others take our report to their consultant of record; either model works when interfaces stay clear.",
      },
      {
        question: "Do you support RFP and bid evaluation?",
        answer:
          "Yes-scoring criteria, interface checklists, and commissioning requirements that force vendors to answer the availability argument, not only the unit price.",
      },
    ],
    expertTitle: "Talk to our consulting principals",
    expertDescription:
      "Tell us the decision you must make, the date it must be made by, and the risks you cannot accept. We will propose a study scope that produces an executable recommendation.",
    discoverTitle: "From advice to action",
    discover: [
      {
        title: "Engineering & design",
        image: "/images/company-building.png",
        href: "/services/engineering",
        linkLabel: "Detail the path",
      },
      {
        title: "Solutions",
        image: "/images/hero-datacenter.png",
        href: "/solutions",
        linkLabel: "Architecture domains",
      },
      {
        title: "Insights",
        image: "/images/industry-datacenter.png",
        href: "/insights",
        linkLabel: "Thought leadership",
      },
    ],
    ctaLabel: "Request consulting scoping",
    ctaHref: "/contact",
  } satisfies PageDefinition,
} as const;
