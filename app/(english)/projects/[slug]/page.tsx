import { ProjectPage, projectMetadata } from "@/components/project-page";
import { projects } from "@/content/projects";

type Props = PageProps<"/projects/[slug]">;

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return projectMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectPage slug={(await params).slug} locale="en" />;
}
