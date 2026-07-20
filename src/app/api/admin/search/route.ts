import { NextResponse } from "next/server";
import { getAdminSession } from "@/cms/auth";
import { readDatabase } from "@/cms/store";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false }, { status: 401 });

  const q = (new URL(request.url).searchParams.get("q") || "").toLowerCase().trim();
  if (!q) return NextResponse.json({ ok: true, data: [] });

  const db = await readDatabase();
  const results: { type: string; title: string; href: string }[] = [];

  const push = (type: string, title: string, href: string) => {
    if (title.toLowerCase().includes(q)) results.push({ type, title, href });
  };

  for (const key of [
    "products",
    "solutions",
    "services",
    "industries",
    "projects",
    "partners",
    "careers",
    "resources",
  ] as const) {
    for (const item of db[key]) {
      push(key, item.title, `/admin/${key}`);
    }
  }

  for (const m of db.media) {
    if (
      m.name.toLowerCase().includes(q) ||
      m.alt.toLowerCase().includes(q)
    ) {
      results.push({ type: "media", title: m.name, href: "/admin/media" });
    }
  }

  for (const f of db.formSubmissions) {
    if (
      f.name.toLowerCase().includes(q) ||
      f.email.toLowerCase().includes(q) ||
      f.subject.toLowerCase().includes(q)
    ) {
      results.push({
        type: "form",
        title: `${f.name} - ${f.subject}`,
        href: "/admin/forms",
      });
    }
  }

  for (const u of db.users) {
    push("user", u.name || u.username, "/admin/users");
  }

  push("page", "Hero", "/admin/hero");
  push("page", "About", "/admin/about");
  push("page", "SEO", "/admin/seo");
  push("page", "Settings", "/admin/settings");

  return NextResponse.json({ ok: true, data: results.slice(0, 30) });
}
