import type { Metadata } from "next";
import { SiteNotFound } from "@/components/site-not-found";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <SiteNotFound locale="en" />;
}
