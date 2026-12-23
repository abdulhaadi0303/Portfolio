import type { Metadata } from "next";
import { SiteDocument } from "@/components/site-document";
import { profile } from "@/content/profile";
import { productionUrl } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: productionUrl,
  title: { default: `${profile.name} | Full-Stack Developer`, template: `%s | ${profile.name}` },
  applicationName: `${profile.name} Portfolio`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
