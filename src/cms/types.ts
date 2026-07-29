export type PublishStatus = "draft" | "published" | "archived";

export type CmsRole =
  | "super_admin"
  | "admin"
  | "editor"
  | "content_manager"
  | "seo_manager"
  | "viewer";

export type CmsId = string;

export interface WorkflowFields {
  status: PublishStatus;
  publishAt?: string;
  unpublishAt?: string;
  updatedBy?: string;
}

export interface SeoFields {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  schemaJson: string;
  robotsIndex: boolean;
  sitemapInclude: boolean;
}

export interface CmsItemBase extends WorkflowFields, SeoFields {
  id: CmsId;
  title: string;
  slug: string;
  description: string;
  body: string;
  image: string;
  eyebrow?: string;
  createdAt: string;
  updatedAt: string;
}

export interface HeroContent {
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  videoUrl: string;
  posterImage: string;
  updatedAt: string;
  updatedBy?: string;
}

export interface AboutContent extends SeoFields {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  body: string;
  status: PublishStatus;
  updatedAt: string;
  updatedBy?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  salesEmail: string;
  supportEmail: string;
  careersEmail: string;
  salesPhone: string;
  supportPhone: string;
  emergencyPhone: string;
  emergencyContact: string;
  address: string;
  headOfficeAddress: string;
  officeLocations: string;
  hours: string;
  supportHours: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
  whatsapp: string;
  updatedAt: string;
}

export type ConnectionStatus =
  | "connected"
  | "disconnected"
  | "error"
  | "untested";

export interface Ga4Config {
  enabled: boolean;
  measurementId: string;
  connectionStatus: ConnectionStatus;
  lastTestedAt: string;
  lastError: string;
}

export interface GtmConfig {
  enabled: boolean;
  containerId: string;
  connectionStatus: ConnectionStatus;
  lastTestedAt: string;
  lastError: string;
}

export interface SearchConsoleConfig {
  enabled: boolean;
  verificationMetaTag: string;
  verificationToken: string;
  connectionStatus: ConnectionStatus;
}

export interface TrackingPixelConfig {
  enabled: boolean;
  id: string;
  connectionStatus: ConnectionStatus;
  lastTestedAt: string;
  lastError: string;
}

export interface GoogleMapsConfig {
  enabled: boolean;
  apiKey: string;
  defaultEmbedUrl: string;
  connectionStatus: ConnectionStatus;
  lastTestedAt: string;
  lastError: string;
}

export interface RecaptchaConfig {
  enabled: boolean;
  siteKey: string;
  secretKey: string;
  version: "v2" | "v3";
  connectionStatus: ConnectionStatus;
  lastTestedAt: string;
  lastError: string;
}

export interface IntegrationsConfig {
  ga4: Ga4Config;
  gtm: GtmConfig;
  searchConsole: SearchConsoleConfig;
  clarity: TrackingPixelConfig;
  metaPixel: TrackingPixelConfig;
  linkedinInsight: TrackingPixelConfig;
  googleMaps: GoogleMapsConfig;
  recaptcha: RecaptchaConfig;
  updatedAt: string;
}

export interface BackupRecord {
  id: string;
  createdAt: string;
  trigger: "manual" | "daily" | "weekly";
  sizeBytes: number;
  blobUrl?: string;
  note?: string;
}

export type SmtpEncryption = "none" | "ssl" | "tls";

export interface SmtpConfig {
  enabled: boolean;
  host: string;
  port: string;
  encryption: SmtpEncryption;
  username: string;
  password: string;
  senderName: string;
  senderEmail: string;
  replyToEmail: string;
  adminEmail: string;
  connectionStatus: ConnectionStatus;
  lastTestedAt: string;
  lastError: string;
  updatedAt: string;
}

export interface WhatsAppDepartment {
  id: string;
  name: string;
  number: string;
  enabled: boolean;
  greeting: string;
}

export type WhatsAppVisibility =
  | "entire"
  | "homepage"
  | "contact"
  | "products"
  | "solutions";

export interface WhatsAppConfig {
  enabled: boolean;
  businessNumber: string;
  countryCode: string;
  defaultGreeting: string;
  offlineMessage: string;
  workingHours: string;
  departments: WhatsAppDepartment[];
  showOnDesktop: boolean;
  showOnMobile: boolean;
  position: "left" | "right";
  buttonStyle: "solid" | "outline" | "minimal";
  customIconUrl: string;
  ctaText: string;
  visibility: WhatsAppVisibility;
  autoMessages: string[];
  updatedAt: string;
}

export interface CompanyProfile {
  companyName: string;
  legalCompanyName: string;
  brandName: string;
  registrationNumber: string;
  taxVatNumber: string;
  foundedYear: string;
  ceo: string;
  description: string;
  mission: string;
  vision: string;
  coreValues: string;
  headOfficeAddress: string;
  officeLocations: string;
  phone: string;
  salesPhone: string;
  supportPhone: string;
  emergencyPhone: string;
  email: string;
  salesEmail: string;
  supportEmail: string;
  careersEmail: string;
  businessHours: string;
  googleMapsUrl: string;
  googleMapsEmbed: string;
  copyrightText: string;
  footerDescription: string;
  companyLogo: string;
  darkLogo: string;
  lightLogo: string;
  favicon: string;
  updatedAt: string;
}

export type SocialPlatformId =
  | "linkedin"
  | "facebook"
  | "instagram"
  | "youtube"
  | "twitter"
  | "whatsapp"
  | "wechat"
  | "telegram"
  | "tiktok"
  | "pinterest"
  | "threads";

export interface SocialPlatform {
  id: SocialPlatformId;
  label: string;
  url: string;
  enabled: boolean;
  openInNewTab: boolean;
  showInHeader: boolean;
  showInFooter: boolean;
  showOnContact: boolean;
  showFloating: boolean;
}

export interface SocialLinks {
  platforms: SocialPlatform[];
  updatedAt: string;
}

export interface SeoDefaults extends SeoFields {
  siteTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  twitterHandle: string;
  updatedAt: string;
}

export interface GlobalSettings {
  siteName: string;
  siteUrl: string;
  logoUrl: string;
  faviconUrl: string;
  primaryLocale: string;
  supportLocales: string[];
  maintenanceMode: boolean;
  copyright: string;
  analyticsGaId: string;
  analyticsGtmId: string;
  smtpHost: string;
  smtpPort: string;
  smtpUser: string;
  smtpPass: string;
  smtpFrom: string;
  webhookUrl: string;
  notifyEmail: string;
  sessionTimeoutMinutes: number;
  require2fa: boolean;
  autoBackupEnabled: boolean;
  autoBackupCron: string;
  /** Public Blob/CDN URL for the full Website PDF clone (optional). */
  websitePdfUrl: string;
  updatedAt: string;
}

export interface FooterLink {
  id: string;
  label: string;
  href: string;
}

export interface FooterColumn {
  id: string;
  title: string;
  links: FooterLink[];
}

export interface FooterContent {
  tagline: string;
  copyright: string;
  columns: FooterColumn[];
  legalLinks: FooterLink[];
  updatedAt: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  mimeType: string;
  size: number;
  alt: string;
  caption: string;
  folder: string;
  width?: number;
  height?: number;
  optimizedUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaFolder {
  id: string;
  name: string;
  parentId: string | null;
  createdAt: string;
}

export interface CareerItem extends CmsItemBase {
  location: string;
  department: string;
  type: string;
  applyUrl: string;
  href: string;
}

export interface ProjectItem extends CmsItemBase {
  client: string;
  location: string;
  year: string;
  outcome: string;
  href: string;
}

export interface PartnerItem extends CmsItemBase {
  website: string;
  logo: string;
  href: string;
}

export interface ResourceItem extends CmsItemBase {
  category: string;
  fileUrl: string;
  fileType: string;
  href: string;
}

export interface CollectionItem extends CmsItemBase {
  href: string;
}

export type CollectionKey =
  | "products"
  | "solutions"
  | "services"
  | "industries"
  | "projects"
  | "partners"
  | "careers"
  | "resources";

export interface HomepageSection {
  id: string;
  key: string;
  label: string;
  enabled: boolean;
}

export interface RevisionEntry {
  id: string;
  entityType: string;
  entityId: string;
  snapshot: unknown;
  editor: string;
  createdAt: string;
  note?: string;
}

export interface FormSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  subject: string;
  message: string;
  attachmentName?: string;
  status: "new" | "read" | "replied" | "spam";
  ip: string;
  userAgent: string;
  browser: string;
  emailStatus: "pending" | "sent" | "failed" | "skipped";
  createdAt: string;
  repliedAt?: string;
  replyNote?: string;
}

export interface CmsUser {
  id: string;
  username: string;
  name: string;
  email: string;
  role: CmsRole;
  passwordHash: string;
  active: boolean;
  twoFactorEnabled: boolean;
  twoFactorSecret?: string;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginHistoryEntry {
  id: string;
  userId: string;
  username: string;
  ip: string;
  userAgent: string;
  success: boolean;
  createdAt: string;
}

export interface ActivityEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  createdAt: string;
}

export interface NotificationEntry {
  id: string;
  type: "success" | "error" | "info" | "warning";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AnalyticsSnapshot {
  pageViews: number;
  visitors: number;
  formSubmissions: number;
  downloads: number;
  topPages: { path: string; views: number }[];
  countries: { name: string; value: number }[];
  devices: { name: string; value: number }[];
  updatedAt: string;
}

export interface CmsDatabase {
  version: number;
  hero: HeroContent;
  about: AboutContent;
  contact: ContactInfo;
  seo: SeoDefaults;
  settings: GlobalSettings;
  social: SocialLinks;
  footer: FooterContent;
  integrations: IntegrationsConfig;
  smtp: SmtpConfig;
  whatsapp: WhatsAppConfig;
  company: CompanyProfile;
  homepage: HomepageSection[];
  media: MediaAsset[];
  mediaFolders: MediaFolder[];
  products: CollectionItem[];
  solutions: CollectionItem[];
  services: CollectionItem[];
  industries: CollectionItem[];
  projects: ProjectItem[];
  partners: PartnerItem[];
  careers: CareerItem[];
  resources: ResourceItem[];
  revisions: RevisionEntry[];
  formSubmissions: FormSubmission[];
  users: CmsUser[];
  loginHistory: LoginHistoryEntry[];
  activity: ActivityEntry[];
  notifications: NotificationEntry[];
  analytics: AnalyticsSnapshot;
  passwordResets: { token: string; userId: string; expiresAt: string }[];
  backups: BackupRecord[];
}

export const emptySeo = (): SeoFields => ({
  metaTitle: "",
  metaDescription: "",
  keywords: "",
  canonicalUrl: "",
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
  twitterTitle: "",
  twitterDescription: "",
  twitterImage: "",
  schemaJson: "",
  robotsIndex: true,
  sitemapInclude: true,
});
