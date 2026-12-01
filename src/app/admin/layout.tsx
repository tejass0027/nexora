import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · NEXORA Admin" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="flex min-h-dvh flex-col bg-silver-50">{children}</div>;
}
