import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { can } from "@/cms/permissions";
import { pushActivity, updateDatabase } from "@/cms/store";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });
  if (!can(session.role, "settings.manage") && !can(session.role, "seo.manage")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => ({}));
  const target = String(body.target || "");
  const now = new Date().toISOString();

  if (target === "ga4") {
    const id = String(body.measurementId || "").trim();
    const valid = /^G-[A-Z0-9]+$/i.test(id);
    const db = await updateDatabase((current) => {
      current.integrations.ga4 = {
        ...current.integrations.ga4,
        measurementId: id,
        connectionStatus: valid ? "connected" : "error",
        lastTestedAt: now,
        lastError: valid ? "" : "Invalid Measurement ID. Expected format G-XXXXXXXXXX.",
        enabled: valid ? current.integrations.ga4.enabled || true : current.integrations.ga4.enabled,
      };
      if (valid) current.settings.analyticsGaId = id;
      current.integrations.updatedAt = now;
    });
    await pushActivity(session.name, "tested", "GA4 connection");
    return NextResponse.json({
      ok: valid,
      status: db.integrations.ga4.connectionStatus,
      error: db.integrations.ga4.lastError || undefined,
      data: db.integrations,
    });
  }

  if (target === "gtm") {
    const id = String(body.containerId || "").trim();
    const valid = /^GTM-[A-Z0-9]+$/i.test(id);
    const db = await updateDatabase((current) => {
      current.integrations.gtm = {
        ...current.integrations.gtm,
        containerId: id,
        connectionStatus: valid ? "connected" : "error",
        lastTestedAt: now,
        lastError: valid ? "" : "Invalid GTM ID. Expected format GTM-XXXXXXX.",
        enabled: valid ? current.integrations.gtm.enabled || true : current.integrations.gtm.enabled,
      };
      if (valid) current.settings.analyticsGtmId = id;
      current.integrations.updatedAt = now;
    });
    await pushActivity(session.name, "tested", "GTM connection");
    return NextResponse.json({
      ok: valid,
      status: db.integrations.gtm.connectionStatus,
      error: db.integrations.gtm.lastError || undefined,
      data: db.integrations,
    });
  }

  if (target === "searchConsole") {
    const token = String(body.verificationToken || "").trim();
    const meta = String(body.verificationMetaTag || "").trim();
    const valid = Boolean(token || meta);
    const db = await updateDatabase((current) => {
      current.integrations.searchConsole = {
        ...current.integrations.searchConsole,
        verificationToken: token,
        verificationMetaTag: meta,
        enabled: valid ? true : current.integrations.searchConsole.enabled,
        connectionStatus: valid ? "connected" : "error",
      };
      current.integrations.updatedAt = now;
    });
    await pushActivity(session.name, "tested", "Search Console verification");
    return NextResponse.json({
      ok: valid,
      status: db.integrations.searchConsole.connectionStatus,
      error: valid ? undefined : "Provide a verification token or meta tag.",
      data: db.integrations,
    });
  }

  if (target === "clarity" || target === "metaPixel" || target === "linkedinInsight") {
    const id = String(body.id || "").trim();
    const valid = id.length >= 4;
    const db = await updateDatabase((current) => {
      current.integrations[target] = {
        ...current.integrations[target],
        id,
        enabled: valid ? current.integrations[target].enabled || true : current.integrations[target].enabled,
        connectionStatus: valid ? "connected" : "error",
        lastTestedAt: now,
        lastError: valid ? "" : "ID looks too short.",
      };
      current.integrations.updatedAt = now;
    });
    await pushActivity(session.name, "tested", `${target} connection`);
    return NextResponse.json({
      ok: valid,
      status: db.integrations[target].connectionStatus,
      error: db.integrations[target].lastError || undefined,
      data: db.integrations,
    });
  }

  if (target === "googleMaps") {
    const apiKey = String(body.apiKey || "").trim();
    const embed = String(body.defaultEmbedUrl || "").trim();
    const valid = Boolean(apiKey || embed);
    const db = await updateDatabase((current) => {
      current.integrations.googleMaps = {
        ...current.integrations.googleMaps,
        apiKey,
        defaultEmbedUrl: embed,
        enabled: valid ? true : current.integrations.googleMaps.enabled,
        connectionStatus: valid ? "connected" : "error",
        lastTestedAt: now,
        lastError: valid ? "" : "Provide an API key or embed URL.",
      };
      current.integrations.updatedAt = now;
      if (embed && !current.company.googleMapsEmbed) {
        current.company.googleMapsEmbed = embed;
      }
    });
    await pushActivity(session.name, "tested", "Google Maps connection");
    return NextResponse.json({
      ok: valid,
      status: db.integrations.googleMaps.connectionStatus,
      error: db.integrations.googleMaps.lastError || undefined,
      data: db.integrations,
    });
  }

  if (target === "recaptcha") {
    const siteKey = String(body.siteKey || "").trim();
    const secretKey = String(body.secretKey || "").trim();
    const valid = siteKey.length > 10 && secretKey.length > 10;
    const db = await updateDatabase((current) => {
      current.integrations.recaptcha = {
        ...current.integrations.recaptcha,
        siteKey,
        secretKey,
        enabled: valid ? current.integrations.recaptcha.enabled || true : current.integrations.recaptcha.enabled,
        connectionStatus: valid ? "connected" : "error",
        lastTestedAt: now,
        lastError: valid ? "" : "Both site key and secret key are required.",
      };
      current.integrations.updatedAt = now;
    });
    await pushActivity(session.name, "tested", "reCAPTCHA keys");
    return NextResponse.json({
      ok: valid,
      status: db.integrations.recaptcha.connectionStatus,
      error: db.integrations.recaptcha.lastError || undefined,
      data: db.integrations,
    });
  }

  return NextResponse.json({ ok: false, error: "Unknown target" }, { status: 400 });
}
