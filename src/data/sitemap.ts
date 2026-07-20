export const navigation = [
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Services", href: "/services" },
  { label: "About us", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

export const footerColumns = [
  {
    title: "Products",
    links: [
      { label: "UPS Systems", href: "/products/ups-systems" },
      { label: "Battery Energy Storage", href: "/products/battery-energy-storage" },
      { label: "Telecom Power", href: "/products/telecom-power" },
      { label: "Solar Energy", href: "/products/solar-energy" },
      { label: "Critical Power", href: "/products/critical-power" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Data Centres", href: "/solutions/data-centres" },
      { label: "Industrial Power", href: "/solutions/industrial-power" },
      { label: "Telecom Networks", href: "/solutions/telecom-networks" },
      { label: "Renewable Integration", href: "/solutions/renewable-integration" },
      { label: "Mission-Critical Sites", href: "/solutions/mission-critical" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Engineering & Design", href: "/services/engineering" },
      { label: "Installation", href: "/services/installation" },
      { label: "Maintenance & Support", href: "/services/maintenance" },
      { label: "Energy Consulting", href: "/services/consulting" },
      { label: "Lifecycle Services", href: "/services/lifecycle" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Data Centres", href: "/industries/data-centres" },
      { label: "Telecommunications", href: "/industries/telecommunications" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Utilities", href: "/industries/utilities" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Trident", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "News & Insights", href: "/insights" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Contact us", href: "/contact" },
    ],
  },
] as const;

export const legalLinks = [
  { label: "Privacy policy", href: "/legal/privacy" },
  { label: "Cookie policy", href: "/legal/cookies" },
  { label: "Terms of use", href: "/legal/terms" },
  { label: "Supply chain", href: "/legal/supply-chain" },
] as const;

export const industries = [
  {
    title: "Data Centres",
    description: "Resilient power architectures for hyperscale and enterprise facilities.",
    image: "/images/industry-datacenter.png",
    href: "/industries/data-centres",
  },
  {
    title: "UPS & Critical Power",
    description: "Uninterruptible power systems engineered for continuous uptime.",
    image: "/images/industry-ups.png",
    href: "/industries/critical-power",
  },
  {
    title: "Battery Energy Storage",
    description: "Grid-scale and behind-the-meter storage for reliable energy supply.",
    image: "/images/industry-bess.png",
    href: "/industries/battery-storage",
  },
  {
    title: "Telecom Power",
    description: "Dependable power for networks that cannot afford downtime.",
    image: "/images/industry-telecom.png",
    href: "/industries/telecommunications",
  },
  {
    title: "Solar & Renewables",
    description: "Clean energy systems integrated with industrial infrastructure.",
    image: "/images/industry-solar.png",
    href: "/industries/solar-energy",
  },
] as const;

export const performanceMetrics = [
  {
    label: "Orders",
    value: 482,
    prefix: "$",
    unit: "million",
    change: "+14%",
    positive: true,
  },
  {
    label: "Revenues",
    value: 456,
    prefix: "$",
    unit: "million",
    change: "+11%",
    positive: true,
  },
  {
    label: "Operating income",
    value: 68,
    prefix: "$",
    unit: "million",
    change: "+18%",
    positive: true,
  },
  {
    label: "Operational EBITA",
    value: 74,
    prefix: "$",
    unit: "million",
    change: "+16%",
    positive: true,
  },
] as const;

export const featureCards = [
  {
    title: "UPS Systems",
    description:
      "Modular and scalable uninterruptible power for mission-critical environments.",
    href: "/products/ups-systems",
    linkLabel: "Explore UPS",
    icon: "ups" as const,
  },
  {
    title: "Energy Storage",
    description:
      "Battery platforms that stabilize power, cut peak demand, and enable renewables.",
    href: "/products/battery-energy-storage",
    linkLabel: "Explore storage",
    icon: "battery" as const,
  },
  {
    title: "Telecom Power",
    description:
      "Compact, efficient power solutions designed for modern network infrastructure.",
    href: "/products/telecom-power",
    linkLabel: "Explore telecom",
    icon: "telecom" as const,
  },
  {
    title: "Solar Energy",
    description:
      "Engineered solar and hybrid systems that deliver reliable, bankable performance.",
    href: "/products/solar-energy",
    linkLabel: "Explore solar",
    icon: "solar" as const,
  },
] as const;

export const contactCards = [
  {
    title: "Contact the right person",
    linkLabel: "Find a contact",
    href: "/contact",
    image: "/images/contact-support.png",
  },
  {
    title: "Call Trident Energy",
    linkLabel: "View phone numbers",
    href: "/contact/phone",
    image: "/images/contact-phone.png",
  },
  {
    title: "Partner with us",
    linkLabel: "Start a conversation",
    href: "/contact/partners",
    image: "/images/contact-handshake.png",
  },
] as const;
