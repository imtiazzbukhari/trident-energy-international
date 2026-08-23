import type { InteriorPageProps } from "@/components/layout/InteriorPage";

export type PageDefinition = InteriorPageProps & {
  metaTitle: string;
  metaDescription: string;
  path?: string;
  canonicalUrl?: string;
  keywords?: string;
  robotsIndex?: boolean;
};
