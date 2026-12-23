import Link from "next/link";
import { Icon } from "./icon";
import { labels } from "@/content/labels";
import { type Locale } from "@/content/locale";

export function SiteNotFound({ locale }: { locale: Locale }) {
  const { error, home } = labels[locale];
  return (
    <div className="shell interior not-found">
      <p className="label">404</p>
      <h1>{error.title}</h1>
      <p>{error.description}</p>
      <div className="actions">
        <Link className="button button-primary" href={"/"}><Icon name="back" /> {error.back}</Link>
        <Link className="button button-secondary" href={"/#projects"}>{home.viewProjects} <Icon name="arrow" /></Link>
      </div>
    </div>
  );
}
