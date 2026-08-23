import { hashSync } from "bcryptjs";
import type { CmsDatabase, CollectionItem } from "./types";
import { emptySeo } from "./types";
import {
  createDefaultCompany,
  createDefaultContact,
  createDefaultIntegrations,
  createDefaultSmtp,
  createDefaultSocial,
  createDefaultWhatsApp,
} from "./enterprise";

const now = () => new Date().toISOString();

function item(
  id: string,
  title: string,
  slug: string,
  description: string,
  image: string,
  href: string
): CollectionItem {
  const ts = now();
  return {
    id,
    title,
    slug,
    description,
    body: `<p>${description}</p>`,
    image,
    href,
    eyebrow: title,
    status: "published",
    ...emptySeo(),
    metaTitle: title,
    metaDescription: description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
    createdAt: ts,
    updatedAt: ts,
  };
}

export function createDefaultDatabase(): CmsDatabase {
  const ts = now();
  const seo = emptySeo();

  return {
    version: 3,
    hero: {
      kicker: "Engineered for uptime",
      title: "Powering industries that cannot pause",
      subtitle:
        "with critical power, storage, and renewable systems for data centres, telecom, and industry worldwide",
      ctaLabel: "Learn more",
      ctaHref: "/solutions",
      videoUrl: "/videos/hero.mp4",
      posterImage: "/images/hero-datacenter.png",
      updatedAt: ts,
    },
    about: {
      eyebrow: "About us",
      title: "From petroleum heritage to solar-led energy solutions",
      description:
        "A diversified energy company with over 25 years in petroleum, now leading solar and hybrid solutions that secure supply while advancing cleaner energy.",
      image: "/images/company-building.png",
      body: "<p>Trident Energy International is a diversified energy company with over 25 years of experience in the petroleum sector, now leading the way in solar energy solutions. With a strong commitment to innovation and sustainability, we deliver reliable, integrated energy services across global markets. Our hybrid approach ensures energy security while supporting the transition to cleaner, renewable sources.</p>",
      status: "published",
      ...seo,
      metaTitle: "About Trident Energy International",
      metaDescription:
        "Diversified energy company with 25+ years in petroleum, now leading solar and hybrid solutions for energy security and the clean-energy transition.",
      updatedAt: ts,
    },
    contact: createDefaultContact(),
    seo: {
      ...seo,
      siteTitle: "Trident Energy International",
      titleTemplate: "%s | Trident Energy International",
      defaultDescription:
        "Trident Energy International is a diversified energy company with over 25 years in petroleum, now leading solar and hybrid energy solutions worldwide.",
      metaTitle: "Trident Energy International",
      metaDescription:
        "Trident Energy International is a diversified energy company with over 25 years in petroleum, now leading solar and hybrid energy solutions worldwide.",
      ogImage: "/images/hero-datacenter.png",
      twitterHandle: "@tridentenergy",
      robotsIndex: true,
      sitemapInclude: true,
      updatedAt: ts,
    },
    settings: {
      siteName: "Trident Energy International",
      siteUrl: "https://tridentenergyinternational.com",
      logoUrl: "/brand/logo.png",
      faviconUrl: "/icon.png",
      primaryLocale: "en",
      supportLocales: ["en", "zh"],
      maintenanceMode: false,
      copyright: "Trident Energy International",
      analyticsGaId: "",
      analyticsGtmId: "",
      smtpHost: "",
      smtpPort: "587",
      smtpUser: "",
      smtpPass: "",
      smtpFrom: "noreply@tridentenergy.com",
      webhookUrl: "",
      notifyEmail: "contact@tridentenergy.com",
      sessionTimeoutMinutes: 480,
      require2fa: false,
      autoBackupEnabled: true,
      autoBackupCron: "daily",
      websitePdfUrl: "",
      updatedAt: ts,
    },
    social: createDefaultSocial({
      linkedin: "https://linkedin.com",
      twitter: "https://x.com",
      youtube: "https://youtube.com",
    }),
    integrations: createDefaultIntegrations(),
    smtp: createDefaultSmtp({
      smtpFrom: "noreply@tridentenergy.com",
      notifyEmail: "contact@tridentenergy.com",
    }),
    whatsapp: createDefaultWhatsApp(),
    company: createDefaultCompany(),
    footer: {
      tagline: "Engineered for uptime",
      copyright: "Trident Energy International",
      columns: [
        {
          id: "col-products",
          title: "Products",
          links: [
            { id: "l1", label: "UPS Systems", href: "/products/ups-systems" },
            {
              id: "l2",
              label: "Battery Energy Storage",
              href: "/products/battery-energy-storage",
            },
            { id: "l3", label: "Telecom Power", href: "/products/telecom-power" },
            { id: "l4", label: "Solar Energy", href: "/products/solar-energy" },
            { id: "l5", label: "Critical Power", href: "/products/critical-power" },
          ],
        },
        {
          id: "col-solutions",
          title: "Solutions",
          links: [
            { id: "l6", label: "Data Centres", href: "/solutions/data-centres" },
            {
              id: "l7",
              label: "Industrial Power",
              href: "/solutions/industrial-power",
            },
            {
              id: "l8",
              label: "Telecom Networks",
              href: "/solutions/telecom-networks",
            },
            {
              id: "l9",
              label: "Renewable Integration",
              href: "/solutions/renewable-integration",
            },
            {
              id: "l10",
              label: "Mission-Critical Sites",
              href: "/solutions/mission-critical",
            },
          ],
        },
        {
          id: "col-services",
          title: "Services",
          links: [
            {
              id: "l11",
              label: "Engineering & Design",
              href: "/services/engineering",
            },
            { id: "l12", label: "Installation", href: "/services/installation" },
            {
              id: "l13",
              label: "Maintenance & Support",
              href: "/services/maintenance",
            },
            {
              id: "l14",
              label: "Energy Consulting",
              href: "/services/consulting",
            },
            {
              id: "l15",
              label: "Lifecycle Services",
              href: "/services/lifecycle",
            },
          ],
        },
        {
          id: "col-industries",
          title: "Industries",
          links: [
            {
              id: "l16",
              label: "Data Centres",
              href: "/industries/data-centres",
            },
            {
              id: "l17",
              label: "Telecommunications",
              href: "/industries/telecommunications",
            },
            {
              id: "l18",
              label: "Manufacturing",
              href: "/industries/manufacturing",
            },
            { id: "l19", label: "Healthcare", href: "/industries/healthcare" },
            { id: "l20", label: "Utilities", href: "/industries/utilities" },
          ],
        },
        {
          id: "col-company",
          title: "Company",
          links: [
            { id: "l21", label: "About Trident", href: "/about" },
            { id: "l22", label: "Careers", href: "/careers" },
            { id: "l23", label: "News & Insights", href: "/insights" },
            { id: "l24", label: "Sustainability", href: "/sustainability" },
            { id: "l25", label: "Contact us", href: "/contact" },
          ],
        },
      ],
      legalLinks: [
        { id: "leg1", label: "Privacy policy", href: "/legal/privacy" },
        { id: "leg2", label: "Cookie policy", href: "/legal/cookies" },
        { id: "leg3", label: "Terms of use", href: "/legal/terms" },
        { id: "leg4", label: "Supply chain", href: "/legal/supply-chain" },
      ],
      updatedAt: ts,
    },
    homepage: [
      { id: "hs-hero", key: "hero", label: "Hero", enabled: true },
      { id: "hs-stats", key: "stats", label: "Financial Results", enabled: false },
      { id: "hs-industries", key: "industries", label: "Industries", enabled: true },
      { id: "hs-tech", key: "techLeader", label: "Capabilities", enabled: true },
      { id: "hs-people", key: "people", label: "People & Culture", enabled: true },
      { id: "hs-news", key: "news", label: "Latest News", enabled: false },
      {
        id: "hs-technology",
        key: "technology",
        label: "Technology Banner",
        enabled: false,
      },
      {
        id: "hs-trusted",
        key: "trustedBy",
        label: "Trusted By Industry Leaders",
        enabled: true,
      },
      { id: "hs-contact", key: "contact", label: "Get In Touch", enabled: true },
    ],
    media: [],
    mediaFolders: [
      { id: "folder-general", name: "General", parentId: null, createdAt: ts },
      { id: "folder-products", name: "Products", parentId: null, createdAt: ts },
      { id: "folder-docs", name: "Documents", parentId: null, createdAt: ts },
    ],
    products: [
      item(
        "prod-ups",
        "UPS Systems",
        "ups-systems",
        "Modular and scalable uninterruptible power for mission-critical environments.",
        "/images/industry-ups.png",
        "/products/ups-systems"
      ),
      item(
        "prod-bess",
        "Battery Energy Storage",
        "battery-energy-storage",
        "Battery platforms that stabilize power, cut peak demand, and enable renewables.",
        "/images/industry-bess.png",
        "/products/battery-energy-storage"
      ),
      item(
        "prod-telecom",
        "Telecom Power",
        "telecom-power",
        "Compact, efficient power solutions designed for modern network infrastructure.",
        "/images/industry-telecom.png",
        "/products/telecom-power"
      ),
      item(
        "prod-solar",
        "Solar Energy",
        "solar-energy",
        "Engineered solar and hybrid systems that deliver reliable, bankable performance.",
        "/images/industry-solar.png",
        "/products/solar-energy"
      ),
      item(
        "prod-critical",
        "Critical Power",
        "critical-power",
        "Integrated architectures that protect uptime across complex facilities.",
        "/images/industry-ups.png",
        "/products/critical-power"
      ),
    ],
    solutions: [
      item(
        "sol-dc",
        "Data Centres",
        "data-centres",
        "Resilient power for hyperscale and enterprise data centres.",
        "/images/industry-datacenter.png",
        "/solutions/data-centres"
      ),
      item(
        "sol-ind",
        "Industrial Power",
        "industrial-power",
        "Power systems engineered for continuous industrial operations.",
        "/images/industry-ups.png",
        "/solutions/industrial-power"
      ),
      item(
        "sol-tel",
        "Telecom Networks",
        "telecom-networks",
        "Reliable power for networks that cannot afford downtime.",
        "/images/industry-telecom.png",
        "/solutions/telecom-networks"
      ),
      item(
        "sol-ren",
        "Renewable Integration",
        "renewable-integration",
        "Clean energy integrated with critical power infrastructure.",
        "/images/industry-solar.png",
        "/solutions/renewable-integration"
      ),
      item(
        "sol-mc",
        "Mission-Critical Sites",
        "mission-critical",
        "Architectures for facilities where interruption is unacceptable.",
        "/images/hero-datacenter.png",
        "/solutions/mission-critical"
      ),
    ],
    services: [
      item(
        "svc-eng",
        "Engineering & Design",
        "engineering",
        "Front-end engineering and system architecture for critical power.",
        "/images/company-building.png",
        "/services/engineering"
      ),
      item(
        "svc-inst",
        "Installation",
        "installation",
        "Professional installation and commissioning support.",
        "/images/contact-support.png",
        "/services/installation"
      ),
      item(
        "svc-maint",
        "Maintenance & Support",
        "maintenance",
        "Lifecycle maintenance programs that protect uptime.",
        "/images/contact-phone.png",
        "/services/maintenance"
      ),
      item(
        "svc-cons",
        "Energy Consulting",
        "consulting",
        "Advisory for modernization, efficiency, and resilience.",
        "/images/contact-handshake.png",
        "/services/consulting"
      ),
      item(
        "svc-life",
        "Lifecycle Services",
        "lifecycle",
        "End-to-end services from design through operations.",
        "/images/company-building.png",
        "/services/lifecycle"
      ),
    ],
    industries: [
      item(
        "ind-dc",
        "Data Centres",
        "data-centres",
        "Resilient power architectures for hyperscale and enterprise facilities.",
        "/images/industry-datacenter.png",
        "/industries/data-centres"
      ),
      item(
        "ind-ups",
        "UPS & Critical Power",
        "critical-power",
        "Uninterruptible power systems engineered for continuous uptime.",
        "/images/industry-ups.png",
        "/industries/critical-power"
      ),
      item(
        "ind-bess",
        "Battery Energy Storage",
        "battery-storage",
        "Grid-scale and behind-the-meter storage for reliable energy supply.",
        "/images/industry-bess.png",
        "/industries/battery-storage"
      ),
      item(
        "ind-tel",
        "Telecom Power",
        "telecommunications",
        "Dependable power for networks that cannot afford downtime.",
        "/images/industry-telecom.png",
        "/industries/telecommunications"
      ),
      item(
        "ind-solar",
        "Solar & Renewables",
        "solar-energy",
        "Clean energy systems integrated with industrial infrastructure.",
        "/images/industry-solar.png",
        "/industries/solar-energy"
      ),
    ],
    projects: [
      {
        ...item(
          "proj-1",
          "Hyperscale Data Centre Power",
          "hyperscale-data-centre",
          "Modular UPS and storage architecture for a multi-MW campus.",
          "/images/industry-datacenter.png",
          "/insights"
        ),
        client: "Confidential hyperscale operator",
        location: "Asia Pacific",
        year: "2025",
        outcome: "Improved availability and scalable growth path",
      },
    ],
    partners: [
      {
        ...item(
          "part-1",
          "Strategic Channel Partner",
          "channel-partner",
          "Regional partner supporting project delivery and service.",
          "/images/contact-handshake.png",
          "/contact/partners"
        ),
        website: "",
        logo: "/images/contact-handshake.png",
      },
    ],
    careers: [
      {
        ...item(
          "job-1",
          "Power Systems Engineer",
          "power-systems-engineer",
          "Design and support critical power architectures for global projects.",
          "/images/company-building.png",
          "/careers"
        ),
        location: "Remote / Regional",
        department: "Engineering",
        type: "Full-time",
        applyUrl: "/contact",
      },
    ],
    resources: [
      {
        ...item(
          "res-1",
          "Critical Power Overview",
          "critical-power-overview",
          "Overview of Trident UPS and critical power platforms.",
          "/images/industry-ups.png",
          "/insights"
        ),
        category: "Brochure",
        fileUrl: "",
        fileType: "pdf",
      },
    ],
    revisions: [],
    formSubmissions: [],
    users: [
      {
        id: "user-super",
        username: process.env.ADMIN_USERNAME?.trim() || "admin",
        name: "Super Admin",
        email: "admin@tridentenergy.com",
        role: "super_admin",
        // Use ADMIN_PASSWORD from env when seeding a fresh DB (Vercel).
        passwordHash: hashSync(
          process.env.ADMIN_PASSWORD || "TridentAdmin2026!",
          12
        ),
        active: true,
        twoFactorEnabled: false,
        createdAt: ts,
        updatedAt: ts,
      },
    ],
    loginHistory: [],
    activity: [],
    notifications: [],
    analytics: {
      pageViews: 12840,
      visitors: 3920,
      formSubmissions: 48,
      downloads: 126,
      topPages: [
        { path: "/", views: 4200 },
        { path: "/products", views: 1800 },
        { path: "/solutions", views: 1400 },
        { path: "/contact", views: 980 },
      ],
      countries: [
        { name: "China", value: 34 },
        { name: "UAE", value: 18 },
        { name: "Singapore", value: 14 },
        { name: "Other", value: 34 },
      ],
      devices: [
        { name: "Desktop", value: 58 },
        { name: "Mobile", value: 36 },
        { name: "Tablet", value: 6 },
      ],
      updatedAt: ts,
    },
    passwordResets: [],
    backups: [],
  };
}
