"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Briefcase,
  Building2,
  DatabaseBackup,
  Factory,
  FileText,
  FolderOpen,
  FormInput,
  Handshake,
  ImageIcon,
  LayoutDashboard,
  Layers,
  Link2,
  LogOut,
  Mail,
  Megaphone,
  MessageCircle,
  Package,
  Phone,
  Plug,
  Search,
  Settings,
  Share2,
  Shield,
  Users,
  Wrench,
  BarChart3,
  PanelsTopLeft,
  Landmark,
} from "lucide-react";

const groups = [
  {
    title: "Overview",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
      { href: "/admin/homepage", label: "Homepage Builder", icon: PanelsTopLeft },
    ],
  },
  {
    title: "Content",
    items: [
      { href: "/admin/hero", label: "Hero", icon: Megaphone },
      { href: "/admin/about", label: "About", icon: Building2 },
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/solutions", label: "Solutions", icon: Layers },
      { href: "/admin/services", label: "Services", icon: Wrench },
      { href: "/admin/industries", label: "Industries", icon: Factory },
      { href: "/admin/projects", label: "Projects", icon: Briefcase },
      { href: "/admin/partners", label: "Partners", icon: Handshake },
      { href: "/admin/careers", label: "Careers", icon: Users },
      { href: "/admin/resources", label: "Resources", icon: FileText },
    ],
  },
  {
    title: "Integrations",
    items: [
      { href: "/admin/integrations", label: "Integrations Hub", icon: Plug },
      { href: "/admin/integrations/ga4", label: "Google Analytics 4", icon: BarChart3 },
      { href: "/admin/integrations/gtm", label: "Google Tag Manager", icon: Layers },
      {
        href: "/admin/integrations/search-console",
        label: "Search Console",
        icon: Search,
      },
      { href: "/admin/integrations/clarity", label: "Microsoft Clarity", icon: Activity },
      { href: "/admin/integrations/meta-pixel", label: "Meta Pixel", icon: Megaphone },
      { href: "/admin/integrations/linkedin", label: "LinkedIn Insight", icon: Link2 },
      { href: "/admin/integrations/google-maps", label: "Google Maps", icon: Landmark },
      { href: "/admin/integrations/recaptcha", label: "reCAPTCHA", icon: Shield },
      { href: "/admin/integrations/smtp", label: "SMTP Settings", icon: Mail },
      { href: "/admin/whatsapp", label: "WhatsApp", icon: MessageCircle },
    ],
  },
  {
    title: "Site",
    items: [
      { href: "/admin/company", label: "Company Profile", icon: Landmark },
      { href: "/admin/contact", label: "Global Contact", icon: Phone },
      { href: "/admin/forms", label: "Form Inbox", icon: FormInput },
      { href: "/admin/seo", label: "SEO Manager", icon: Search },
      { href: "/admin/media", label: "Media Library", icon: ImageIcon },
      { href: "/admin/settings", label: "Global Settings", icon: Settings },
      { href: "/admin/social", label: "Social Links", icon: Share2 },
      { href: "/admin/footer", label: "Footer", icon: Link2 },
    ],
  },
  {
    title: "System",
    items: [
      { href: "/admin/system", label: "System Health", icon: Activity },
      { href: "/admin/users", label: "Users & Roles", icon: Users },
      { href: "/admin/security", label: "Security", icon: Shield },
      { href: "/admin/backup", label: "Backup", icon: DatabaseBackup },
      { href: "/admin/activity", label: "Activity", icon: FolderOpen },
    ],
  },
];

export function AdminNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-white/10 px-5 py-5">
        <p className="text-[0.65rem] font-bold tracking-[0.16em] text-white/50 uppercase">
          Trident CMS
        </p>
        <p className="mt-1 text-sm font-semibold text-white">Enterprise Admin</p>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="mb-2 px-2 text-[0.65rem] font-bold tracking-[0.14em] text-white/40 uppercase">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : item.href === "/admin/integrations"
                      ? pathname === "/admin/integrations"
                      : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    data-active={active}
                    className="admin-nav-link"
                  >
                    <Icon className="size-4 shrink-0 opacity-80" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="admin-nav-link mb-1"
        >
          <FolderOpen className="size-4" />
          View website
        </a>
        <button type="button" onClick={logout} className="admin-nav-link w-full">
          <LogOut className="size-4" />
          Sign out
        </button>
      </div>
    </div>
  );
}
