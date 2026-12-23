import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { SiteDocument } from "@/components/site-document";
import { SiteNotFound } from "@/components/site-not-found";

export const metadata: Metadata = { title: `Page not found | ${profile.name}` };

export default function GlobalNotFound() {
  return <SiteDocument locale="en"><SiteNotFound locale="en" /></SiteDocument>;
}
