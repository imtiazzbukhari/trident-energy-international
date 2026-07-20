import type { CmsRole } from "./types";

export type Permission =
  | "dashboard.view"
  | "content.read"
  | "content.write"
  | "content.publish"
  | "media.manage"
  | "forms.manage"
  | "seo.manage"
  | "users.manage"
  | "settings.manage"
  | "backup.manage"
  | "analytics.view";

const rolePermissions: Record<CmsRole, Permission[]> = {
  super_admin: [
    "dashboard.view",
    "content.read",
    "content.write",
    "content.publish",
    "media.manage",
    "forms.manage",
    "seo.manage",
    "users.manage",
    "settings.manage",
    "backup.manage",
    "analytics.view",
  ],
  admin: [
    "dashboard.view",
    "content.read",
    "content.write",
    "content.publish",
    "media.manage",
    "forms.manage",
    "seo.manage",
    "settings.manage",
    "backup.manage",
    "analytics.view",
  ],
  editor: [
    "dashboard.view",
    "content.read",
    "content.write",
    "media.manage",
    "analytics.view",
  ],
  content_manager: [
    "dashboard.view",
    "content.read",
    "content.write",
    "content.publish",
    "media.manage",
    "forms.manage",
    "analytics.view",
  ],
  seo_manager: [
    "dashboard.view",
    "content.read",
    "seo.manage",
    "analytics.view",
  ],
  viewer: ["dashboard.view", "content.read", "analytics.view"],
};

export function can(role: CmsRole, permission: Permission) {
  return rolePermissions[role]?.includes(permission) ?? false;
}

export function roleLabel(role: CmsRole) {
  return role
    .split("_")
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join(" ");
}
