"use client";
import Link from "next/link";
import clsx from "clsx";
import { useLang } from "../../context/language";
import { usePortfolio } from "../../context/PortfolioContext";
import { projectHref } from "../../data/case-studies";
import { localize } from "../../data/projects";
import { Preview } from "./Previews";
import { FadeUp } from "./ui";
import { useContent } from "./useContent";

export function Stack() {
  const { STACK } = useContent();
  const { t } = useLang();
  return (
    <section id="stack" className="border-y border-line py-8">
      <FadeUp className="wrap">
        <h2 className="meta text-muted">001/ {t("เทคโนโลยีหลัก", "Core stack")}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 text-muted md:grid-cols-3 lg:flex lg:justify-between">
          {STACK.map(([name, tag]) => (
            <li key={name}>
              <p className="whitespace-nowrap font-display text-[22px] font-semibold leading-tight tracking-[-0.03em] md:text-[24px]">{name}</p>
              <p className="meta">{tag}</p>
            </li>
          ))}
        </ul>
      </FadeUp>
    </section>
  );
}

// Size, offset and note corner for each slot in the loose grid. Repeats every four.
const LAYOUT = [
  { card: "md:col-span-7", ratio: "aspect-[4/3]", note: "right-4 md:-right-10 rotate-2" },
  { card: "md:col-span-4 md:col-start-9 md:self-end md:mb-20", ratio: "aspect-[4/5]", note: "right-4 md:right-auto md:-left-8 -rotate-3" },
  { card: "md:col-span-4", ratio: "aspect-[4/5]", note: "right-4 md:-right-8 -rotate-2" },
  { card: "md:col-span-7 md:col-start-6 md:mt-28", ratio: "aspect-[4/3]", note: "right-4 rotate-3" },
];

export function Work() {
  const { projects } = usePortfolio();
  const { lang, t } = useLang();
  return (
    <section id="work" className="section wrap">
      <FadeUp className="cols mb-14 items-baseline gap-y-4">
        <p className="meta col-span-full text-muted md:col-span-3">002/ {t("ผลงาน", "Work")}</p>
        <h2 className="title col-span-full md:col-start-4">{t("ผลงานที่ผ่านมา", "Selected work")}</h2>
      </FadeUp>
      <div className="cols gap-y-14 md:gap-y-16">
        {projects.map((saved, i) => {
          const project = localize(saved, lang);
          const { card, ratio, note } = LAYOUT[i % LAYOUT.length];
          const { name, year, stack, url, urlNote, repo, insight } = project;
          return (
            <FadeUp as="article" key={project.id} className={clsx("col-span-full", card)}>
              <div className="group relative transition-transform duration-300 ease-out hover:-translate-y-1">
                <div className="relative">
                  <div className={clsx("relative overflow-hidden rounded-[6px] border border-line", ratio)}>
                    <Preview project={project} />
                  </div>
                  {insight && (
                    <p className={clsx("note absolute -bottom-8 w-[196px]", note)}>{insight}</p>
                  )}
                </div>
                <h3 className="mt-12 max-w-[14em] font-display text-[28px] font-semibold leading-[1.3] tracking-[-0.01em] md:text-[32px]">
                  {/* Stretched over the whole card; the outside links sit above it. */}
                  <Link href={projectHref(project)} className="after:absolute after:inset-0">
                    {name}
                  </Link>
                </h3>
                <p aria-hidden="true" className="mt-3">
                  <span className="text-link group-hover:!bg-[length:100%_100%]">{t("อ่านรายละเอียดโปรเจกต์", "Read the case study")}</span>
                </p>
                <div className="meta mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-muted">
                  {year && <span>{year}</span>}
                  {stack && <span>{stack}</span>}
                  {[[t("เว็บจริง", "Live site"), url], [t("โค้ด", "Code"), repo]].map(
                    ([label, href]) =>
                      href && (
                        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${name}`} className="text-link relative z-10 py-1 text-ink">
                          {label}
                        </a>
                      ),
                  )}
                </div>
                {url && urlNote && <p className="mt-2 text-[15px] text-muted">{t("เว็บจริง", "Live site")}: {urlNote}</p>}
              </div>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
}
