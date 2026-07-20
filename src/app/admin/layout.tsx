import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Admin | Trident Energy",
    template: "%s | Trident Admin",
  },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
