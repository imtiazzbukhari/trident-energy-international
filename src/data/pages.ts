import type { Locale } from "@/i18n/config";
import { localizeValue } from "@/i18n/localize";
import type { PageDefinition } from "@/data/pages-types";
import { industryPages } from "@/data/page-defs/industries";
import { productPages } from "@/data/page-defs/products";
import { solutionPages } from "@/data/page-defs/solutions";
import { servicePages } from "@/data/page-defs/services";
import { companyPages } from "@/data/page-defs/company";

export type { PageDefinition };

export const pages = {
  ...productPages,
  ...solutionPages,
  ...industryPages,
  ...servicePages,
  ...companyPages,
  "legal/privacy": {
    metaTitle: "Privacy policy",
    metaDescription: "Privacy policy for Trident Energy International website and related services.",
    eyebrow: "Legal",
    title: "Privacy Policy",
    description: "How Trident Energy International collects, uses, and protects personal information when you interact with our website and teams.",
    image: "/images/company-building.png",
    body: [
      {
        title: "Information we collect",
        paragraphs: [
          "When you contact us, we may collect your name, company, email address, phone number, country, and the content of your inquiry. Like most websites, we also process limited technical data such as IP address, browser type, and pages visited to operate and secure the site.",
          "If you apply for a role or partnership, we may process additional professional information you choose to provide so we can evaluate the opportunity."
        ]
      },
      {
        title: "How we use information",
        paragraphs: [
          "We use personal information to respond to requests, route you to the right specialists, improve our website and services, and meet legitimate business and legal obligations.",
          "We do not sell personal data. Where service providers process information on our behalf, they do so under contractual controls appropriate to the sensitivity of the data."
        ]
      },
      {
        title: "Your choices",
        paragraphs: [
          "Depending on your location, you may have rights to access, correct, or delete personal information, or to object to certain processing. Contact us and we will respond in accordance with applicable law.",
          "You can also manage cookie preferences through your browser settings. See our cookie policy for more detail."
        ]
      }
    ],
    expertTitle: "Questions about privacy?",
    expertDescription: "If you have a privacy request or concern, contact our team and we will help you with the right process.",
    discover: [
      {
        title: "Privacy policy",
        image: "/images/company-building.png",
        href: "/legal/privacy",
        linkLabel: "Read"
      },
      {
        title: "Terms of use",
        image: "/images/company-building.png",
        href: "/legal/terms",
        linkLabel: "Read"
      },
      {
        title: "Contact",
        image: "/images/contact-support.png",
        href: "/contact",
        linkLabel: "Get in touch"
      }
    ]
  } satisfies PageDefinition,
  "legal/cookies": {
    metaTitle: "Cookie policy",
    metaDescription: "Cookie policy for the Trident Energy International website.",
    eyebrow: "Legal",
    title: "Cookie Policy",
    description: "How cookies and similar technologies help Trident operate, secure, and improve this website.",
    image: "/images/company-building.png",
    body: [
      {
        title: "Essential cookies",
        paragraphs: [
          "These cookies are required for security, basic functionality, and remembering critical preferences. The site may not operate correctly if they are blocked."
        ]
      },
      {
        title: "Analytics & performance",
        paragraphs: [
          "We may use analytics technologies to understand aggregate usage-such as which pages are visited and how visitors move through the site-so we can improve content and navigation."
        ]
      },
      {
        title: "Your controls",
        paragraphs: [
          "Most browsers let you block or delete cookies. If you do, some features may be limited. You can also revisit this policy as we update technologies or regulatory requirements."
        ]
      }
    ],
    expertTitle: "Need more detail?",
    expertDescription: "For questions about cookies or related privacy practices, contact us and we will point you to the right information.",
    discover: [
      {
        title: "Privacy policy",
        image: "/images/company-building.png",
        href: "/legal/privacy",
        linkLabel: "Read"
      },
      {
        title: "Terms of use",
        image: "/images/company-building.png",
        href: "/legal/terms",
        linkLabel: "Read"
      },
      {
        title: "Contact",
        image: "/images/contact-support.png",
        href: "/contact",
        linkLabel: "Get in touch"
      }
    ]
  } satisfies PageDefinition,
  "legal/terms": {
    metaTitle: "Terms of use",
    metaDescription: "Terms of use for the Trident Energy International website.",
    eyebrow: "Legal",
    title: "Terms of Use",
    description: "The conditions that govern your use of the Trident Energy International website and its content.",
    image: "/images/company-building.png",
    body: [
      {
        title: "Informational content",
        paragraphs: [
          "Materials on this site are provided for general information. Product availability, specifications, and recommendations depend on project-specific assessment and may change without notice.",
          "Nothing on this website constitutes engineering advice for a particular facility. Contact our teams for guidance tailored to your site."
        ]
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "Trident names, logos, and site content are protected. Do not copy, modify, or redistribute them without prior written permission."
        ]
      },
      {
        title: "Acceptable use",
        paragraphs: [
          "You may not misuse the site, attempt unauthorized access, disrupt services, or use site content in a way that is unlawful or misleading."
        ]
      }
    ],
    expertTitle: "Questions about these terms?",
    expertDescription: "For permissions or clarifications, contact Trident and include the page or asset you are asking about.",
    discover: [
      {
        title: "Privacy policy",
        image: "/images/company-building.png",
        href: "/legal/privacy",
        linkLabel: "Read"
      },
      {
        title: "Terms of use",
        image: "/images/company-building.png",
        href: "/legal/terms",
        linkLabel: "Read"
      },
      {
        title: "Contact",
        image: "/images/contact-support.png",
        href: "/contact",
        linkLabel: "Get in touch"
      }
    ]
  } satisfies PageDefinition,
  "legal/supply-chain": {
    metaTitle: "Supply chain",
    metaDescription: "Trident Energy International supply chain standards and expectations.",
    eyebrow: "Legal",
    title: "Supply Chain",
    description: "Expectations for ethical, safe, and resilient supply chains that support Trident products and projects worldwide.",
    image: "/images/contact-handshake.png",
    portfolioTitle: "What we expect from partners",
    portfolioIntro: "Critical infrastructure depends on trustworthy supply. We work with partners who meet clear standards for ethics, safety, quality, and continuity.",
    portfolio: [
      {
        title: "Ethics & compliance",
        description: "Anti-bribery, fair labour, and integrity standards are non-negotiable.",
        image: "/images/company-building.png"
      },
      {
        title: "Health & safety",
        description: "Safe workplaces and responsible logistics protect people and projects.",
        image: "/images/contact-support.png"
      },
      {
        title: "Quality & traceability",
        description: "Materials and components should meet specifications with clear provenance.",
        image: "/images/industry-ups.png"
      },
      {
        title: "Resilience",
        description: "We reduce single points of failure in critical supply wherever practical.",
        image: "/images/industry-bess.png"
      }
    ],
    feature: {
      title: "Sustainability and supply chain go together",
      description: "Responsible sourcing supports both ethical outcomes and the long-term reliability of the systems our customers operate.",
      image: "/images/industry-solar.png",
      ctaLabel: "Sustainability",
      ctaHref: "/sustainability"
    },
    body: [
      {
        title: "Working with Trident",
        paragraphs: [
          "Suppliers and partners may be asked to provide information supporting due diligence, quality assurance, and continuity planning. We prefer collaborative improvement over paperwork theatre-but we will not compromise on safety or integrity."
        ]
      }
    ],
    applicationsTitle: "Related pathways",
    applications: [
      {
        title: "Become a partner",
        description: "Explore distributor, EPC, and technology partnership models.",
        image: "/images/contact-handshake.png",
        href: "/contact/partners"
      },
      {
        title: "Sustainability",
        description: "Read how efficiency and cleaner energy shape our approach.",
        image: "/images/industry-solar.png",
        href: "/sustainability"
      },
      {
        title: "Contact procurement topics",
        description: "Reach out for supplier questionnaires or onboarding questions.",
        image: "/images/contact-support.png",
        href: "/contact"
      }
    ],
    expertTitle: "Supply chain inquiries",
    expertDescription: "For supplier onboarding, questionnaires, or partnership discussions related to supply chain standards, contact our team.",
    discover: [
      {
        title: "Sustainability",
        image: "/images/industry-solar.png",
        href: "/sustainability",
        linkLabel: "Learn more"
      },
      {
        title: "Partners",
        image: "/images/contact-handshake.png",
        href: "/contact/partners",
        linkLabel: "Partner with us"
      },
      {
        title: "Privacy",
        image: "/images/company-building.png",
        href: "/legal/privacy",
        linkLabel: "Privacy policy"
      }
    ]
  } satisfies PageDefinition,
} as const;

export type PageKey = keyof typeof pages;

export function getPage(key: PageKey, locale: Locale = "en"): PageDefinition {
  const page = pages[key] as PageDefinition;
  return localizeValue(page, locale);
}
