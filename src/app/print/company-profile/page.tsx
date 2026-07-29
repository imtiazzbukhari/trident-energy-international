import type { Metadata } from "next";
import { CompanyProfileDocumentView } from "@/components/print/CompanyProfileDocument";
import { getCompanyProfileDocument } from "@/lib/company-profile";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trident Energy International Company Profile",
  description: "Critical Power Infrastructure Solutions",
  robots: { index: false, follow: false },
};

export default async function CompanyProfilePrintPage() {
  const doc = await getCompanyProfileDocument();
  return <CompanyProfileDocumentView doc={doc} />;
}
