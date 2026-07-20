import type { IntegrationsConfig } from "@/cms/types";
import Script from "next/script";

function extractVerificationContent(
  token: string,
  metaTag: string
): string | null {
  if (token) return token;
  const match = metaTag.match(/content=["']([^"']+)["']/i);
  return match?.[1] || null;
}

export function TrackingHead({
  integrations,
}: {
  integrations: IntegrationsConfig;
}) {
  const gaId =
    integrations.ga4.enabled && integrations.ga4.measurementId
      ? integrations.ga4.measurementId.trim()
      : "";
  const gtmId =
    integrations.gtm.enabled && integrations.gtm.containerId
      ? integrations.gtm.containerId.trim()
      : "";
  const verification =
    integrations.searchConsole.enabled
      ? extractVerificationContent(
          integrations.searchConsole.verificationToken,
          integrations.searchConsole.verificationMetaTag
        )
      : null;

  const clarityId =
    integrations.clarity?.enabled && integrations.clarity.id
      ? integrations.clarity.id.trim()
      : "";
  const metaPixelId =
    integrations.metaPixel?.enabled && integrations.metaPixel.id
      ? integrations.metaPixel.id.trim()
      : "";
  const linkedinId =
    integrations.linkedinInsight?.enabled && integrations.linkedinInsight.id
      ? integrations.linkedinInsight.id.trim()
      : "";
  const recaptchaSiteKey =
    integrations.recaptcha?.enabled && integrations.recaptcha.siteKey
      ? integrations.recaptcha.siteKey.trim()
      : "";

  return (
    <>
      {verification ? (
        <meta name="google-site-verification" content={verification} />
      ) : null}

      {recaptchaSiteKey ? (
        <meta name="trident-recaptcha-site-key" content={recaptchaSiteKey} />
      ) : null}

      {gtmId ? (
        <Script id="gtm-head" strategy="lazyOnload">{`
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');
        `}</Script>
      ) : null}

      {gaId && !gtmId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="lazyOnload"
          />
          <Script id="ga4-init" strategy="lazyOnload">{`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');
          `}</Script>
        </>
      ) : null}

      {clarityId ? (
        <Script id="ms-clarity" strategy="lazyOnload">{`
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${clarityId}");
        `}</Script>
      ) : null}

      {metaPixelId ? (
        <Script id="meta-pixel" strategy="lazyOnload">{`
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');
        `}</Script>
      ) : null}

      {linkedinId ? (
        <Script id="linkedin-insight" strategy="lazyOnload">{`
_linkedin_partner_id = "${linkedinId}";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);
(function(l) {
  if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
  window.lintrk.q=[]}
  var s = document.getElementsByTagName("script")[0];
  var b = document.createElement("script");
  b.type = "text/javascript";b.async = true;
  b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
  s.parentNode.insertBefore(b, s);
})(window.lintrk);
        `}</Script>
      ) : null}

      {recaptchaSiteKey ? (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${recaptchaSiteKey}`}
          strategy="lazyOnload"
        />
      ) : null}
    </>
  );
}

export function TrackingBody({
  integrations,
}: {
  integrations: IntegrationsConfig;
}) {
  const gtmId =
    integrations.gtm.enabled && integrations.gtm.containerId
      ? integrations.gtm.containerId.trim()
      : "";
  const metaPixelId =
    integrations.metaPixel?.enabled && integrations.metaPixel.id
      ? integrations.metaPixel.id.trim()
      : "";

  return (
    <>
      {gtmId ? (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
      ) : null}
      {metaPixelId ? (
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
      ) : null}
    </>
  );
}
