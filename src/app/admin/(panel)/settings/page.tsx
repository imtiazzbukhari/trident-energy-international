import { SingletonEditor } from "@/components/admin/SingletonEditor";

export default function Page() {
  return (
    <SingletonEditor
      singletonKey="settings"
      title="Global Settings"
      description="Site identity, maintenance, security, and webhooks. Analytics and SMTP are managed under Integrations."
      fields={[
        { key: "siteName", label: "Company / site name" },
        { key: "siteUrl", label: "Site URL", type: "url" },
        { key: "logoUrl", label: "Logo URL", span: 2 },
        { key: "faviconUrl", label: "Favicon URL", span: 2 },
        { key: "copyright", label: "Copyright", span: 2 },
        { key: "notifyEmail", label: "Fallback notification email" },
        { key: "webhookUrl", label: "Webhook URL", span: 2 },
        { key: "sessionTimeoutMinutes", label: "Session timeout (minutes)" },
        { key: "maintenanceMode", label: "Maintenance mode", type: "checkbox" },
        { key: "require2fa", label: "Require 2FA", type: "checkbox" },
        { key: "autoBackupEnabled", label: "Auto backup enabled", type: "checkbox" },
      ]}
    />
  );
}
