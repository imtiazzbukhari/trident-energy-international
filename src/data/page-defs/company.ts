import type { PageDefinition } from "@/data/pages-types";

export const companyPages = {
  about: {
    metaTitle: "About Trident Energy International | Diversified Energy & Solar",
    metaDescription:
      "Trident Energy International is a diversified energy company with 25+ years in petroleum, now leading solar and hybrid solutions that deliver energy security and the transition to cleaner power.",
    eyebrow: "Company · About",
    title: "From petroleum heritage to solar-led energy solutions",
    description:
      "Trident Energy International is a diversified energy company with over 25 years of experience in the petroleum sector, now leading the way in solar energy solutions. We deliver reliable, integrated energy services across global markets-with a hybrid approach that protects energy security while supporting the transition to cleaner, renewable sources.",
    image: "/images/company-building.png",
    body: [
      {
        title: "A diversified energy company with deep sector roots",
        paragraphs: [
          "For more than 25 years, Trident Energy International built its reputation in the petroleum sector-where reliability, safety, and continuous supply are non-negotiable. That operating discipline now anchors a broader energy portfolio spanning solar generation, hybrid systems, critical power, storage, and telecom infrastructure.",
          "We are not a catalogue reseller. We are an engineering partner that carries design intent from first concept through commissioning and multi-year performance, so customers inherit systems that operators can run-not slides that look good in a bid.",
        ],
      },
      {
        title: "Leading the transition with a hybrid approach",
        paragraphs: [
          "Our commitment to innovation and sustainability shows up in how we integrate solar and cleaner generation with the realities of industrial and mission-critical loads. Hybrid architectures firm renewables, protect uptime, and give owners a practical path off carbon-intensive supply without gambling on untested boundaries.",
          "Across global markets, regional teams and partners deliver international engineering standards close to campuses, plants, and network fleets-without diluting technical ownership when escalation is required.",
        ],
      },
      {
        title: "Purpose under a dual mandate",
        paragraphs: [
          "Energy security and the clean-energy transition are engineered together. We harden electrical architectures and expand renewable capability when physics and operating modes allow-and we refuse slogans that trade reliability for brochure claims.",
        ],
      },
    ],
    portfolioTitle: "What defines Trident",
    portfolioIntro:
      "Petroleum-sector heritage, solar leadership, global delivery, and an engineering culture that privileges load reality over catalogue convenience.",
    portfolio: [
      {
        title: "25+ years of energy experience",
        description:
          "Decades in the petroleum sector forged our standards for reliability and continuous supply-now applied across solar, hybrids, critical power, and storage programmes worldwide.",
        image: "/images/company-building.png",
      },
      {
        title: "Solar & renewable leadership",
        description:
          "Industrial solar and hybrid platforms engineered for bankable generation, seamless integration with critical loads, and measurable progress toward cleaner energy.",
        image: "/images/industry-solar.png",
      },
      {
        title: "Integrated global services",
        description:
          "Reliable energy services delivered through regional teams and partners-UPS, storage, telecom DC, solar hybrids, and lifecycle support under one accountable relationship.",
        image: "/images/contact-handshake.png",
      },
      {
        title: "Innovation & sustainability",
        description:
          "Decisions driven by risk, codes, and long-term operability-so sustainability gains survive the first real outage, not only the first press release.",
        image: "/images/industry-datacenter.png",
      },
    ],
    feature: {
      eyebrow: "Hybrid energy security",
      title: "Secure supply today. Cleaner power tomorrow.",
      description:
        "Our hybrid approach keeps energy security intact while we help operators integrate solar, storage, and efficient critical power-supporting the transition to renewable sources without compromising uptime.",
      image: "/images/industry-solar.png",
      ctaLabel: "Our sustainability approach",
      ctaHref: "/sustainability",
    },
    applicationsTitle: "Where Trident shows up",
    applicationsIntro:
      "We concentrate on sectors where electrical failure has outsized consequence-and where growth continuously rewrites the power problem.",
    applications: [
      {
        title: "Digital infrastructure",
        description:
          "Hyperscale and enterprise data centres where density, phasing, and IST discipline set decade-long risk.",
        image: "/images/industry-datacenter.png",
        href: "/industries/data-centres",
      },
      {
        title: "Networks & industry",
        description:
          "Telecom fleets and manufacturing plants that cannot pause for power-quality events or weak-grid behaviour.",
        image: "/images/industry-telecom.png",
        href: "/industries",
      },
      {
        title: "Mission-critical facilities",
        description:
          "Healthcare, finance, and public-safety environments that need tested, documented, serviceable power strategies.",
        image: "/images/contact-support.png",
        href: "/solutions/mission-critical",
      },
    ],
    faqsTitle: "About Trident FAQs",
    faqsIntro:
      "What partners, customers, and candidates ask when they want substance behind the brand.",
    faqs: [
      {
        question: "What does Trident Energy International specialize in?",
        answer:
          "We are a diversified energy company-rooted in more than 25 years of petroleum-sector experience and now focused on solar, hybrid, and critical-power solutions. That includes UPS, battery storage, telecom DC, industrial solar, and the engineering and lifecycle services that keep systems coherent over decades.",
      },
      {
        question: "How does your petroleum background shape today’s work?",
        answer:
          "Petroleum operations demand continuous supply, disciplined safety, and infrastructure that performs under pressure. Those same standards guide how we design solar hybrids and mission-critical electrical systems for customers who cannot accept interruption.",
      },
      {
        question: "What does your hybrid approach mean in practice?",
        answer:
          "We integrate cleaner generation and storage with the electrical realities of industrial and critical loads-so energy security is protected while carbon intensity declines. Renewables are engineered into operable architectures, not bolted on as marketing.",
      },
      {
        question: "Where do you operate?",
        answer:
          "Through regional engineering and delivery teams with partner networks close to customer sites. Global standards, local execution-and clear ownership when something needs escalation.",
      },
      {
        question: "How can I engage Trident?",
        answer:
          "Through project and service enquiries on our contact channels, partnership discussions for channel and EPC collaboration, or careers for people who want to engineer resilient, cleaner energy systems.",
      },
    ],
    expertTitle: "Connect with Trident leadership",
    expertDescription:
      "Whether you are exploring a solar programme, a hybrid energy strategy, a critical-power project, or a partnership, we will route you to the right principals.",
    discoverTitle: "Explore the company further",
    discover: [
      {
        title: "Careers",
        image: "/images/contact-handshake.png",
        href: "/careers",
        linkLabel: "Join the team",
      },
      {
        title: "Insights",
        image: "/images/industry-datacenter.png",
        href: "/insights",
        linkLabel: "Thought leadership",
      },
      {
        title: "Contact",
        image: "/images/contact-support.png",
        href: "/contact",
        linkLabel: "Get in touch",
      },
    ],
    ctaLabel: "Contact us",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  careers: {
    metaTitle: "Careers at Trident Energy | Engineering & Field Roles",
    metaDescription:
      "Build a career in critical power engineering, project delivery, lifecycle operations, and applications-roles that protect uptime for data centres, industry, and networks.",
    eyebrow: "Company · Careers",
    title: "Careers for people who engineer resilience",
    description:
      "Join Trident if you want your work to show up as verified uptime-not as slides. We hire engineers, delivery leaders, field specialists, and commercial talent who treat load reality as non-negotiable.",
    image: "/images/contact-handshake.png",
    body: [
      {
        title: "Craft paths that own real consequence",
        paragraphs: [
          "Careers at Trident sit between critical loads and interruption-designs, cutovers, and service calls that keep hospitals, halls, and networks online. We hire power-systems and applications engineers, delivery and commissioning leaders, field specialists, and commercial talent who treat load reality as non-negotiable.",
          "Growth across applications, delivery, and lifecycle is encouraged when curiosity and discipline show up together. We develop transferable technical judgment rather than trapping people in a single title forever.",
        ],
      },
      {
        title: "Culture of accountable craft",
        paragraphs: [
          "We look for people who tell the truth early, respect operators, document what they change, and take pride in systems that still perform after the project team leaves. Mentorship rewards issue closure over status-report theatre.",
          "Travel expectations are role-transparent: for delivery and many engineering roles, critical sites are where the truth lives, and candidates deserve clear eyes before they join.",
        ],
      },
      {
        title: "How to engage talent",
        paragraphs: [
          "Contact the talent team with background, preferred path, and location constraints. Conversations focus on craft match-not generic job spam-and on the impact you want to own next.",
        ],
      },
    ],
    portfolioTitle: "Why people build careers here",
    portfolioIntro:
      "Distinct from our company story: this is about roles, craft growth, and the paths that turn technical depth into lasting impact.",
    portfolio: [
      {
        title: "Engineering & applications paths",
        description:
          "Power systems, applications engineering, and solution architecture roles that own topology choices and platform fit under real constraints.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Project & field delivery paths",
        description:
          "Site leadership, commissioning, and cutover roles for people who thrive when method statements matter more than theory.",
        image: "/images/hero-datacenter.png",
      },
      {
        title: "Lifecycle & service operations",
        description:
          "Maintenance programmes, technical support, and fleet health roles that keep IST-era performance honest years later.",
        image: "/images/contact-phone.png",
      },
      {
        title: "Culture of accountable craft",
        description:
          "Clear ownership, respect for field truth, and mentorship that rewards people who close issues-not people who hide them in status reports.",
        image: "/images/company-building.png",
      },
    ],
    feature: {
      eyebrow: "Impact",
      title: "Work that keeps hospitals, halls, and networks online",
      description:
        "Your designs, cutovers, and service calls sit between critical loads and interruption. That consequence is why we hire carefully and develop deeply.",
      image: "/images/industry-datacenter.png",
      ctaLabel: "Contact talent team",
      ctaHref: "/contact",
    },
    applicationsTitle: "Roles we actively develop",
    applicationsIntro:
      "We hire across the power value chain-and we grow people across it when curiosity and discipline show up together.",
    applications: [
      {
        title: "Power systems & applications",
        description:
          "Specify and support UPS, BESS, telecom DC, and solar hybrids against customer single-lines and growth plans.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Delivery & commissioning",
        description:
          "Lead live-site installation windows, energization proofs, and handover quality that operations can trust.",
        image: "/images/contact-handshake.png",
      },
      {
        title: "Service & customer success",
        description:
          "Own fleet health, escalation quality, and modernization conversations with operators under SLA pressure.",
        image: "/images/contact-support.png",
      },
    ],
    faqsTitle: "Careers FAQs",
    faqsIntro:
      "Practical questions candidates ask before investing time in an application.",
    faqs: [
      {
        question: "What backgrounds succeed at Trident?",
        answer:
          "Electrical and power-systems engineers, commissioning specialists, field technicians with critical-site experience, applications engineers, and commercial people who can translate risk into clear customer decisions. Curiosity about how systems fail matters as much as credentials.",
      },
      {
        question: "Do you offer growth across functions?",
        answer:
          "Yes. Many colleagues move between applications, delivery, and lifecycle as they deepen craft. We prefer developing transferable technical judgment over trapping people in a single title forever.",
      },
      {
        question: "Is travel part of the job?",
        answer:
          "For delivery and some engineering roles, yes-critical sites are where the truth lives. We are transparent about travel expectations by role so candidates can decide with clear eyes.",
      },
      {
        question: "How do I apply?",
        answer:
          "Contact our talent team with your background, preferred path, and location constraints. We will respond with relevant openings or keep you informed when a strong match appears.",
      },
      {
        question: "What does Trident look for culturally?",
        answer:
          "People who tell the truth early, respect operators, document what they change, and take pride in systems that still perform after the project team leaves.",
      },
    ],
    expertTitle: "Start a conversation with talent",
    expertDescription:
      "Tell us what you build today and what you want to own next. Our talent team will follow up with roles that match your craft-not generic job spam.",
    discoverTitle: "Learn the company you would join",
    discover: [
      {
        title: "About Trident",
        image: "/images/company-building.png",
        href: "/about",
        linkLabel: "Our story",
      },
      {
        title: "Sustainability",
        image: "/images/industry-solar.png",
        href: "/sustainability",
        linkLabel: "ESG commitments",
      },
      {
        title: "Services",
        image: "/images/contact-handshake.png",
        href: "/services",
        linkLabel: "How we deliver",
      },
    ],
    ctaLabel: "Contact talent team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  sustainability: {
    metaTitle: "Sustainability & ESG | Trident Energy International",
    metaDescription:
      "From petroleum heritage to solar leadership: Trident’s ESG approach cuts carbon through efficient power, hybrid renewables, and circular battery strategies-without compromising uptime.",
    eyebrow: "Company · Sustainability",
    title: "Sustainability that respects the physics of uptime",
    description:
      "With over 25 years in energy and a clear shift toward solar-led solutions, Trident approaches ESG as engineering work-lower losses, hybrid renewables, and circular thinking for batteries-without pretending reliability is optional.",
    image: "/images/industry-solar.png",
    body: [
      {
        title: "From energy security to cleaner generation",
        paragraphs: [
          "Our hybrid approach is deliberate: keep energy security intact while helping customers transition to cleaner, renewable sources. Decades of petroleum-sector discipline inform how we integrate solar, storage, and efficient critical power so sustainability gains survive real operating conditions.",
          "Trident approaches sustainability through lower losses, right-sized autonomy, renewable integration with clear electrical boundaries, and circular thinking for batteries and power electronics. Measures that cannot be tested or maintained under fault conditions are risk with better marketing.",
        ],
      },
      {
        title: "Circularity and renewable boundaries",
        paragraphs: [
          "Battery health programmes, recovery partners, and selective second-life evaluation treat chemistry as a managed material cycle-never as an excuse to keep failing strings online. PV and hybrid designs firm generation without undermining critical buses, IST assumptions, or protection coordination.",
          "Governance shows up as documented operating modes, audit-ready maintenance records, and supply-chain diligence boards and insurers can scrutinize.",
        ],
      },
      {
        title: "How boards should evaluate claims",
        paragraphs: [
          "Ask for operating-mode documentation, maintenance evidence, battery end-of-life plans, and how renewable assets interact with critical paths under fault. Vague answers mean the carbon story is incomplete-regardless of brochure imagery.",
        ],
      },
    ],
    portfolioTitle: "ESG priorities for energy systems",
    portfolioIntro:
      "Carbon, circularity, and governance framed around the assets we design and maintain-not abstract pledges disconnected from single-lines.",
    portfolio: [
      {
        title: "Carbon & efficiency",
        description:
          "High-efficiency UPS modes, right-sized autonomy, and loss reduction that cut scope-related energy waste while preserving ride-through.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Circular economy for storage",
        description:
          "Battery health programmes, second-life pathways where appropriate, and replacement planning that treats chemistry as a managed material cycle-not disposable inventory.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Renewable integration with boundaries",
        description:
          "PV and hybrid designs that firm generation without undermining critical buses, IST assumptions, or protection coordination.",
        image: "/images/industry-solar.png",
      },
      {
        title: "Governance & transparency",
        description:
          "Documented operating modes, audit-ready maintenance records, and supply-chain diligence that boards and insurers can scrutinize.",
        image: "/images/company-building.png",
      },
    ],
    feature: {
      eyebrow: "Design principle",
      title: "Cleaner power must still be commissionable and serviceable",
      description:
        "Sustainability measures that cannot be tested, maintained, or explained under fault conditions are not sustainability-they are risk with better marketing.",
      image: "/images/hero-datacenter.png",
      ctaLabel: "Talk to our advisors",
      ctaHref: "/services/consulting",
    },
    applicationsTitle: "Where sustainability shows up in programmes",
    applicationsIntro:
      "ESG outcomes emerge from architecture choices and lifecycle discipline-not from a separate brochure.",
    applications: [
      {
        title: "Campus energy programmes",
        description:
          "Coordinate critical IT power with campus PV/BESS so carbon goals and availability targets share one control philosophy.",
        image: "/images/industry-datacenter.png",
        href: "/solutions/renewable-integration",
      },
      {
        title: "Industrial electrification",
        description:
          "Power-quality and storage strategies that support electrified processes without elevating outage risk.",
        image: "/images/company-building.png",
        href: "/solutions/industrial-power",
      },
      {
        title: "Fleet hybrid telecom",
        description:
          "Reduce diesel dependence at towers with hybrid DC plants designed for remote verification and safe maintenance.",
        image: "/images/industry-telecom.png",
        href: "/products/telecom-power",
      },
    ],
    faqsTitle: "Sustainability FAQs",
    faqsIntro:
      "Questions sustainability and engineering leads ask when ESG must survive operations reviews.",
    faqs: [
      {
        question: "How does Trident reduce carbon in critical power designs?",
        answer:
          "Primarily through efficiency, right-sizing, and renewable integration with clear electrical boundaries. We also push battery strategies that avoid oversizing autonomy 'just in case' when generators and transfers are already proven.",
      },
      {
        question: "What does circular economy mean for UPS batteries?",
        answer:
          "Extending useful life through health programmes, planning replacements with recovery partners, and evaluating second-life only where duty cycles and safety cases allow-never as an excuse to keep failing strings online.",
      },
      {
        question: "Can renewables coexist with Tier-style availability goals?",
        answer:
          "Yes when PV/BESS are designed as campus energy assets with protection and operating modes that do not compromise UPS-protected buses. We refuse architectures that trade IST clarity for green optics.",
      },
      {
        question: "Do you publish ESG metrics for your own operations?",
        answer:
          "We focus public narrative on how customer systems reduce losses and diesel dependence. For specific programme metrics, engage our team-we prefer numbers tied to verified sites over generic corporate claims.",
      },
      {
        question: "How should boards evaluate vendor ESG claims?",
        answer:
          "Ask for operating-mode documentation, maintenance evidence, battery end-of-life plans, and how renewable assets interact with critical paths under fault. If those answers are vague, the carbon story is incomplete.",
      },
    ],
    expertTitle: "Talk about sustainable power architecture",
    expertDescription:
      "Share your carbon targets, site constraints, and uptime non-negotiables. We will outline efficiency, storage, and renewable options that engineering can actually defend.",
    discoverTitle: "Related company & technical paths",
    discover: [
      {
        title: "About Trident",
        image: "/images/company-building.png",
        href: "/about",
        linkLabel: "Who we are",
      },
      {
        title: "Renewable integration",
        image: "/images/industry-solar.png",
        href: "/solutions/renewable-integration",
        linkLabel: "Solution domain",
      },
      {
        title: "Insights",
        image: "/images/industry-datacenter.png",
        href: "/insights",
        linkLabel: "Read more",
      },
    ],
    ctaLabel: "Contact sustainability team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  insights: {
    metaTitle: "Insights | Critical Power Thought Leadership | Trident Energy",
    metaDescription:
      "Thought leadership on UPS topology, battery strategy, telecom hybrid power, renewable boundaries, and commissioning discipline for mission-critical operators.",
    eyebrow: "Company · Insights",
    title: "Insights for operators who own the availability argument",
    description:
      "Trident insights examine the decisions that actually change risk-topology, chemistry, cutover method, and renewable boundaries-written for engineering and executive readers who have outgrown brochure content.",
    image: "/images/industry-datacenter.png",
    body: [
      {
        title: "Thought leadership for people who own risk",
        paragraphs: [
          "Trident insights examine decisions that change capital and operations outcomes-topology under density pressure, battery strategy beyond runtime myths, hybrid energy at the network edge, and commissioning as governance. Content is written for engineering and executive readers who have outgrown brochure narratives.",
          "Where Trident platforms illustrate a point we say so; the goal remains better decisions, not a catalogue tour. Quality outranks volume, and cadence follows field learning.",
        ],
      },
      {
        title: "From insight to briefing to engagement",
        paragraphs: [
          "Facility engineers, reliability leaders, and executives each find depth matched to their accountability. Readers can request briefings on live decisions; many conversations become advisory or engineering work when stakes justify it.",
          "Regulatory and standards topics appear when they alter how critical power must be designed or proven-not as generic policy commentary.",
        ],
      },
      {
        title: "Pair narrative with measured results",
        paragraphs: [
          "Quantified outcomes live on Insights · Results, where programmes made measurement part of the engagement. Thought leadership and evidence are meant to sit side by side.",
        ],
      },
    ],
    portfolioTitle: "Thought leadership themes",
    portfolioIntro:
      "Topics we return to because they keep reshaping capital and operations programmes across our sectors.",
    portfolio: [
      {
        title: "Topology under density pressure",
        description:
          "How concurrent maintainability and fault tolerance hold-or fail-when hall density and phased growth rewrite the single-line.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Battery strategy beyond runtime myths",
        description:
          "Chemistry, thermal design, fire strategy, and telemetry as one decision-not a spreadsheet cell labelled 'minutes.'",
        image: "/images/industry-bess.png",
      },
      {
        title: "Hybrid energy at the network edge",
        description:
          "Diesel displacement, weak-grid behaviour, and remote verification for tower and edge fleets at national scale.",
        image: "/images/industry-telecom.png",
      },
      {
        title: "Commissioning as risk management",
        description:
          "Why IST scripts and hold points are governance tools, not paperwork-and how weak proof becomes future outages.",
        image: "/images/hero-datacenter.png",
      },
    ],
    feature: {
      eyebrow: "Evidence over narrative",
      title: "Results that show what programmes actually delivered",
      description:
        "When you need outcomes-availability improvements, cutover success, storage performance-see the case results that sit beside our thought leadership.",
      image: "/images/contact-handshake.png",
      ctaLabel: "View results",
      ctaHref: "/insights/results",
    },
    applicationsTitle: "Who these insights are for",
    applicationsIntro:
      "Written for people accountable for capital, operations, or both-not for generic 'energy enthusiasts.'",
    applications: [
      {
        title: "Facility & critical-power engineers",
        description:
          "Deep dives on architecture choices, protection intent, and lifecycle verification practices.",
        image: "/images/company-building.png",
        href: "/services/engineering",
      },
      {
        title: "Operations & reliability leaders",
        description:
          "Practical views on maintenance governance, event learning, and modernization triggers.",
        image: "/images/contact-phone.png",
        href: "/services/lifecycle",
      },
      {
        title: "Executives & investors",
        description:
          "Clear framing of risk, capital sequencing, and what 'resilient' must mean in contracts.",
        image: "/images/contact-support.png",
        href: "/services/consulting",
      },
    ],
    faqsTitle: "Insights FAQs",
    faqsIntro:
      "How we publish, what we cover, and how to go deeper with Trident specialists.",
    faqs: [
      {
        question: "Are insights product marketing?",
        answer:
          "No. We write about architecture and operating reality first. Where Trident platforms illustrate a point we say so; the goal is better decisions, not a catalogue tour.",
      },
      {
        question: "How often do you publish?",
        answer:
          "On a cadence tied to field learning and major programme themes-quality over volume. Results pieces appear when outcomes can be stated with enough specificity to be useful.",
      },
      {
        question: "Can I request a briefing on a topic?",
        answer:
          "Yes. Contact us with the decision you are facing. Many briefings become advisory or engineering engagements when the stakes justify it.",
      },
      {
        question: "Do you cover regulatory and standards topics?",
        answer:
          "When they change design or operations practice-codes, interconnection, and safety frameworks that alter how critical power must be proven.",
      },
      {
        question: "Where do I find quantified outcomes?",
        answer:
          "On Insights · Results-case-oriented performance outcomes from programmes where measurement was part of the engagement.",
      },
    ],
    expertTitle: "Talk with our subject-matter experts",
    expertDescription:
      "If an insight maps to a live decision on your campus or fleet, bring the constraints. We will tell you what still needs engineering before anyone should buy.",
    discoverTitle: "Go deeper",
    discover: [
      {
        title: "Results",
        image: "/images/contact-handshake.png",
        href: "/insights/results",
        linkLabel: "Performance outcomes",
      },
      {
        title: "Advisory",
        image: "/images/contact-support.png",
        href: "/services/consulting",
        linkLabel: "Decision support",
      },
      {
        title: "Solutions",
        image: "/images/hero-datacenter.png",
        href: "/solutions",
        linkLabel: "Architecture domains",
      },
    ],
    ctaLabel: "Contact insights team",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "insights/results": {
    metaTitle: "Results & Case Outcomes | Trident Energy International",
    metaDescription:
      "Performance outcomes from critical power programmes-availability improvements, live cutovers, storage economics, and fleet standardization results.",
    eyebrow: "Company · Insights · Results",
    title: "Results that survive engineering scrutiny",
    description:
      "Case outcomes from Trident programmes where performance was measured-cutover success, verified autonomy, efficiency gains, and fleet standardization that operations teams still run years later.",
    image: "/images/hero-datacenter.png",
    body: [
      {
        title: "Outcomes with method and constraints",
        paragraphs: [
          "Results pages document what was constrained, what was measured, and what lifecycle discipline was required after project close-availability and cutover success, autonomy validation, peak and hybrid economics, and fleet standardization metrics operations still run years later.",
          "Anonymization protects hyperscale and regulated operators while retaining enough technical context to be useful. Vanity metrics without physics or method are excluded.",
        ],
      },
      {
        title: "Designing programmes that can be measured",
        paragraphs: [
          "Measurement starts in scoping. Data-centre modernizations track IST-aligned proof and post-cutover stability; industrial upgrades track downtime and production-impact hours; network hybrids track diesel runtime and remote resolution rates.",
          "Public pages emphasize transferable method; detailed post-mortems and failure lessons remain in private customer and advisory briefings where learning matters most.",
        ],
      },
      {
        title: "Using results in RFPs and governance",
        paragraphs: [
          "Owners can translate published outcomes into proof requirements-hold points, runtime tests, and post-energization stability criteria-that vendors must accept before award, so “success” is contractual rather than aspirational.",
        ],
      },
    ],
    portfolioTitle: "Outcome categories we document",
    portfolioIntro:
      "Not vanity metrics: results tied to availability physics, capital efficiency, and day-two operability.",
    portfolio: [
      {
        title: "Availability & cutover outcomes",
        description:
          "Live-hall refreshes and transfers completed inside planned windows with zero unplanned load loss-and records operations can audit.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "Autonomy & battery performance",
        description:
          "Runtime validation against design intent, health programmes that deferred premature replacement, and chemistry transitions executed without SLA breach.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Energy & peak outcomes",
        description:
          "Behind-the-meter storage and hybrid programmes that delivered measurable peak reduction without compromising critical-path clarity.",
        image: "/images/industry-solar.png",
      },
      {
        title: "Fleet standardization results",
        description:
          "Telecom and multi-site programmes that cut mean time to restore, simplified spares, and made remote triage meaningful.",
        image: "/images/industry-telecom.png",
      },
    ],
    feature: {
      eyebrow: "How we report",
      title: "Outcomes with context, constraints, and method",
      description:
        "Every result we highlight includes what was constrained, what was measured, and what still required lifecycle discipline after the project closed.",
      image: "/images/contact-handshake.png",
      ctaLabel: "Discuss your programme KPIs",
      ctaHref: "/contact",
    },
    applicationsTitle: "Programmes that produce measurable results",
    applicationsIntro:
      "Measurement starts in scoping-if KPIs are undefined, 'success' becomes storytelling.",
    applications: [
      {
        title: "Data centre modernization",
        description:
          "UPS and distribution refreshes with IST-aligned proof points and post-cutover stability metrics.",
        image: "/images/industry-ups.png",
        href: "/solutions/data-centres",
      },
      {
        title: "Industrial continuity upgrades",
        description:
          "Power-quality and backup programmes tracked against downtime events and production-impact hours.",
        image: "/images/company-building.png",
        href: "/solutions/industrial-power",
      },
      {
        title: "Network hybrid rollouts",
        description:
          "Tower fleets measured on diesel runtime, site availability, and remote resolution rates.",
        image: "/images/industry-telecom.png",
        href: "/solutions/telecom-networks",
      },
    ],
    faqsTitle: "Results FAQs",
    faqsIntro:
      "How we select, qualify, and share performance outcomes.",
    faqs: [
      {
        question: "Are these anonymized?",
        answer:
          "Often yes-especially for hyperscale and regulated operators. We share enough technical context to be useful without exposing customer-sensitive topology or commercial terms.",
      },
      {
        question: "Can you share a result relevant to my sector?",
        answer:
          "Contact us with your site class and KPI. We will point to comparable outcomes or explain when a public analogue does not yet exist.",
      },
      {
        question: "Do results include failures and lessons?",
        answer:
          "Where learning mattered, yes-in private briefings. Public pages emphasize transferable method; detailed post-mortems stay in customer and advisory conversations.",
      },
      {
        question: "How do results relate to lifecycle services?",
        answer:
          "Many of the best outcomes hold only because verification continued after handover. We treat day-two programmes as part of the result, not an afterthought.",
      },
      {
        question: "Can results inform an RFP?",
        answer:
          "Yes-use them to define proof requirements: hold points, runtime tests, and post-energization stability criteria vendors must accept before award.",
      },
    ],
    expertTitle: "Talk about measurable programme design",
    expertDescription:
      "Define the outcomes you must defend to a board or operations committee. We will help scope engineering and delivery so those outcomes are measurable-not aspirational.",
    discoverTitle: "Related reading & next steps",
    discover: [
      {
        title: "Insights",
        image: "/images/industry-datacenter.png",
        href: "/insights",
        linkLabel: "Thought leadership",
      },
      {
        title: "Lifecycle services",
        image: "/images/contact-phone.png",
        href: "/services/lifecycle",
        linkLabel: "Sustain the result",
      },
      {
        title: "Contact",
        image: "/images/contact-support.png",
        href: "/contact",
        linkLabel: "Request a briefing",
      },
    ],
    ctaLabel: "Request results briefing",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  contact: {
    metaTitle: "Contact Trident Energy International",
    metaDescription:
      "Reach Trident for critical power projects, lifecycle support, advisory, partnerships, and general enquiries-choose the pathway that matches your need.",
    eyebrow: "Company · Contact",
    title: "Contact the team accountable for your outcome",
    description:
      "Whether you need architecture advice, a live-site delivery partner, lifecycle cover, or a commercial conversation-use the pathway built for that decision so the right specialists respond first.",
    image: "/images/contact-support.png",
    body: [
      {
        title: "Pathways matched to decision urgency",
        paragraphs: [
          "Contact routing separates project and solution enquiries, phone triage for time-critical operations, partner commercial discussions, and lifecycle coverage requests so urgency and partnership talks do not compete in one undifferentiated inbox.",
          "Enquiries are triaged to applications, delivery, lifecycle, advisory, or commercial specialists based on content. Typical acknowledgement for project and general enquiries is within one business day; phone pathways exist when delay itself is a risk.",
        ],
      },
      {
        title: "What to prepare for faster specialist match",
        paragraphs: [
          "Site and load context, decision timelines (FID, outage windows, RFP dates), and installed or target platforms dramatically reduce clarifying loops. NDAs are available before detailed single-lines and load data are exchanged.",
          "International enquiries should include region and site locations so routing reaches the correct regional team and partner network on the first pass.",
        ],
      },
      {
        title: "Choosing form versus voice",
        paragraphs: [
          "Forms produce cleaner specialist matching for architecture and commercial questions. Voice is preferred when a cutover window is open, an alarm will not wait, or a principal must unblock a programme the same day.",
        ],
      },
    ],
    portfolioTitle: "Contact pathways",
    portfolioIntro:
      "One company, distinct entry points-so project urgency, partnership talks, and phone support do not compete in the same inbox.",
    portfolio: [
      {
        title: "Project & solution enquiries",
        description:
          "Capital programmes, modernization, and architecture questions routed to solutions and engineering leads.",
        image: "/images/industry-datacenter.png",
        href: "/contact",
      },
      {
        title: "Phone & urgent support",
        description:
          "Direct voice channels for operators who need triage guidance or rapid escalation on installed systems.",
        image: "/images/contact-phone.png",
        href: "/contact/phone",
      },
      {
        title: "Partner with Trident",
        description:
          "Channel, EPC, and technology partnership discussions with clear commercial and technical onboarding.",
        image: "/images/contact-handshake.png",
        href: "/contact/partners",
      },
      {
        title: "Service & lifecycle requests",
        description:
          "Coverage reviews, maintenance programmes, and modernization conversations for fleets already in operation.",
        image: "/images/contact-support.png",
        href: "/services/lifecycle",
      },
    ],
    feature: {
      eyebrow: "Fastest path to specialists",
      title: "Prefer voice when the site cannot wait?",
      description:
        "Use our phone pathway for live incidents, cutover windows, and time-critical technical questions that should not wait on form queues.",
      image: "/images/contact-phone.png",
      ctaLabel: "Phone contacts",
      ctaHref: "/contact/phone",
    },
    applicationsTitle: "What to prepare before you reach out",
    applicationsIntro:
      "Better inputs produce faster, more accurate routing-and fewer clarifying loops under deadline pressure.",
    applications: [
      {
        title: "Site & load context",
        description:
          "Facility type, criticality, and whether work is greenfield, brownfield, or fleet-wide.",
        image: "/images/company-building.png",
      },
      {
        title: "Decision timeline",
        description:
          "FID dates, outage windows, or RFP deadlines that constrain how we should engage.",
        image: "/images/hero-datacenter.png",
      },
      {
        title: "Installed or target platforms",
        description:
          "UPS, BESS, telecom DC, or solar assets in scope-and any non-negotiable vendor constraints.",
        image: "/images/industry-ups.png",
      },
    ],
    faqsTitle: "Contact FAQs",
    faqsIntro:
      "How routing works and what to expect after you submit an enquiry.",
    faqs: [
      {
        question: "How quickly will someone respond?",
        answer:
          "Project and general enquiries are typically acknowledged within one business day. Phone pathways exist for time-critical operational needs; use them when delay itself is a risk.",
      },
      {
        question: "Who will I speak with?",
        answer:
          "Enquiries are triaged to applications, delivery, lifecycle, advisory, or commercial specialists based on content-not a generic call centre script.",
      },
      {
        question: "Can I request an NDA before sharing single-lines?",
        answer:
          "Yes. For detailed topology reviews we routinely execute confidentiality agreements before drawings and load data are exchanged.",
      },
      {
        question: "Do you take international enquiries?",
        answer:
          "Yes. Include region and site locations so we route to the right regional team and partner network.",
      },
      {
        question: "I want to partner commercially-where do I go?",
        answer:
          "Use the partners pathway so channel and alliance discussions start with the right commercial owners, not project engineering queues.",
      },
    ],
    expertTitle: "Send your enquiry to the right desk",
    expertDescription:
      "Describe the outcome you need and the constraints that matter. We will confirm the pathway and the specialists who will engage next.",
    discoverTitle: "Other ways in",
    discover: [
      {
        title: "Phone contacts",
        image: "/images/contact-phone.png",
        href: "/contact/phone",
        linkLabel: "Call pathways",
      },
      {
        title: "Partners",
        image: "/images/contact-handshake.png",
        href: "/contact/partners",
        linkLabel: "Partner with us",
      },
      {
        title: "Careers",
        image: "/images/company-building.png",
        href: "/careers",
        linkLabel: "Join Trident",
      },
    ],
    ctaLabel: "Submit enquiry",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "contact/phone": {
    metaTitle: "Phone Support & Direct Contacts | Trident Energy",
    metaDescription:
      "Direct phone pathways for Trident Energy-operational triage, project cutover support, and regional contacts when voice is faster than forms.",
    eyebrow: "Company · Contact · Phone",
    title: "Phone pathways for time-critical conversations",
    description:
      "When a cutover window is open, an alarm will not wait, or a board decision needs a specialist today-use Trident phone contacts designed for operational and project urgency.",
    image: "/images/contact-phone.png",
    body: [
      {
        title: "Voice when latency changes risk",
        paragraphs: [
          "Phone pathways exist for live-site triage, cutover-window coordination, urgent commercial escalation, and regional routing across time zones. They are not a substitute for every enquiry-they are the right tool when minutes matter.",
          "Coverage depends on contract and region. Lifecycle customers receive the response windows they purchased; general callers should use business pathways unless an active emergency requires escalation.",
        ],
      },
      {
        title: "First-call context that enables resolution",
        paragraphs: [
          "Site identity, asset tags, whether load is on bypass or inverter, symptom timeline, recent maintenance or firmware activity, and contract cover status let specialists stabilize situations before travel. Incomplete messages without site identity slow everything down.",
          "Guidance stays consistent with documentation and competence. We will not coach unsafe improvisation; missing method statements or site authorization stop the call and escalate to on-site competent persons.",
        ],
      },
      {
        title: "Documentation after the call",
        paragraphs: [
          "Phone guidance feeds written actions, settings notes, and lifecycle tickets where covered-so tribal knowledge does not vanish when the call ends. Partner first-line arrangements are coordinated to avoid bouncing end customers during active events.",
        ],
      },
    ],
    portfolioTitle: "When to choose voice",
    portfolioIntro:
      "Phone is not a substitute for every enquiry-it is the right tool when latency itself changes risk.",
    portfolio: [
      {
        title: "Live-site triage",
        description:
          "Alarms, unexpected transfers, and battery events where remote guidance can stabilize the situation before travel.",
        image: "/images/industry-ups.png",
      },
      {
        title: "Cutover window support",
        description:
          "Real-time coordination during planned energization and transfers when hold points need named authority on the line.",
        image: "/images/hero-datacenter.png",
      },
      {
        title: "Urgent commercial escalation",
        description:
          "Programme blockers that need a delivery or account principal-not another ticket acknowledgement.",
        image: "/images/contact-support.png",
      },
      {
        title: "Regional routing",
        description:
          "Voice paths that connect you to the geography responsible for your sites, reducing handoff delay across time zones.",
        image: "/images/company-building.png",
      },
    ],
    feature: {
      eyebrow: "After the call",
      title: "We still document what changed",
      description:
        "Phone guidance feeds written actions, settings notes, and-where covered-lifecycle tickets so tribal knowledge does not vanish when the call ends.",
      image: "/images/contact-handshake.png",
      ctaLabel: "Lifecycle programmes",
      ctaHref: "/services/lifecycle",
    },
    applicationsTitle: "Prepare before you dial",
    applicationsIntro:
      "Thirty seconds of context dramatically improves first-call resolution on critical systems.",
    applications: [
      {
        title: "Site identity & asset tags",
        description:
          "Facility name, UPS or plant identifiers, and whether the load is currently on bypass or inverter.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "Symptom timeline",
        description:
          "What changed, when alarms started, and any recent maintenance or firmware activity.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Contract cover status",
        description:
          "Whether the site is under a Trident lifecycle programme-so escalation rights and spare commitments are clear.",
        image: "/images/contact-phone.png",
      },
    ],
    faqsTitle: "Phone contact FAQs",
    faqsIntro:
      "Expectations for response, coverage, and when forms remain the better channel.",
    faqs: [
      {
        question: "Is phone support 24/7?",
        answer:
          "Coverage depends on your contract and region. Lifecycle customers with defined response tiers receive the windows they purchased; general enquiries should use standard business pathways unless an active emergency requires escalation.",
      },
      {
        question: "What if I am not yet a Trident customer?",
        answer:
          "You can still call for project urgency routing. For non-urgent architecture questions, the main contact form usually produces a cleaner specialist match.",
      },
      {
        question: "Can you talk me through a bypass transfer on the phone?",
        answer:
          "We provide guidance consistent with your documentation and competence. We will not coach unsafe improvisation. If the method statement or site authorization is missing, we stop and escalate to on-site competent persons.",
      },
      {
        question: "How do phone contacts relate to partners?",
        answer:
          "Channel partners may have their own first-line support. We coordinate so end customers are not bounced between entities during an active event.",
      },
      {
        question: "Will you call me back if I miss the window?",
        answer:
          "Yes when a message is logged with site context and callback authority. Incomplete voicemails without site identity slow everything down-leave the essentials.",
      },
    ],
    expertTitle: "Need the right number now?",
    expertDescription:
      "Tell us your region, site type, and whether this is operational triage or a project window. We will confirm the correct phone pathway and coverage expectations.",
    discoverTitle: "Other contact options",
    discover: [
      {
        title: "General contact",
        image: "/images/contact-support.png",
        href: "/contact",
        linkLabel: "Enquiry form",
      },
      {
        title: "Partners",
        image: "/images/contact-handshake.png",
        href: "/contact/partners",
        linkLabel: "Partner desk",
      },
      {
        title: "Lifecycle services",
        image: "/images/contact-phone.png",
        href: "/services/lifecycle",
        linkLabel: "Coverage models",
      },
    ],
    ctaLabel: "Request phone routing",
    ctaHref: "/contact",
  } satisfies PageDefinition,

  "contact/partners": {
    metaTitle: "Partner with Trident Energy | Channel & EPC Alliances",
    metaDescription:
      "Partner with Trident Energy International-channel, EPC, and technology alliances for critical power programmes with clear commercial and technical onboarding.",
    eyebrow: "Company · Contact · Partners",
    title: "Partnerships built for accountable delivery",
    description:
      "Trident partners with channel organizations, EPCs, and technology allies who want critical power programmes to succeed under live-site pressure-not logos on a slide without engineering substance behind them.",
    image: "/images/contact-handshake.png",
    body: [
      {
        title: "Partnership models with shared technical standards",
        paragraphs: [
          "Trident partners with channel organizations, EPCs, technology allies, and regional service collaborators who want critical power programmes to succeed under live-site pressure. Commercial paths differ; technical standards and documentation discipline do not-customers should experience one coherent programme even when multiple firms touch the site.",
          "Onboarding pairs product and solution training with escalation maps and commercial terms that reward long-term customer outcomes, not one-off transactions.",
        ],
      },
      {
        title: "What strong partners demonstrate",
        paragraphs: [
          "Sector fluency in data centres, industry, telecom, or mission-critical facilities; willingness to follow method statements and hold points on occupied sites; and stewardship that escalates early and protects the operator relationship.",
          "Exclusive territories are selective and performance-based. Deal registration and account ownership rules prioritize qualified demand and technical stewardship over the loudest claim.",
        ],
      },
      {
        title: "EPC alliances without forced reseller templates",
        paragraphs: [
          "Many EPC relationships are delivery alliances with defined package interfaces. Commercial structure follows the engagement. Enablement includes applications support on live deals and marketing assets that stay technically accurate.",
        ],
      },
    ],
    portfolioTitle: "Partnership models we support",
    portfolioIntro:
      "Distinct commercial paths with shared technical standards-so customers experience one coherent programme even when multiple firms touch the site.",
    portfolio: [
      {
        title: "Channel & sales partners",
        description:
          "Organizations that specify and sell Trident platforms with applications support, training, and deal registration discipline.",
        image: "/images/industry-ups.png",
      },
      {
        title: "EPC & delivery allies",
        description:
          "Constructors and integrators who need critical-power packages, method support, and clean commissioning interfaces.",
        image: "/images/hero-datacenter.png",
      },
      {
        title: "Technology alliances",
        description:
          "Complementary controls, monitoring, and energy platforms that must interoperate without blurring availability ownership.",
        image: "/images/industry-bess.png",
      },
      {
        title: "Service collaborators",
        description:
          "Regional service partners who extend lifecycle reach while meeting Trident verification and documentation standards.",
        image: "/images/contact-phone.png",
      },
    ],
    feature: {
      eyebrow: "Onboarding",
      title: "Commercial clarity and technical enablement together",
      description:
        "We onboard partners with product and solution training, escalation maps, and commercial terms that reward long-term customer outcomes-not one-off transactions.",
      image: "/images/company-building.png",
      ctaLabel: "Start partner conversation",
      ctaHref: "/contact",
    },
    applicationsTitle: "What strong partners bring",
    applicationsIntro:
      "We look for capability and integrity in the field-not only market coverage on paper.",
    applications: [
      {
        title: "Sector fluency",
        description:
          "Experience in data centres, industry, telecom, or mission-critical facilities where power mistakes are expensive.",
        image: "/images/industry-datacenter.png",
      },
      {
        title: "Delivery discipline",
        description:
          "Willingness to follow method statements, hold points, and documentation standards on occupied sites.",
        image: "/images/contact-handshake.png",
      },
      {
        title: "Customer stewardship",
        description:
          "A bias toward lifecycle truth-escalating early, documenting changes, and protecting the operator relationship.",
        image: "/images/contact-support.png",
      },
    ],
    faqsTitle: "Partner programme FAQs",
    faqsIntro:
      "What prospective partners ask before investing in enablement.",
    faqs: [
      {
        question: "How do I apply to partner with Trident?",
        answer:
          "Use the partners contact pathway with your company profile, regions, sector focus, and the partnership model you want. Commercial leads will respond with next steps and any required diligence.",
      },
      {
        question: "Do you offer exclusive territories?",
        answer:
          "Selectively, and only where coverage quality and customer outcomes justify it. Most markets use performance-based models rather than blank exclusivity.",
      },
      {
        question: "What enablement do partners receive?",
        answer:
          "Product and solution training, applications support on live deals, escalation maps into Trident engineering and delivery, and marketing assets that stay technically accurate.",
      },
      {
        question: "Can EPCs partner without being a reseller?",
        answer:
          "Yes. Many EPC relationships are delivery alliances with defined package interfaces. Commercial structure follows the engagement-not a forced reseller template.",
      },
      {
        question: "How do conflicts between partners get handled?",
        answer:
          "Through deal registration and clear account ownership rules. We prioritize the partner who brings qualified demand and technical stewardship-not the loudest claim.",
      },
    ],
    expertTitle: "Talk to our partner development team",
    expertDescription:
      "Share your markets, capabilities, and the customer outcomes you want to own with Trident. We will outline a partnership model that matches how you actually deliver.",
    discoverTitle: "Related paths",
    discover: [
      {
        title: "Services overview",
        image: "/images/contact-handshake.png",
        href: "/services",
        linkLabel: "How we deliver",
      },
      {
        title: "Products",
        image: "/images/industry-ups.png",
        href: "/products",
        linkLabel: "Platform families",
      },
      {
        title: "General contact",
        image: "/images/contact-support.png",
        href: "/contact",
        linkLabel: "Other enquiries",
      },
    ],
    ctaLabel: "Apply to partner",
    ctaHref: "/contact",
  } satisfies PageDefinition,
} as const;
