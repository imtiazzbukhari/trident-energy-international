const SEGMENT_LABELS: Record<string, string> = {
  products: "Products",
  solutions: "Solutions",
  industries: "Industries",
  services: "Services",
  about: "About us",
  contact: "Contact",
  partners: "Partners",
  legal: "Legal",
  careers: "Careers",
  insights: "Insights",
  sustainability: "Sustainability",
  phone: "Phone",
  results: "Results",
  privacy: "Privacy policy",
  cookies: "Cookie policy",
  terms: "Terms of use",
  "supply-chain": "Supply chain",
};

const KNOWN_INDEX_PATHS = new Set([
  "/",
  "/products",
  "/solutions",
  "/industries",
  "/services",
  "/about",
  "/contact",
  "/partners",
  "/careers",
  "/insights",
  "/sustainability",
]);

export function buildBreadcrumbItems(path: string, currentName: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const items = [{ name: "Home", path: "/" }];

  if (!normalized || normalized === "/") return items;

  const parts = normalized.split("/").filter(Boolean);
  let acc = "";

  parts.forEach((part, index) => {
    acc += `/${part}`;
    const isLast = index === parts.length - 1;
    if (!isLast && !KNOWN_INDEX_PATHS.has(acc)) return;
    items.push({
      name: isLast ? currentName : SEGMENT_LABELS[part] || part,
      path: acc,
    });
  });

  return items;
}
