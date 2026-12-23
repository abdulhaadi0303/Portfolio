import { HomePage } from "@/components/home-page";
import { homeMetadata } from "@/content/site";

export const metadata = homeMetadata;

export default function Home() {
  return <HomePage locale="en" />;
}
