"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { useLang } from "../../context/language";
import { useReducedMotion } from "../../context/useReducedMotion";
import { SKILL_CATEGORIES } from "../../data/skills";
import { EASE, FadeUp, Mark } from "./ui";

// Where each card lies before it is sorted, placed by hand so it is the same on
// every visit: [left, top (both 0 to 1), degrees]
const SCATTER = [
  [0.62, 0.04, -7], [0.03, 0.5, 5], [0.36, 0.92, -9], [0.88, 0.7, 8],
  [0.27, 0.02, 9], [0.72, 0.46, -5], [0.01, 0.96, -6], [0.48, 0.42, 11],
  [0.94, 0.12, 6], [0.15, 0.26, -11], [0.66, 0.95, 4], [0.31, 0.6, -4],
];

// One flat list, so the open card can be kept as an index.
const SKILLS = SKILL_CATEGORIES.flatMap(({ title, skills }) =>
  skills.map((skill) => ({ ...skill, category: title })),
);

function SkillCard({ i, row, sorted, open, onOpen }) {
  const { lang } = useLang();
  const reduced = useReducedMotion();
  const { name, icon: Icon } = SKILLS[i];
  const [x, y, tilt] = SCATTER[i];
  const spring = reduced
    ? { duration: 0 }
    : { type: "spring", stiffness: 120, damping: 18, delay: i * 0.04 };
  return (
    <motion.li
      layout="position"
      layoutDependency={sorted}
      className="wall-item"
      style={{ "--row": row, "--pair-row": Math.floor(row / 2), "--pair-col": row % 2, "--x": x, "--y": y }}
      initial={false}
      animate={{ rotate: sorted ? 0 : tilt }}
      transition={{ ...spring, layout: spring }}
    >
      <button type="button" className="note wall-note" aria-pressed={open} aria-controls="skill-detail" onClick={onOpen}>
        <Icon size={24} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
        <span>{name[lang]}</span>
      </button>
    </motion.li>
  );
}

function SkillDetail({ skill }) {
  const { lang, t } = useLang();
  const { category, name, description, details, technologies } = skill;
  return (
    <motion.div
      key={name.en}
      className="cols gap-y-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <div className="col-span-full lg:col-span-4 lg:pr-8">
        <p className="text-[15px] text-muted">{category[lang]}</p>
        <h3 className="mt-1 font-display text-[28px] font-semibold leading-[1.3] tracking-[-0.02em]">{name[lang]}</h3>
      </div>
      <div className="col-span-full lg:col-start-5">
        <p className="max-w-[38em] text-[19px] leading-[1.65]">{description[lang]}</p>
        <p className="mt-2 max-w-[42em] text-muted">{details[lang]}</p>
        <ul aria-label={t("เครื่องมือและวิธีที่ใช้", "Technologies and methods")} className="mt-5 flex flex-wrap gap-2">
          {technologies.map((item) => {
            const label = item[lang] ?? item;
            return <li key={label} className="rounded-[2px] border border-line bg-paper px-2.5 py-0.5 text-[14px]">{label}</li>;
          })}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Capabilities() {
  const { lang, t } = useLang();
  const wall = useRef(null);
  const detail = useRef(null);
  const inView = useInView(wall, { once: true, amount: 0.35 });
  const reduced = useReducedMotion();
  const [scattered, setScattered] = useState(null); // null until the visitor uses the button
  const [open, setOpen] = useState(0);
  const sorted = scattered === null ? inView || reduced : !scattered;

  // On a phone the details can be off screen, so bring them into view.
  const touched = useRef(false);
  useEffect(() => {
    if (touched.current) detail.current?.scrollIntoView({ block: "nearest" });
  }, [open]);

  const openCard = (i) => {
    touched.current = true;
    if (i === open) detail.current?.scrollIntoView({ block: "nearest" });
    setOpen(i);
  };

  return (
    <section id="skills" className="section overflow-x-clip bg-surface">
      <div className="wrap">
        <FadeUp className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <h2 className="title">
              {t("12 ทักษะ", "12 skills for")}<br />{t("สำหรับพัฒนา", "building ")}<Mark>{t("ระบบเว็บ", "web systems")}</Mark>
            </h2>
            <p className="mt-6 max-w-[36em]">
              {t(
                "นักพัฒนาซอฟต์แวร์ที่เข้าใจปัญหาของธุรกิจ ออกแบบแนวทางที่ใช้ได้จริง และเปลี่ยนแนวคิดให้เป็นเว็บแอปที่ใช้งานได้",
                "A Software Developer who understands business problems, designs practical solutions, and turns ideas into functional web applications.",
              )}
            </p>
          </div>
          <button type="button" className="text-link py-2" onClick={() => setScattered(sorted)}>
            {sorted ? t("กระจายการ์ด", "Scatter the cards") : t("จัดตามหมวด", "Sort by category")}
          </button>
        </FadeUp>

        <div ref={wall} className="wall" data-sorted={sorted}>
          {SKILL_CATEGORIES.map(({ title, skills }, group) => (
            <div key={title.en} className="wall-group" style={{ "--group": group }}>
              <h3 className="wall-head font-display text-[22px] font-semibold leading-[1.3] tracking-[-0.015em]">{title[lang]}</h3>
              <ul className="contents">
                {skills.map((skill, row) => {
                  const i = SKILLS.findIndex(({ name }) => name === skill.name);
                  return (
                    <SkillCard key={skill.name.en} i={i} row={row} sorted={sorted} open={i === open} onOpen={() => openCard(i)} />
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div
          ref={detail}
          id="skill-detail"
          aria-live="polite"
          className="mt-10 min-h-[380px] scroll-mb-6 border-t border-ink pt-6 sm:min-h-[260px] lg:min-h-[210px]"
        >
          <SkillDetail key={open} skill={SKILLS[open]} />
        </div>
      </div>
    </section>
  );
}
