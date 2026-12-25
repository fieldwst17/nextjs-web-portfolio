import { notFound, permanentRedirect } from "next/navigation";
import ProjectPage from "../../components/project/ProjectPage";
import { CASE_STUDIES, projectHref } from "../../data/case-studies";
import { inEnglish } from "../../data/case-studies.en";
import { SAMPLE_PROJECTS } from "../../data/projects";

function find(slug) {
  const study = CASE_STUDIES.find((s) => s.slug === slug);
  const id = study?.id ?? Number(slug);
  return { study, id, project: SAMPLE_PROJECTS.find((p) => p.id === id) };
}

export function generateStaticParams() {
  return SAMPLE_PROJECTS.map(({ id }) => ({
    slug: CASE_STUDIES.find((s) => s.id === id)?.slug ?? String(id),
  }));
}

export async function generateMetadata({ params }) {
  const { study, project } = find((await params).slug);
  if (!project) return {};
  const description = study?.lead ?? project.description;
  return {
    title: `${project.name} | Wongsathorn Phumthong`,
    description,
    openGraph: { title: project.name, description, type: "article", locale: "th_TH", images: [project.image ?? "/share.png"] },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { study, id, project } = find(slug);
  // /projects/2 and the like go to the one real address, with the case study.
  if (project && projectHref(project) !== `/projects/${slug}`) {
    permanentRedirect(projectHref(project));
  }
  // Projects added on the Manage page live in the browser until they are
  // exported, so in development an unknown id is looked up there instead.
  const local = process.env.NODE_ENV !== "production" && Number.isInteger(id);
  if (!project && !local) notFound();

  return (
    <ProjectPage
      id={id}
      fallback={project}
      studies={study && { th: study, en: inEnglish(study) }}
    />
  );
}
