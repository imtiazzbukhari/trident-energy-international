import Image from "next/image";
import type { CompanyProfileDocument, ProfileSection } from "@/lib/company-profile";

function SectionHero({ section }: { section: ProfileSection }) {
  return (
    <header className="cp-section-hero avoid-break">
      {section.eyebrow ? <p className="cp-kicker">{section.eyebrow}</p> : null}
      <h2 className="cp-h2">{section.title}</h2>
      {section.lead ? <p className="cp-lead">{section.lead}</p> : null}
      {section.image ? (
        <div className="cp-hero-image">
          <Image
            src={section.image}
            alt=""
            width={1600}
            height={900}
            unoptimized
            className="cp-img"
          />
        </div>
      ) : null}
    </header>
  );
}

function CardGrid({
  cards,
  variant = "default",
}: {
  cards: NonNullable<ProfileSection["cards"]>;
  variant?: "default" | "logo" | "mission";
}) {
  return (
    <div className={`cp-card-grid cp-card-grid--${variant}`}>
      {cards.map((card) => (
        <article key={card.title} className="cp-card avoid-break">
          {card.image ? (
            <div className={variant === "logo" ? "cp-card-logo" : "cp-card-media"}>
              <Image
                src={card.image}
                alt={card.title}
                width={variant === "logo" ? 320 : 800}
                height={variant === "logo" ? 180 : 500}
                unoptimized
                className="cp-img"
              />
            </div>
          ) : null}
          <h3 className="cp-h3">{card.title}</h3>
          <p className="cp-copy">{card.description}</p>
        </article>
      ))}
    </div>
  );
}

export function CompanyProfileDocumentView({
  doc,
}: {
  doc: CompanyProfileDocument;
}) {
  const year = new Date(doc.generatedAt).getFullYear();

  return (
    <div className="cp-root" data-company-profile>
      <style>{PRINT_CSS}</style>

      {/* Cover */}
      <section className="cp-page cp-cover" id="cover">
        <div className="cp-cover-bg">
          <Image
            src={doc.cover.image}
            alt=""
            fill
            unoptimized
            className="cp-cover-img"
            priority
          />
          <div className="cp-cover-scrim" />
        </div>
        <div className="cp-cover-content">
          <Image
            src={doc.brand.logo}
            alt={doc.brand.name}
            width={280}
            height={112}
            unoptimized
            className="cp-cover-logo"
            priority
          />
          <p className="cp-cover-eyebrow">Corporate Brochure</p>
          <h1 className="cp-cover-title">{doc.cover.title}</h1>
          <p className="cp-cover-brand">{doc.brand.name}</p>
          <p className="cp-cover-sub">{doc.cover.subtitle}</p>
          <div className="cp-cover-rule" />
          <p className="cp-cover-tag">{doc.brand.tagline}</p>
          <p className="cp-cover-meta">{year} · Confidential for clients & partners</p>
        </div>
      </section>

      {/* TOC */}
      <section className="cp-page cp-toc" id="toc">
        <p className="cp-kicker">Contents</p>
        <h2 className="cp-h2">Table of contents</h2>
        <ol className="cp-toc-list">
          {doc.toc.map((item, index) => (
            <li key={item.id} className="cp-toc-item avoid-break">
              <a href={`#${item.id}`} className="cp-toc-link">
                <span className="cp-toc-num">{String(index + 1).padStart(2, "0")}</span>
                <span className="cp-toc-label">{item.label}</span>
                <span className="cp-toc-dots" aria-hidden />
              </a>
            </li>
          ))}
        </ol>
      </section>

      {doc.sections.map((section) => {
        if (section.id === "vision-mission") {
          return (
            <section key={section.id} id={section.id} className="cp-page cp-section">
              <SectionHero section={section} />
              <div className="cp-mission-grid">
                {(section.cards || []).map((card) => (
                  <article key={card.title} className="cp-mission-card avoid-break">
                    <p className="cp-kicker">{card.title}</p>
                    <p className="cp-mission-text">{card.description}</p>
                  </article>
                ))}
              </div>
            </section>
          );
        }

        if (section.id === "partners") {
          return (
            <section key={section.id} id={section.id} className="cp-page cp-section">
              <SectionHero section={{ ...section, image: undefined }} />
              <CardGrid cards={section.cards || []} variant="logo" />
            </section>
          );
        }

        if (section.id === "contact") {
          return (
            <section key={section.id} id={section.id} className="cp-page cp-section">
              <SectionHero section={section} />
              <div className="cp-contact-grid avoid-break">
                <div>
                  <h3 className="cp-h3">Commercial & general</h3>
                  <ul className="cp-contact-list">
                    {doc.contact.email ? <li>Email: {doc.contact.email}</li> : null}
                    {doc.contact.salesEmail ? (
                      <li>Sales: {doc.contact.salesEmail}</li>
                    ) : null}
                    {doc.contact.supportEmail ? (
                      <li>Support: {doc.contact.supportEmail}</li>
                    ) : null}
                    {doc.contact.careersEmail ? (
                      <li>Careers: {doc.contact.careersEmail}</li>
                    ) : null}
                    {doc.contact.phone ? <li>Phone: {doc.contact.phone}</li> : null}
                    {doc.contact.salesPhone ? (
                      <li>Sales phone: {doc.contact.salesPhone}</li>
                    ) : null}
                    {doc.contact.supportPhone ? (
                      <li>Support phone: {doc.contact.supportPhone}</li>
                    ) : null}
                  </ul>
                </div>
                <div>
                  <h3 className="cp-h3">Office</h3>
                  <ul className="cp-contact-list">
                    {doc.contact.address ? <li>{doc.contact.address}</li> : null}
                    {doc.contact.hours ? <li>Hours: {doc.contact.hours}</li> : null}
                    <li>Web: {doc.contact.website}</li>
                  </ul>
                </div>
              </div>
            </section>
          );
        }

        return (
          <section key={section.id} id={section.id} className="cp-page cp-section">
            <SectionHero section={section} />
            {section.bullets && section.bullets.length > 0 ? (
              <ul className="cp-bullets avoid-break">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
            {section.body?.map((block) => (
              <div key={block.title} className="cp-block avoid-break">
                <h3 className="cp-h3">{block.title}</h3>
                {block.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="cp-copy">
                    {p}
                  </p>
                ))}
              </div>
            ))}
            {section.cards && section.cards.length > 0 ? (
              <CardGrid cards={section.cards} />
            ) : null}
          </section>
        );
      })}

      {/* Footer band */}
      <section className="cp-page cp-footer-band" id="footer-info">
        <div className="cp-footer-top avoid-break">
          <Image
            src={doc.brand.logo}
            alt={doc.brand.name}
            width={200}
            height={80}
            unoptimized
            className="cp-footer-logo"
          />
          <p className="cp-footer-tag">{doc.footer.tagline}</p>
        </div>
        <div className="cp-footer-cols">
          {doc.footer.columns.map((col) => (
            <div key={col.title} className="cp-footer-col avoid-break">
              <h4 className="cp-footer-h">{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>{link.label}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="cp-footer-legal avoid-break">
          <p>
            © {year} {doc.footer.copyright}. All rights reserved.
          </p>
          <p>{doc.footer.legal.map((l) => l.label).join(" · ")}</p>
          <p className="cp-footer-gen">
            Generated {new Date(doc.generatedAt).toLocaleDateString("en-GB")} from
            live website content · {doc.brand.url}
          </p>
        </div>
      </section>
    </div>
  );
}

const PRINT_CSS = `
  .cp-root {
    --green: #15be40;
    --blue: #0096ff;
    --navy: #001434;
    --ink: #1f1f1f;
    --muted: #595959;
    --fog: #f4f4f4;
    --line: #e5e5e5;
    --white: #ffffff;
    color: var(--ink);
    background: var(--white);
    font-family: "Inter", "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 11pt;
    line-height: 1.55;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .cp-root * {
    box-sizing: border-box;
  }

  .cp-page {
    position: relative;
  }

  .cp-section,
  .cp-toc,
  .cp-footer-band {
    break-before: page;
    page-break-before: always;
    padding: 0 0 8mm;
  }

  .cp-cover {
    break-after: page;
    page-break-after: always;
  }

  .avoid-break {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .cp-kicker {
    margin: 0 0 6px;
    font-size: 9pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--blue);
  }

  .cp-h2 {
    margin: 0 0 10px;
    font-family: "Space Grotesk", "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 22pt;
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
    color: var(--navy);
  }

  .cp-h3 {
    margin: 0 0 6px;
    font-family: "Space Grotesk", "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 12.5pt;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--navy);
  }

  .cp-lead {
    margin: 0 0 14px;
    max-width: 170mm;
    font-size: 11.5pt;
    color: var(--muted);
  }

  .cp-copy {
    margin: 0 0 8px;
    color: var(--ink);
    font-size: 10pt;
  }

  .cp-section-hero {
    margin-bottom: 12px;
  }

  .cp-hero-image {
    position: relative;
    margin-top: 12px;
    width: 100%;
    height: 62mm;
    overflow: hidden;
    border-radius: 2px;
    background: var(--fog);
  }

  .cp-hero-image .cp-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .cp-img {
    display: block;
    max-width: 100%;
    height: auto;
  }

  .cp-block {
    margin: 0 0 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--line);
  }

  .cp-bullets {
    margin: 0 0 14px;
    padding-left: 18px;
    color: var(--ink);
  }

  .cp-bullets li {
    margin-bottom: 4px;
  }

  .cp-card-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 12px;
    margin-top: 8px;
  }

  .cp-card-grid--logo {
    grid-template-columns: 1fr 1fr 1fr;
  }

  .cp-card {
    border: 1px solid var(--line);
    background: linear-gradient(180deg, #ffffff 0%, #fbfcfe 100%);
    padding: 10px;
    border-radius: 2px;
  }

  .cp-card-media {
    position: relative;
    width: 100%;
    height: 36mm;
    margin-bottom: 8px;
    overflow: hidden;
    background: var(--fog);
  }

  .cp-card-media .cp-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .cp-card-logo {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 22mm;
    margin-bottom: 8px;
    background: #fff;
    border: 1px solid var(--line);
  }

  .cp-card-logo .cp-img {
    max-height: 16mm;
    width: auto;
    max-width: 90%;
    object-fit: contain;
  }

  .cp-mission-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .cp-mission-card {
    padding: 14px 16px;
    border-left: 3px solid var(--green);
    background: var(--fog);
  }

  .cp-mission-text {
    margin: 4px 0 0;
    font-size: 12pt;
    line-height: 1.5;
    color: var(--navy);
    font-family: "Space Grotesk", "Helvetica Neue", Helvetica, Arial, sans-serif;
  }

  .cp-contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-top: 8px;
  }

  .cp-contact-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .cp-contact-list li {
    margin-bottom: 6px;
    font-size: 10.5pt;
  }

  /* Cover */
  .cp-cover {
    position: relative;
    min-height: 277mm;
    overflow: hidden;
    color: #fff;
  }

  .cp-cover-bg {
    position: absolute;
    inset: 0;
  }

  .cp-cover-img {
    object-fit: cover;
  }

  .cp-cover-scrim {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(120deg, rgba(0, 20, 52, 0.92) 0%, rgba(0, 20, 52, 0.72) 48%, rgba(0, 150, 255, 0.35) 100%),
      linear-gradient(0deg, rgba(0, 0, 0, 0.45), transparent 55%);
  }

  .cp-cover-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    min-height: 277mm;
    padding: 18mm 16mm 20mm;
  }

  .cp-cover-logo {
    width: 52mm;
    height: auto;
    margin-bottom: auto;
    filter: brightness(0) invert(1);
  }

  .cp-cover-eyebrow {
    margin: 0 0 8px;
    font-size: 10pt;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--green);
  }

  .cp-cover-title {
    margin: 0;
    font-family: "Space Grotesk", "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 42pt;
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 1.05;
  }

  .cp-cover-brand {
    margin: 10px 0 0;
    font-size: 16pt;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.92);
  }

  .cp-cover-sub {
    margin: 14px 0 0;
    max-width: 150mm;
    font-size: 11pt;
    line-height: 1.55;
    color: rgba(255, 255, 255, 0.82);
  }

  .cp-cover-rule {
    width: 28mm;
    height: 3px;
    margin: 18px 0 12px;
    background: linear-gradient(90deg, var(--green), var(--blue));
  }

  .cp-cover-tag {
    margin: 0;
    font-size: 12pt;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .cp-cover-meta {
    margin: 18px 0 0;
    font-size: 9pt;
    color: rgba(255, 255, 255, 0.65);
  }

  /* TOC */
  .cp-toc-list {
    margin: 18px 0 0;
    padding: 0;
    list-style: none;
  }

  .cp-toc-item {
    margin: 0;
    border-bottom: 1px solid var(--line);
  }

  .cp-toc-link {
    display: flex;
    align-items: baseline;
    gap: 10px;
    padding: 9px 0;
    color: inherit;
    text-decoration: none;
  }

  .cp-toc-num {
    flex: 0 0 auto;
    font-family: "Space Grotesk", "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 11pt;
    font-weight: 700;
    color: var(--blue);
  }

  .cp-toc-label {
    flex: 0 1 auto;
    font-size: 12pt;
    font-weight: 600;
    color: var(--navy);
  }

  .cp-toc-dots {
    flex: 1 1 auto;
    border-bottom: 1px dotted #c8c8c8;
    transform: translateY(-4px);
  }

  /* Footer band */
  .cp-footer-band {
    background: linear-gradient(180deg, #f7f9fc 0%, #ffffff 100%);
  }

  .cp-footer-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--line);
  }

  .cp-footer-logo {
    width: 42mm;
    height: auto;
  }

  .cp-footer-tag {
    margin: 0;
    font-size: 11pt;
    font-weight: 600;
    color: var(--navy);
  }

  .cp-footer-cols {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 10px;
    margin: 14px 0;
  }

  .cp-footer-h {
    margin: 0 0 6px;
    font-size: 9pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--blue);
  }

  .cp-footer-col ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .cp-footer-col li {
    margin-bottom: 3px;
    font-size: 8.5pt;
    color: var(--muted);
  }

  .cp-footer-legal {
    padding-top: 10px;
    border-top: 1px solid var(--line);
    font-size: 8.5pt;
    color: var(--muted);
  }

  .cp-footer-legal p {
    margin: 0 0 4px;
  }

  .cp-footer-gen {
    margin-top: 8px !important;
    color: #8a8a8a;
  }

  @page {
    size: A4 portrait;
    margin: 12mm 12mm 16mm;
  }

  @media screen {
    .cp-root {
      max-width: 210mm;
      margin: 0 auto;
      background: #fff;
      box-shadow: 0 0 0 1px #e5e5e5;
    }
    .cp-section,
    .cp-toc,
    .cp-footer-band,
    .cp-cover {
      padding: 14mm 12mm;
      border-bottom: 1px dashed #ddd;
    }
    .cp-cover {
      padding: 0;
    }
    .cp-cover-content {
      padding: 18mm 16mm 20mm;
    }
  }
`;
