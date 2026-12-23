"use client";
import Link from "next/link";
import clsx from "clsx";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MotionConfig } from "motion/react";
import { useLang } from "../../context/language";
import { useTitle } from "../../context/useTitle";
import { usePortfolio } from "../../context/PortfolioContext";
import { projectHref } from "../../data/case-studies";
import { localize } from "../../data/projects";
import PageShell from "../home/PageShell";
import { Preview } from "../home/Previews";
import { Contact, Footer } from "../home/Sections";
import SiteNav from "../home/SiteNav";
import CaseStudy from "./CaseStudy";

function BackLink() {
  const { t } = useLang();
  return (
    <Link href="/#work" className="group inline-flex h-12 items-center gap-2 font-medium">
      <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
      {t("กลับไปหน้าผลงาน", "Back to projects")}
    </Link>
  );
}

function Pager({ projects, index }) {
  const { t } = useLang();
  const links = [
    [t("โปรเจกต์ก่อนหน้า", "Previous project"), projects[index - 1]],
    [t("โปรเจกต์ถัดไป", "Next project"), projects[index + 1]],
  ];
  if (!links.some(([, project]) => project)) return null;
  return (
    <nav aria-label={t("โปรเจกต์อื่น", "Other projects")} className="wrap grid border-y border-line md:grid-cols-2">
      {links.map(([label, project], i) =>
        project ? (
          <Link
            key={label}
            href={projectHref(project)}
            className={clsx("group py-8 md:py-10", i === 1 && "md:col-start-2 md:border-l md:border-line md:pl-10 md:text-right", i === 0 && "max-md:border-b max-md:last:border-b-0 border-line md:pr-10")}
          >
            <span className={clsx("flex items-center gap-2 text-[15px] text-muted", i === 1 && "md:justify-end")}>
              {i === 0 && <ArrowLeft size={16} aria-hidden="true" />}
              {label}
              {i === 1 && <ArrowRight size={16} aria-hidden="true" />}
            </span>
            <span className="mt-2 inline-block font-display text-[24px] font-semibold leading-[1.35] tracking-[-0.01em]">
              <span className="text-link !bg-[length:100%_0] group-hover:!bg-[length:100%_6px]">{project.name}</span>
            </span>
          </Link>
        ) : null,
      )}
    </nav>
  );
}

// A project page: header, cover, facts, case study and pager. studies holds the
// case study in both languages, or is missing when the project has none.
export default function ProjectPage({ id, fallback, studies }) {
  const { lang, t } = useLang();
  const { projects: saved, hydrated } = usePortfolio();
  const projects = saved.map((p) => localize(p, lang));
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index] ?? localize(fallback, lang);
  const study = studies?.[lang];
  const { lead, facts, stack, coverRatio = "4 / 3" } = study ?? {};
  const name = project?.name;

  useTitle(name && `${name} | Wongsathorn Phumthong`);

  if (!project) {
    return (
      <PageShell>
        <SiteNav />
        <main className="wrap py-20">
          <h1 className="page-title">{hydrated ? t("ไม่พบโปรเจกต์นี้", "Project not found") : t("กำลังโหลด", "Loading")}</h1>
          <div className="mt-6"><BackLink /></div>
        </main>
      </PageShell>
    );
  }

  const tech = stack ?? project.stack?.split(",").map((s) => s.trim());
  return (
    <MotionConfig reducedMotion="user">
      <PageShell>
        <SiteNav />
        <main id="top">
          <header className="wrap pb-14 pt-6 md:pb-20">
            <BackLink />
            <div className="cols mt-6 items-center gap-y-10">
              <div className="col-span-full lg:col-span-6 lg:pr-12">
                <h1 className="font-display text-[clamp(32px,4.2vw,54px)] font-semibold leading-[1.3] tracking-[-0.02em] text-balance">
                  {project.name}
                </h1>
                <p className="mt-6 max-w-[36em]">{lead ?? project.description}</p>
                {(project.url || project.repo) && (
                  <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{t("เปิดเว็บจริง", "Open live site")}</a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-link">{t("ดูโค้ดบน GitHub", "View code on GitHub")}</a>
                    )}
                  </div>
                )}
                {project.url && project.urlNote && (
                  <p className="mt-4 text-[15px] text-muted">{project.urlNote}</p>
                )}
              </div>
              <figure className="col-span-full lg:col-span-6">
                <div
                  className={clsx("relative overflow-hidden rounded-[6px] border border-line", coverRatio === "4 / 5" && "max-w-[440px]")}
                  style={{ aspectRatio: coverRatio }}
                >
                  <Preview project={project} priority />
                </div>
                {!project.image && project.preview && (
                  <figcaption className="mt-3 text-[15px] text-muted">{t("ภาพจำลองหน้าจอ ใช้ข้อมูลตัวอย่าง", "Illustration of the screen, with sample data")}</figcaption>
                )}
              </figure>
            </div>
            {facts && (
              <dl className="mt-14 grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
                {facts.map(([label, value]) => (
                  <div key={label} className="border-b border-line py-5 pr-6">
                    <dt className="text-[15px] text-muted">{label}</dt>
                    <dd className="mt-1 font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {tech?.length > 0 && (
              <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <h2 className="text-[15px] text-muted">{t("เทคโนโลยี", "Technology")}</h2>
                <ul className="flex flex-wrap gap-2" lang="en">
                  {tech.map((name) => (
                    <li key={name} className="rounded-[2px] border border-line bg-paper px-3 py-1 text-[15px]">{name}</li>
                  ))}
                </ul>
              </div>
            )}
          </header>
          {study && <CaseStudy study={study} />}
          {index >= 0 && <Pager projects={projects} index={index} />}
          <Contact />
        </main>
        <Footer />
      </PageShell>
    </MotionConfig>
  );
}
