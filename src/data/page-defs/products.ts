import type { PageDefinition } from "@/data/pages-types";

export const productPages = {
  products: {
    metaTitle: "Power Products | UPS, Storage, Telecom & Solar | Trident Energy",
    metaDescription:
      "Specify modular UPS, battery energy storage, telecom DC power, industrial solar, and critical power platforms engineered for data centres, networks, and industrial campuses.",
    eyebrow: "Products",
    title: "Engineered power platforms for continuous operations",
    description:
      "Trident product lines are specified as systems-selected for topology, thermal reality, growth path, and the true cost of interruption-not as catalogue SKUs bolted onto an incomplete single-line.",
    image: "/images/industry-ups.png",
    body: [
      {
        title: "Platform selection as systems engineering",
        paragraphs: [
          "Trident product families are specified against topology, thermal envelopes, growth path, and the true cost of interruption-not as isolated catalogue SKUs. UPS, BESS, telecom DC, solar, and critical distribution are shortlisted only after the single-line role of each block is clear.",
          "Selection workshops with owners and consultants freeze redundancy doctrine, chemistry strategy, and maintainability expectations before capital locks into frames that cannot be serviced under live load.",
        ],
      },
      {
        title: "Coordination across the electrical chain",
        paragraphs: [
          "A strong UPS undermined by weak distribution or opaque monitoring is not a resilient product choice-it is a latent outage. We insist on coordinated bypass philosophy, protection intent, and operator-ready telemetry so platforms reinforce each other from source to load.",
          "Where renewables or storage join the campus, operating modes are written into the product recommendation so hybrid behaviour never becomes an aftermarket improvisation.",
        ],
      },
      {
        title: "Lifecycle readiness from day one",
        paragraphs: [
          "Spare policy, firmware baselines, and service access are treated as specification criteria. Products that cannot be maintained without exposing protected loads fail the Trident shortlist regardless of brochure efficiency.",
        ],
      },
    ],
    portfolioTitle: "Critical power product families",
    portfolioIntro:
      "Five platform families cover the electrical chain from protected AC loads to DC telecom plants, behind-the-meter storage, and bankable on-site generation-each designed for maintainability under live load.",
    portfolio: [
      {
        title: "UPS systems",
        description:
          "Modular and enterprise uninterruptible power with hot-swap growth, high-efficiency operating modes, and battery strategies sized to ride-through and white-space constraints.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "Battery energy storage",
        description:
          "Facility and hybrid BESS platforms that shave peaks, firm renewables, and extend autonomy beyond traditional UPS windows without introducing new failure modes.",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
      },
      {
        title: "Telecom power",
        description:
          "Outdoor and indoor DC plants for towers, central offices, and edge sites-standardized for fleet rollout, remote telemetry, and hybrid energy on weak grids.",
        image: "/images/industry-telecom.png",
        href: "/products/telecom-power",
      },
      {
        title: "Solar energy",
        description:
          "Industrial PV and hybrid packages engineered around structural limits, interconnection, and the critical power architectures already protecting your loads.",
        image: "/images/industry-solar.png",
        href: "/products/solar-energy",
      },
    ],
    feature: {
      eyebrow: "System coordination",
      title: "Critical power that scales with campus growth",
      description:
        "Coordinate UPS, distribution, storage, and controls as one accountable architecture-so capacity adds, bypass maintenance, and renewable tie-ins never become the outage that was supposed to be impossible.",
      image: "/images/industry-datacenter.png",
      ctaLabel: "Explore critical power",
      ctaHref: "/products/critical-power",
    },
    applicationsTitle: "Specified where downtime has a price tag",
    applicationsIntro:
      "Product selection starts with operating context: density and IST for data halls, fleet logistics for telecom, process continuity for manufacturing, and clinical continuity for healthcare.",
    applications: [
      {
        title: "Hyperscale & enterprise data centres",
        description:
          "High-density UPS, lithium or VRLA strategies, and electrical paths aligned to Tier objectives and phased hall releases.",
        image: "/images/industry-datacenter.png",
        href: "/industries/data-centres",
      },
      {
        title: "National telecom networks",
        description:
          "Repeatable tower and edge power kits with hybrid options that keep voice and data services online across thousands of sites.",
        image: "/images/industry-telecom.png",
        href: "/industries/telecommunications",
      },
      {
        title: "Industrial & process campuses",
        description:
          "Power quality, backup depth, and storage that protect throughput while supporting electrification and on-site generation.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
    ],
    faqsTitle: "Product selection questions",
    faqsIntro:
      "Owners, consultants, and EPCs ask these questions when building a shortlist that will survive engineering, finance, and operations review.",
    faqs: [
      {
        question: "How should we choose between modular and monolithic UPS?",
        answer:
          "Modular platforms win when you expect phased capacity growth, need hot-swap service with minimal protected-load risk, or want to right-size capital to hall releases. Monolithic or larger frame systems can still be right for fixed loads, tight footprints with clear spare strategy, or operator preferences already standardized across a portfolio. We size both against redundancy (N+1 / 2N), bypass philosophy, and maintenance windows-not marketing density alone.",
      },
      {
        question: "When does battery energy storage belong beside a UPS?",
        answer:
          "When ride-through needs exceed practical UPS battery windows, when demand charges or load-shifting create a clear economic case, or when on-site solar must be firmed without compromising protected loads. Hybrid UPS + BESS only works when controls, protection, and operating modes are designed together-storage must never become a silent single point of failure.",
      },
      {
        question: "Can telecom power and data-centre UPS share one programme?",
        answer:
          "They share engineering discipline and lifecycle services, but the plant topologies differ: −48 V DC fleets versus AC UPS chains. Many operators run both-edge compute and radio sites on DC, core facilities and data halls on UPS. We help define standards per site class so BOMs, spares, and monitoring stay coherent across the estate.",
      },
      {
        question: "How do you keep industrial solar from disrupting critical loads?",
        answer:
          "Through interconnection studies, protection coordination, and clear operating modes that define what PV and BESS may do during grid events, UPS transfers, and generator runs. Renewables are integrated into the single-line and EMS-not paralleled casually onto a bus that feeds protected equipment.",
      },
      {
        question: "What information do you need for an initial product recommendation?",
        answer:
          "Load lists or demand profiles, single-line or site one-line, redundancy and runtime targets, growth plan, ambient and space constraints, and any utility tariff or renewable goals. With that, we can shortlist topologies and chemistries and flag where a concept study is warranted before capital is locked.",
      },
    ],
    expertTitle: "Talk to our product specialists",
    expertDescription:
      "Share your load profile, growth plan, and uptime targets. We will help you select the right UPS, storage, telecom, or solar platform-and the services that keep it performing after handover.",
    discoverTitle: "Continue exploring",
    discover: [
      {
        title: "Integrated solutions",
        image: "/images/hero-datacenter.png",
        href: "/solutions",
        linkLabel: "Explore solutions",
      },
      {
        title: "Lifecycle services",
        image: "/images/contact-handshake.png",
        href: "/services/lifecycle",
        linkLabel: "View services",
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

  "products/ups-systems": {
    metaTitle: "Modular & Enterprise UPS Systems | Trident Energy International",
    metaDescription:
      "Specify modular, enterprise, and high-density UPS architectures with lithium or VRLA strategies for data centres, healthcare, and industrial critical loads.",
    eyebrow: "Products · UPS",
    title: "Uninterruptible power built for live critical loads",
    description:
      "Trident UPS platforms deliver clean, continuous AC power with topologies, efficiency modes, and service models matched to hyperscale halls, enterprise campuses, and process environments that treat interruption as unacceptable.",
    image: "/images/industry-ups.png",
    body: [
      {
        title: "Topology, modules, and bypass philosophy",
        paragraphs: [
          "Modular UPS platforms earn their place when phased hall growth, hot-swap service, and right-sized capital matter; enterprise frames remain appropriate for fixed loads and standardized operator workflows. Trident sizes both against N+1 or 2N path independence-not module marketing density alone.",
          "Static and maintenance bypass behaviour is defined with distribution coordination so planned work never becomes the outage that was supposed to be impossible. True 2N requires electrical segregation through boards and batteries, not merely two frames sharing a vulnerability.",
        ],
      },
      {
        title: "Battery chemistry and cutover method",
        paragraphs: [
          "Lithium and VRLA strategies are chosen for footprint, cycle life, thermal design, fire case, and total cost of ownership. Runtime covers generator acceptance plus margin-not arbitrary marketing minutes-and BESS extension is considered only when hierarchy is explicit.",
          "Live cutovers succeed through method statements that freeze load priorities, validate bypass capacity, and define abort criteria. Improvisation on the floor is rejected as an acceptance strategy.",
        ],
      },
      {
        title: "Efficiency modes under real disturbance history",
        paragraphs: [
          "Eco or high-efficiency modes can deliver energy savings when transfer behaviour is proven for the site’s load mix and utility quality. Double-conversion remains default where waveform sensitivity or contractual availability leave no tolerance-mode policy follows disturbance data, not energy marketing.",
        ],
      },
    ],
    portfolioTitle: "UPS architectures we engineer",
    portfolioIntro:
      "Select form factor and redundancy to match white space, maintenance doctrine, and growth-without locking the facility into a dead-end frame or an unserviceable battery room.",
    portfolio: [
      {
        title: "Modular UPS",
        description:
          "Hot-swappable power modules that grow with hall releases and allow module-level service while the protected bus stays online-ideal for phased data-centre expansion.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Enterprise UPS frames",
        description:
          "Proven high-efficiency platforms for corporate, healthcare, and finance facilities that need clear operator workflows, documented transfers, and multi-year spare strategies.",
        image: "/images/company-building.png",
      },
      {
        title: "High-density designs",
        description:
          "Elevated kW per footprint to free white space for IT or process equipment while supporting rising rack and line loads without premature room rebuilds.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "Lithium & VRLA strategies",
        description:
          "Chemistry, runtime, and thermal packages chosen for cycle life, footprint, fire strategy, and total cost of ownership-not a single default battery SKU.",
        image: "/images/industry-bess.png",
      },
    ],
    feature: {
      eyebrow: "Topology & bypass",
      title: "From single UPS rooms to 2N campus chains",
      description:
        "We help owners and EPCs define N+1 or 2N paths, static and maintenance bypass behaviour, and distribution coordination so planned work never becomes the outage root cause.",
      image: "/images/industry-datacenter.png",
      ctaLabel: "Explore critical power",
      ctaHref: "/products/critical-power",
    },
    applicationsTitle: "Where UPS specification is non-negotiable",
    applicationsIntro:
      "UPS is the heart of a critical power chain. These environments are where Trident systems are most often engineered into the single-line.",
    applications: [
      {
        title: "Hyperscale & enterprise data centres",
        description:
          "Ride-through, eco or double-conversion modes, and modular growth aligned to Tier targets and IST programmes.",
        image: "/images/industry-datacenter.png",
        href: "/solutions/data-centres",
      },
      {
        title: "Healthcare & life sciences",
        description:
          "Clean transfer behaviour and documentation that support clinical continuity and facility compliance programmes.",
        image: "/images/contact-support.png",
        href: "/industries/healthcare",
      },
      {
        title: "Process & manufacturing plants",
        description:
          "Sag and outage protection for sensitive lines where a short disturbance scrapes product and stops entire shifts.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
    ],
    faqsTitle: "UPS engineering FAQs",
    faqsIntro:
      "Practical answers for consultants and operators sizing modules, batteries, and cutover strategy.",
    faqs: [
      {
        question: "What runtime should we design into the UPS battery?",
        answer:
          "Runtime should cover the gap until generators are ready and stable, plus margin for start failures and sequential loading-not an arbitrary marketing minute count. For many data halls that means bridging to genset acceptance; for healthcare it may include code-driven emergency durations; for process lines it may mean finishing a controlled stop. We size autonomy against generator start reliability, load steps, and whether BESS will extend the window.",
      },
      {
        question: "When is lithium preferable to VRLA behind a UPS?",
        answer:
          "Lithium often wins on footprint, cycle life, and predictable state-of-health telemetry when thermal management and fire strategy are designed in. VRLA remains appropriate where capital, ambient conditions, or existing room infrastructure favour flooded or sealed lead-acid with a clear replacement cycle. The decision is TCO plus safety case, not chemistry fashion.",
      },
      {
        question: "How do you cut over UPS systems on a live site?",
        answer:
          "Through method statements that freeze load priorities, validate bypass capacity, stage temporary or parallel paths where needed, and define abort criteria. Live cutovers succeed when electrical, controls, and operations rehearse the sequence-not when equipment arrives and the team improvises on the floor.",
      },
      {
        question: "What efficiency mode is safe for critical loads?",
        answer:
          "High-efficiency or eco modes can deliver meaningful energy savings when transfer behaviour under disturbance is proven for your load mix and utility quality. Double-conversion remains the default where waveform sensitivity, transfer risk, or contractual availability leave no tolerance. We recommend mode policy only after reviewing disturbance history and transfer test data.",
      },
      {
        question: "Can modular UPS support a true 2N architecture?",
        answer:
          "Yes-when A and B paths are electrically independent through distribution and each path has its own module set, batteries, and bypass strategy. Modular does not automatically equal redundant; topology and physical segregation still define availability.",
      },
    ],
    expertTitle: "Talk to our UPS experts",
    expertDescription:
      "Need help sizing modules, selecting battery chemistry, or planning a live cutover? Our engineers work with owners, consultants, and EPCs from concept through commissioning.",
    discoverTitle: "Related capabilities",
    discover: [
      {
        title: "Battery energy storage",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
        linkLabel: "Extend autonomy",
      },
      {
        title: "Lifecycle services",
        image: "/images/contact-handshake.png",
        href: "/services/lifecycle",
        linkLabel: "Protect performance",
      },
      {
        title: "Data centre solutions",
        image: "/images/industry-datacenter.png",
        href: "/solutions/data-centres",
        linkLabel: "See architectures",
      },
    ],
    ctaLabel: "Contact UPS specialists",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "products/battery-energy-storage": {
    metaTitle: "Battery Energy Storage Systems (BESS) | Trident Energy",
    metaDescription:
      "Deploy behind-the-meter and hybrid battery energy storage for peak management, renewable firming, and deeper backup-engineered with controls, safety, and UPS coordination.",
    eyebrow: "Products · Storage",
    title: "Battery storage that earns its place on the single-line",
    description:
      "Trident BESS platforms stabilize facility power, cut peak demand, firm on-site renewables, and reinforce backup strategies-with EMS behaviour, thermal management, and protection treated as first-class design requirements.",
    image: "/images/industry-bess.png",
    body: [
      {
        title: "Sizing power and energy to duty",
        paragraphs: [
          "Peak-shaving sizes to tariff intervals and load shapes; backup sizes to critical-load autonomy and recharge assumptions. Trident separates these duties in concept studies so dual-use designs carry explicit SOC reserves and priority rules rather than spreadsheet optimism.",
          "Interval demand data, single-lines, UPS/generator inventory, and tariff structures feed models that recommend power/energy ratios worth taking to detailed design-before enclosure or chemistry fashion decides the project.",
        ],
      },
      {
        title: "EMS, safety case, and hybrid coexistence",
        paragraphs: [
          "Energy management modes define what storage may do during UPS transfer, generator operation, and islanded states. Ambiguous paralleling is the common failure mode of hybrid projects; explicit hierarchy is the remedy.",
          "Chemistry-specific thermal runaway strategy, detection/suppression interfaces, and AHJ coordination are engineering deliverables. Containerized packages accelerate deployment only when civil, interconnection, and fire strategy still govern the real schedule.",
        ],
      },
      {
        title: "Performance verification after energization",
        paragraphs: [
          "Commissioning and monitoring prove yield to tariff and resilience targets alike. Lifecycle programmes track capacity health so the business case that justified BESS remains measurable as the asset ages.",
        ],
      },
    ],
    portfolioTitle: "Storage platforms by duty",
    portfolioIntro:
      "Whether the priority is tariff economics, renewable firming, or deeper backup, each configuration is engineered for operability and for coexistence with UPS-protected loads.",
    portfolio: [
      {
        title: "Behind-the-meter BESS",
        description:
          "Facility-scale storage that reduces demand charges, enables load shifting, and strengthens on-site resilience under clear tariff and operating rules.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Hybrid UPS + storage",
        description:
          "Architectures that extend ride-through and coordinate charge/discharge with existing uninterruptible power so protected buses stay deterministic under stress.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Renewable firming",
        description:
          "Smooth PV output, manage ramps, and improve bankability of hybrid energy systems on industrial and campus grids.",
        image: "/images/industry-solar.png",
      },
      {
        title: "Containerized packages",
        description:
          "Factory-integrated enclosures that accelerate deployment while embedding HVAC, fire detection/suppression interfaces, and protection devices.",
        image: "/images/company-building.png",
      },
    ],
    feature: {
      eyebrow: "Hybrid energy controls",
      title: "Storage that works with solar, UPS, and the grid",
      description:
        "Controls and protection schemes that let storage add economic and resilience value-without creating new single points of failure or ambiguous behaviour during transfers.",
      image: "/images/industry-solar.png",
      ctaLabel: "Explore renewable integration",
      ctaHref: "/solutions/renewable-integration",
    },
    applicationsTitle: "Storage use cases with measurable returns",
    applicationsIntro:
      "A BESS business case survives scrutiny when use cases are sequenced: tariff first, resilience second, or renewables firming as the primary driver-with clear telemetry for each.",
    applications: [
      {
        title: "Peak demand management",
        description:
          "Shift or shave peaks to reduce tariffs while keeping process and IT loads fully protected during discharge events.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Backup depth beyond UPS",
        description:
          "Extend autonomy for critical loads during prolonged disturbances when generator fuel logistics or grid recovery windows are uncertain.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Utility & campus flexibility",
        description:
          "Support grid services and microgrid modes with defined operating envelopes and operator-ready status views.",
        image: "/images/industry-datacenter.png",
        href: "/industries/utilities",
      },
    ],
    faqsTitle: "BESS FAQs for owners and EPCs",
    faqsIntro:
      "Answers that address chemistry, safety coordination, and how storage interacts with critical power.",
    faqs: [
      {
        question: "How do you prevent BESS from conflicting with UPS behaviour?",
        answer:
          "By defining hierarchy and modes before equipment is ordered: which bus the BESS ties to, what it may do during UPS transfer or generator operation, and how EMS setpoints interact with UPS autonomy targets. Ambiguous paralleling is where hybrid projects fail; explicit modes are where they succeed.",
      },
      {
        question: "What fire and safety coordination is required?",
        answer:
          "Chemistry-specific thermal runaway strategy, detection and suppression interfaces, egress and separation distances, and coordination with the authority having jurisdiction and insurer expectations. We treat the safety case as part of engineering deliverables-not a late procurement checkbox.",
      },
      {
        question: "Is containerized BESS always faster to deploy?",
        answer:
          "Factory integration often shortens site electrical and mechanical work, but civil pads, interconnection, fire strategy, and EMS integration still govern the schedule. Containerized wins when the package matches duty and site constraints; custom indoor rooms win when density, aesthetics, or existing buildings dictate.",
      },
      {
        question: "How is storage sized for peak shaving versus backup?",
        answer:
          "Peak shaving sizes power and energy to tariff intervals and load shapes; backup sizes to critical-load autonomy and recharge assumptions. Dual-duty designs need explicit priority rules so economic cycling does not deplete the resilience reserve when an outage arrives.",
      },
      {
        question: "What data do you need for a storage concept study?",
        answer:
          "Interval demand data (ideally 15-minute), single-line, UPS/generator inventory, solar plans if any, tariff structure, and resilience targets. With that we can model use-case stacking and recommend power/energy ratios worth taking to detailed design.",
      },
    ],
    expertTitle: "Talk to our storage specialists",
    expertDescription:
      "From chemistry selection to EMS integration and fire-safety coordination, we help you build a storage case that survives engineering, insurance, and operations review.",
    discoverTitle: "Pair storage with",
    discover: [
      {
        title: "Solar energy",
        image: "/images/industry-solar.png",
        href: "/products/solar-energy",
        linkLabel: "Firm generation",
      },
      {
        title: "Energy consulting",
        image: "/images/contact-support.png",
        href: "/services/consulting",
        linkLabel: "Build the case",
      },
      {
        title: "Utilities industry",
        image: "/images/industry-bess.png",
        href: "/industries/utilities",
        linkLabel: "Sector view",
      },
    ],
    ctaLabel: "Contact storage team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "products/telecom-power": {
    metaTitle: "Telecom Power Systems for Towers & Edge | Trident Energy",
    metaDescription:
      "Deploy efficient DC telecom power for towers, central offices, and edge sites-with hybrid solar-battery options, remote monitoring, and fleet-standardized packages.",
    eyebrow: "Products · Telecom",
    title: "DC power engineered for network-scale fleets",
    description:
      "Trident telecom power keeps towers, central offices, and edge sites online with high-efficiency rectifiers, battery plants, and hybrid energy options designed for multi-thousand-site operations-not one-off cabinets.",
    image: "/images/industry-telecom.png",
    body: [
      {
        title: "Site-class packages for fleet rollout",
        paragraphs: [
          "Tower outdoor, core/CO, and edge densification classes carry distinct rectifier capacity, enclosure, and autonomy envelopes. Trident standardizes BOMs and installation playbooks so national rollouts compress time-to-site without inventing a unique cabinet at every post.",
          "Edge compute sharing DC plant with radio equipment requires load prioritization and growth headroom-mixing without a site standard silently erodes battery autonomy as densification proceeds.",
        ],
      },
      {
        title: "Hybrid energy and telemetry discipline",
        paragraphs: [
          "Weak-grid hybrids prioritize PV and battery for daily load while generators remain backup. Success depends on accurate load profiles, cycling rules, and remote visibility into SOC and generator hours-not panels alone.",
          "Essential telemetry includes rectifier status, battery voltage and temperature, load current, and environmental alarms with severity that drives the right truck roll. Standardization collapses SKU sprawl and makes escalation playbooks consistent.",
        ],
      },
      {
        title: "Chemistry migration at scale",
        paragraphs: [
          "VRLA-to-lithium transitions proceed when footprint, hybrid cycling, or temperature extremes make lead-acid replacement economics unacceptable. Enclosure, BMS, and charger compatibility checks plus fleet logistics plans precede any chemistry mandate.",
        ],
      },
    ],
    portfolioTitle: "Telecom power by site class",
    portfolioIntro:
      "Standardized packages, conversion efficiency, and remote visibility help operators roll out and maintain power as a network asset across national and regional fleets.",
    portfolio: [
      {
        title: "Tower power packages",
        description:
          "Outdoor-ready rectifiers, batteries, and distribution engineered for rapid, repeatable tower deployments and harsh climate envelopes.",
        image: "/images/industry-telecom.png",
      },
      {
        title: "Core & central office",
        description:
          "Higher-capacity DC plants for sites that concentrate traffic and demand tighter availability, clearer alarms, and structured growth.",
        image: "/images/company-building.png",
      },
      {
        title: "Edge & 5G densification",
        description:
          "Compact systems for denser, closer-to-user sites supporting radio densification and edge compute without oversized plant rooms.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "Hybrid site energy",
        description:
          "Combine grid, battery, and solar to cut diesel dependence on weak-grid and remote locations while preserving autonomy targets.",
        image: "/images/industry-solar.png",
      },
    ],
    feature: {
      eyebrow: "Fleet programmes",
      title: "Power programmes built for thousands of sites",
      description:
        "Site standards, spare strategies, and remote monitoring so operations teams manage energy as a network asset-not a collection of undocumented cabinets.",
      image: "/images/industry-telecom.png",
      ctaLabel: "Explore telecom solutions",
      ctaHref: "/solutions/telecom-networks",
    },
    applicationsTitle: "Designed for modern network reality",
    applicationsIntro:
      "Traffic growth, edge densification, and diesel cost pressure redefine what “good enough” power means at each site class.",
    applications: [
      {
        title: "National tower fleets",
        description:
          "Repeatable kits and installation partners that compress rollout schedules and simplify logistics and spares.",
        image: "/images/industry-telecom.png",
      },
      {
        title: "Weak-grid & off-grid sites",
        description:
          "Hybrid solar-battery configurations that improve uptime while reducing generator runtime and fuel logistics.",
        image: "/images/industry-solar.png",
      },
      {
        title: "Battery modernization",
        description:
          "Refresh ageing strings with chemistry and controls matched to today’s traffic loads and site temperatures.",
        image: "/images/industry-bess.png",
      },
    ],
    faqsTitle: "Telecom power FAQs",
    faqsIntro:
      "What network operators and tower companies ask when standardizing site power.",
    faqs: [
      {
        question: "Why standardize power packages across the fleet?",
        answer:
          "Standardization collapses SKU sprawl, training burden, and spare inventory while making remote alarms and escalation playbooks consistent. One-off cabinets may solve a single site-they create operational debt at scale.",
      },
      {
        question: "How does hybrid solar reduce diesel on remote towers?",
        answer:
          "By prioritizing PV and battery for daily load and using generators as backup rather than primary runtime. Success depends on accurate load profiles, battery cycling rules, and remote visibility into SOC and generator hours-not panels alone.",
      },
      {
        question: "What telemetry is essential for telecom DC plants?",
        answer:
          "Rectifier status, battery voltage and temperature, load current, generator run hours where applicable, and site environmental alarms. The goal is actionable escalation-knowing which truck roll prevents an outage versus which can wait for a planned visit.",
      },
      {
        question: "When should we migrate from VRLA to lithium at tower sites?",
        answer:
          "When footprint, cycle life under hybrid cycling, or temperature extremes make VRLA replacement costs and downtime unacceptable. Migration needs enclosure, BMS, and charger compatibility checks plus a clear safety and logistics plan for the fleet.",
      },
      {
        question: "Can edge compute share power with radio equipment?",
        answer:
          "Often yes on a coordinated DC plant with clear load prioritization and growth headroom. Mixing without a site standard is how edge densification silently erodes battery autonomy. We define site classes so radio and compute growth stay within engineered envelopes.",
      },
    ],
    expertTitle: "Talk to our telecom power team",
    expertDescription:
      "Planning a multi-site rollout or battery refresh? We help define standards, BOMs, and maintenance models that scale with your network.",
    discoverTitle: "Related programmes",
    discover: [
      {
        title: "Telecom network solutions",
        image: "/images/industry-telecom.png",
        href: "/solutions/telecom-networks",
        linkLabel: "See programme model",
      },
      {
        title: "Maintenance & support",
        image: "/images/contact-phone.png",
        href: "/services/maintenance",
        linkLabel: "Fleet support",
      },
      {
        title: "Solar energy",
        image: "/images/industry-solar.png",
        href: "/products/solar-energy",
        linkLabel: "Hybrid generation",
      },
    ],
    ctaLabel: "Contact telecom team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "products/solar-energy": {
    metaTitle: "Industrial Solar & Hybrid PV Systems | Trident Energy",
    metaDescription:
      "Trident leads solar and hybrid PV + BESS for industrial sites-bankable generation integrated with UPS and facility operations, backed by 25+ years of energy-sector discipline.",
    eyebrow: "Products · Solar",
    title: "Industrial solar engineered as infrastructure",
    description:
      "As Trident’s solar-led growth platform, our PV and hybrid systems deliver bankable generation designed around real roofs, yards, interconnection limits, and the critical power architectures already protecting your operations.",
    image: "/images/industry-solar.png",
    body: [
      {
        title: "PV designed to building and interconnection limits",
        paragraphs: [
          "Industrial solar capacity is often capped by dead load, wind uplift, membrane warranties, and O&M access before inverter ratings become the constraint. Trident designs to structural and logistics reality first, then optimizes electrical layout within that envelope.",
          "Interconnection studies and protection coordination define where PV may tie without treating critical UPS buses as convenient parallel points for renewable inverters.",
        ],
      },
      {
        title: "Hybrid packages and bankable handover",
        paragraphs: [
          "PV + BESS hybrids firm output and manage peaks under EMS modes facilities will actually run. Storage is added when tariffs, export limits, or resilience targets justify capital-not as an automatic line item.",
          "Bankability rests on credible yield assumptions, warranty and O&M alignment, and documentation that operations can execute. Day-two monitoring with clear alarm thresholds determines whether yield promises hold.",
        ],
      },
      {
        title: "Critical-site operating boundaries",
        paragraphs: [
          "Operating modes specify PV/BESS behaviour during utility disturbances, UPS transfers, and generator runs so sustainability programmes strengthen the electrical plan instead of fighting it under fault conditions.",
        ],
      },
    ],
    portfolioTitle: "Solar & hybrid product scope",
    portfolioIntro:
      "We design PV as part of the electrical system: coordinated with switchgear, storage, UPS behaviour, and operating schedules-not bolted on after the fact.",
    portfolio: [
      {
        title: "Rooftop & ground-mount PV",
        description:
          "Systems sized to structural limits, shading reality, yard logistics, and facility demand shapes-not generic nameplate targets.",
        image: "/images/industry-solar.png",
      },
      {
        title: "Hybrid PV + BESS",
        description:
          "Pair generation with storage to firm output, manage peaks, and strengthen resilience under defined EMS operating modes.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Critical-site integration",
        description:
          "Protection and controls that keep renewables from compromising UPS-protected loads during grid events and transfers.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Performance monitoring",
        description:
          "Telemetry and reporting that verify yield, availability, and contribution to sustainability and tariff objectives.",
        image: "/images/industry-datacenter.png",
      },
    ],
    feature: {
      eyebrow: "Bankable engineering",
      title: "Renewables that survive investment and operations review",
      description:
        "Yield modelling, interconnection support, and handover packages that give finance, engineering, and facilities teams one coherent picture of risk and return.",
      image: "/images/company-building.png",
      ctaLabel: "Explore renewable integration",
      ctaHref: "/solutions/renewable-integration",
    },
    applicationsTitle: "Solar where industrial performance counts",
    applicationsIntro:
      "On-site generation only creates value when it fits the electrical and operating reality of the campus.",
    applications: [
      {
        title: "Manufacturing campuses",
        description:
          "Offset daytime process loads while preparing distribution for higher electrification without surprise capacity constraints.",
        image: "/images/company-building.png",
        href: "/industries/manufacturing",
      },
      {
        title: "Data centre campuses",
        description:
          "Integrate cleaner energy without trading away availability or complicating IST and redundancy proofs.",
        image: "/images/industry-datacenter.png",
        href: "/industries/data-centres",
      },
      {
        title: "Telecom & remote sites",
        description:
          "Hybrid solar that reduces diesel and improves autonomy on challenging grids and remote tower locations.",
        image: "/images/industry-telecom.png",
        href: "/industries/telecommunications",
      },
    ],
    faqsTitle: "Industrial solar FAQs",
    faqsIntro:
      "What owners ask before committing capital to on-site PV and hybrids.",
    faqs: [
      {
        question: "How do you keep PV from affecting UPS-protected loads?",
        answer:
          "Through interconnection point selection, protection coordination, and operating modes that define PV/BESS behaviour during utility disturbances, UPS transfers, and generator operation. Critical buses are not treated as convenient parallel points for renewable inverters.",
      },
      {
        question: "What makes an industrial solar project “bankable”?",
        answer:
          "Credible yield and degradation assumptions, clear interconnection and offtake logic, documented equipment warranties and O&M, and a design that facilities can operate. Bankability is engineering and contracts working together-not a glossy irradiance map.",
      },
      {
        question: "Should we add BESS with every rooftop PV project?",
        answer:
          "Not automatically. Storage adds value when tariffs, export limits, firming needs, or resilience targets justify power and energy capital. We model stacked use cases so BESS is an intentional investment, not a default add-on.",
      },
      {
        question: "How do structural and roof constraints change system size?",
        answer:
          "Dead load, wind uplift, membrane warranties, and access for O&M often cap capacity before inverter or interconnection limits do. We design to the building and logistics reality first, then optimize electrical layout within that envelope.",
      },
      {
        question: "What O&M model do you recommend after commissioning?",
        answer:
          "Performance monitoring with clear alarm thresholds, scheduled cleaning and inspection based on soiling and climate, and inverter/BESS service aligned to warranty terms. Day-two operations determine whether yield promises hold.",
      },
    ],
    expertTitle: "Talk to our solar specialists",
    expertDescription:
      "From early yield studies to hybrid controls and O&M models, we help you deliver renewable projects that operators can trust on day two-not only at financial close.",
    discoverTitle: "Extend the renewable stack",
    discover: [
      {
        title: "Battery energy storage",
        image: "/images/industry-bess.png",
        href: "/products/battery-energy-storage",
        linkLabel: "Add storage",
      },
      {
        title: "Sustainability",
        image: "/images/industry-solar.png",
        href: "/sustainability",
        linkLabel: "Our approach",
      },
      {
        title: "Energy consulting",
        image: "/images/contact-support.png",
        href: "/services/consulting",
        linkLabel: "Plan the programme",
      },
    ],
    ctaLabel: "Contact solar team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "products/critical-power": {
    metaTitle: "Critical Power Architectures & Systems | Trident Energy",
    metaDescription:
      "Design end-to-end critical power spanning UPS, distribution, transfer switching, and monitoring for facilities that must stay online under stress.",
    eyebrow: "Products · Critical power",
    title: "Critical power as a coordinated system",
    description:
      "Availability is a system property. Trident critical power spans UPS, distribution, switching, and controls so redundancy, maintainability, and growth reinforce each other from source to load.",
    image: "/images/hero-datacenter.png",
    body: [
      {
        title: "End-to-end chain design",
        paragraphs: [
          "Critical power products are specified as coordinated blocks-UPS platforms, distribution pathways, transfer switching, and monitoring-so redundancy on paper becomes availability in operation. Fault isolation and selective coordination decide whether a UPS can actually protect loads during events.",
          "N+1 versus 2N choices are translated into concrete path independence through boards and bypasses. Shared vulnerabilities disguised as redundancy are identified and removed in design review.",
        ],
      },
      {
        title: "Transfer testing and modernization triggers",
        paragraphs: [
          "Transfer schemes are tested on a risk-based cadence that includes UPS-to-generator sequences, not only engine start tests. Untested schemes remain latent outages regardless of equipment age.",
          "Modernization versus repair decisions weigh spare availability, monitoring fidelity, efficiency, and whether maintenance windows themselves have become the largest outage threat-lifecycle cost and exposure, not like-for-like habit.",
        ],
      },
      {
        title: "Operator-ready visibility",
        paragraphs: [
          "Monitoring is sized to show UPS state, battery health trends, distribution alarms, and generator readiness in one operational picture. Alarm discipline matters as much as point count; noise without escalation is not resilience.",
        ],
      },
    ],
    portfolioTitle: "Critical power building blocks",
    portfolioIntro:
      "Specify each block with the whole chain in view-so a strong UPS is not undermined by weak distribution, opaque monitoring, or untested transfer paths.",
    portfolio: [
      {
        title: "UPS platforms",
        description:
          "Modular and enterprise UPS selected for topology, efficiency mode policy, battery strategy, and service access under live load.",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
      },
      {
        title: "Critical distribution",
        description:
          "Pathways, boards, and protection coordinated to isolate faults and keep protected loads online during maintenance and disturbances.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "Transfer & switching",
        description:
          "Automatic transfer strategies and procedures that restore preferred sources in seconds when utility or generator conditions change.",
        image: "/images/company-building.png",
      },
      {
        title: "Monitoring & controls",
        description:
          "Operator-ready visibility across UPS, batteries, and distribution for faster decisions during events-and clearer trending between them.",
        image: "/images/contact-support.png",
      },
    ],
    feature: {
      eyebrow: "Mission-critical duty",
      title: "Architectures proven where failure is not an option",
      description:
        "Healthcare, finance, public safety, and digital infrastructure share one requirement: the power system must behave predictably under stress, with documentation and service that match the risk.",
      image: "/images/industry-datacenter.png",
      ctaLabel: "Mission-critical solutions",
      ctaHref: "/solutions/mission-critical",
    },
    applicationsTitle: "Critical power across sectors",
    applicationsIntro:
      "The physics of sags and transfers is universal; load priorities, compliance, and growth patterns are not. We design for both.",
    applications: [
      {
        title: "Data centres",
        description:
          "Campus-scale redundancy and modular growth for digital infrastructure with IST-ready proof points.",
        image: "/images/industry-datacenter.png",
        href: "/solutions/data-centres",
      },
      {
        title: "Healthcare",
        description:
          "Life-safety and clinical load priorities with tested transfer schemes and maintainable documentation.",
        image: "/images/contact-support.png",
        href: "/industries/healthcare",
      },
      {
        title: "Industrial process",
        description:
          "Protect lines where a short disturbance becomes hours of lost production and scrap.",
        image: "/images/company-building.png",
        href: "/solutions/industrial-power",
      },
    ],
    faqsTitle: "Critical power FAQs",
    faqsIntro:
      "Architecture questions that decide whether redundancy on paper becomes availability in operation.",
    faqs: [
      {
        question: "What is the difference between N+1 and 2N in practice?",
        answer:
          "N+1 adds spare capacity within a path so a module or unit can fail or be serviced; 2N provides independent A and B paths so an entire path can be lost. True 2N requires electrical and often physical segregation through distribution-not merely two UPS frames sharing a common vulnerability.",
      },
      {
        question: "Why do distribution and UPS need to be designed together?",
        answer:
          "Because fault isolation, selective coordination, and bypass paths determine whether a UPS can actually protect loads during events. A well-specified UPS feeding poorly coordinated boards can still black out protected equipment. We treat the chain as one design.",
      },
      {
        question: "How often should transfer schemes be tested?",
        answer:
          "At a cadence matching risk and regulatory expectations-typically planned tests after major changes and on a recurring schedule that includes UPS-to-generator sequences, not only generator start tests. Untested transfer schemes are latent outages.",
      },
      {
        question: "What monitoring is enough for critical sites?",
        answer:
          "Enough to see UPS state, battery health trends, distribution alarms, and generator readiness in one operational picture-with escalation that reaches the right team in time to act. More points without alarm discipline creates noise; fewer points without battery visibility creates surprise.",
      },
      {
        question: "When should we modernize versus repair in place?",
        answer:
          "When spare availability, efficiency, monitoring fidelity, or growth headroom no longer match site risk-or when maintenance windows themselves become the largest outage threat. We compare lifecycle cost and outage exposure, not only capital for a like-for-like swap.",
      },
    ],
    expertTitle: "Talk to our critical power engineers",
    expertDescription:
      "Bring us your single-line, load list, and uptime targets. We will stress-test the architecture and recommend a practical path to higher resilience.",
    discoverTitle: "Build on critical power",
    discover: [
      {
        title: "UPS systems",
        image: "/images/industry-ups.png",
        href: "/products/ups-systems",
        linkLabel: "Select platforms",
      },
      {
        title: "Engineering & design",
        image: "/images/company-building.png",
        href: "/services/engineering",
        linkLabel: "Architecture support",
      },
      {
        title: "Lifecycle services",
        image: "/images/contact-handshake.png",
        href: "/services/lifecycle",
        linkLabel: "Stay verified",
      },
    ],
    ctaLabel: "Contact critical power team",
    ctaHref: "/contact",
  } satisfies PageDefinition,
} as const;
