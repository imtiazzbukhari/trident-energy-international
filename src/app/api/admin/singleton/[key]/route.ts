import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { isSingletonKey, pushActivity, updateDatabase } from "@/cms/store";
import type { CmsDatabase, CompanyProfile, ContactInfo, SmtpConfig } from "@/cms/types";

type Params = { params: Promise<{ key: string }> };

export async function GET(_request: Request, { params }: Params) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });

  const { key } = await params;
  if (!isSingletonKey(key)) {
    return NextResponse.json({ ok: false, error: "Unknown key" }, { status: 404 });
  }

  const { readDatabase } = await import("@/cms/store");
  const db = await readDatabase();
  return NextResponse.json({ ok: true, data: db[key] });
}

function syncRelated(current: CmsDatabase, key: string) {
  if (key === "company") {
    const company = current.company as CompanyProfile;
    current.settings.siteName = company.companyName || current.settings.siteName;
    current.settings.logoUrl = company.companyLogo || current.settings.logoUrl;
    current.settings.faviconUrl = company.favicon || current.settings.faviconUrl;
    current.settings.copyright = company.copyrightText || current.settings.copyright;
    current.footer.tagline = company.footerDescription || current.footer.tagline;
    current.footer.copyright = company.copyrightText || current.footer.copyright;
    current.seo.siteTitle = company.companyName || current.seo.siteTitle;
    if (company.email) current.contact.email = company.email;
    if (company.phone) current.contact.phone = company.phone;
    if (company.salesEmail) current.contact.salesEmail = company.salesEmail;
    if (company.supportEmail) current.contact.supportEmail = company.supportEmail;
    if (company.careersEmail) current.contact.careersEmail = company.careersEmail;
    if (company.headOfficeAddress) {
      current.contact.headOfficeAddress = company.headOfficeAddress;
      current.contact.address = company.headOfficeAddress;
    }
    if (company.businessHours) {
      current.contact.hours = company.businessHours;
      current.contact.supportHours = company.businessHours;
    }
    if (company.googleMapsEmbed) current.contact.mapEmbedUrl = company.googleMapsEmbed;
    if (company.googleMapsUrl) current.contact.googleMapsUrl = company.googleMapsUrl;
  }

  if (key === "contact") {
    const contact = current.contact as ContactInfo;
    if (contact.email) current.company.email = contact.email;
    if (contact.phone) current.company.phone = contact.phone;
    if (contact.salesEmail) current.company.salesEmail = contact.salesEmail;
    if (contact.supportEmail) current.company.supportEmail = contact.supportEmail;
    if (contact.careersEmail) current.company.careersEmail = contact.careersEmail;
    if (contact.headOfficeAddress || contact.address) {
      current.company.headOfficeAddress =
        contact.headOfficeAddress || contact.address;
    }
    if (contact.hours) current.company.businessHours = contact.hours;
    if (contact.mapEmbedUrl) current.company.googleMapsEmbed = contact.mapEmbedUrl;
    if (contact.googleMapsUrl) current.company.googleMapsUrl = contact.googleMapsUrl;
    if (contact.whatsapp && !current.whatsapp.businessNumber) {
      current.whatsapp.businessNumber = contact.whatsapp.replace(/\D/g, "");
    }
  }

  if (key === "integrations") {
    current.settings.analyticsGaId = current.integrations.ga4.measurementId;
    current.settings.analyticsGtmId = current.integrations.gtm.containerId;
  }

  if (key === "smtp") {
    const smtp = current.smtp as SmtpConfig;
    current.settings.smtpHost = smtp.host;
    current.settings.smtpPort = smtp.port;
    current.settings.smtpUser = smtp.username;
    current.settings.smtpPass = smtp.password;
    current.settings.smtpFrom = smtp.senderEmail;
    current.settings.notifyEmail = smtp.adminEmail || current.settings.notifyEmail;
  }

  if (key === "social") {
    // keep platforms array as source of truth
  }
}

export async function PUT(request: Request, { params }: Params) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });

  const { key } = await params;
  if (!isSingletonKey(key)) {
    return NextResponse.json({ ok: false, error: "Unknown key" }, { status: 404 });
  }

  let body: { data?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.data) {
    return NextResponse.json({ ok: false, error: "Missing data" }, { status: 400 });
  }

  const db = await updateDatabase((current) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (current as any)[key] = {
      ...body.data,
      updatedAt: new Date().toISOString(),
    };
    syncRelated(current, key);
    return current;
  });

  await pushActivity(session.name, "updated", key);
  return NextResponse.json({ ok: true, data: db[key] });
}
