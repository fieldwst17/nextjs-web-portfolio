"use client";
import { useMemo } from "react";
import Image from "next/image";
import { useLang } from "../../context/language";
import { AfterDiagram, BeforeDiagram } from "../home/Previews";
import Contents from "./Contents";
import { EntityDiagram, Layers, Steps } from "./Diagrams";

// ── Building blocks. Each renders nothing when its data is missing. ──

function Block({ title, children }) {
  return (
    <div className="mt-12">
      <h3 className="mb-5 font-display text-[22px] font-semibold leading-snug tracking-[-0.01em]">{title}</h3>
      {children}
    </div>
  );
}

function Rows({ title, items }) {
  if (!items?.length) return null;
  return (
    <Block title={title}>
      <dl className="border-b border-line">
        {items.map(([label, text]) => (
          <div key={text} className="grid gap-x-8 gap-y-1 border-t border-line py-4 md:grid-cols-[220px_1fr]">
            <dt className="font-medium">{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </Block>
  );
}

function List({ title, items }) {
  if (!items?.length) return null;
  return (
    <Block title={title}>
      <ul className="max-w-[44em] space-y-3">
        {items.map((text) => (
          <li key={text} className="flex gap-4">
            <span aria-hidden="true" className="mt-[0.6em] size-2 shrink-0 border border-ink bg-note" />
            {text}
          </li>
        ))}
      </ul>
    </Block>
  );
}

function Pair({ children }) {
  return <div className="grid gap-x-12 xl:grid-cols-2">{children}</div>;
}

const Summary = ({ children }) => children && <p className="max-w-[40em] text-[19px] leading-[1.75]">{children}</p>;

// ── Sections ──

function Problem({ summary, who, impact, why }) {
  const { t } = useLang();
  return (
    <>
      <Summary>{summary}</Summary>
      <Rows title={t("ใครเจอปัญหานี้", "Who has this problem")} items={who} />
      <List title={t("ผลกระทบของวิธีเดิม", "What the old way causes")} items={impact} />
      {why && (
        <Block title={t("ทำไมต้องใช้ซอฟต์แวร์", "Why software")}>
          <p className="max-w-[40em] rounded-[2px] bg-note p-5 md:p-6">{why}</p>
        </Block>
      )}
    </>
  );
}

function Analysis({ users, functional, nonFunctional, rules, stories, workflow }) {
  const { t } = useLang();
  return (
    <>
      <Rows title={t("ผู้ใช้และผู้เกี่ยวข้อง", "Users and stakeholders")} items={users} />
      <Pair>
        <List title={t("ระบบต้องทำอะไรได้", "What the system must do")} items={functional} />
        <List title={t("คุณภาพที่ต้องรักษา", "Qualities to keep")} items={nonFunctional} />
      </Pair>
      <List title={t("กฎทางธุรกิจ", "Business rules")} items={rules} />
      <Rows title={t("สิ่งที่ผู้ใช้อยากทำได้", "What users want to do")} items={stories} />
      {workflow && (
        <Block title={workflow.title}>
          <Steps items={workflow.steps} />
        </Block>
      )}
    </>
  );
}

function Design({ summary, architecture, erd, api, decisions }) {
  const { t } = useLang();
  return (
    <>
      <Summary>{summary}</Summary>
      {architecture && (
        <Block title={t("สถาปัตยกรรมระบบ", "System architecture")}>
          <Layers items={architecture} />
        </Block>
      )}
      {erd && (
        <Block title={t("โครงสร้างฐานข้อมูล", "Database structure")}>
          <EntityDiagram {...erd} />
        </Block>
      )}
      {api && (
        <Block title={t("API และการเชื่อมต่อ", "API and integration")}>
          <ul className="border-b border-line">
            {api.map(([method, path, text]) => (
              <li key={method + path} className="grid gap-x-6 gap-y-1 border-t border-line py-4 xl:grid-cols-[72px_260px_1fr]">
                <span className="font-mono text-[14px] leading-[1.9] text-muted">{method}</span>
                <code className="break-all font-mono text-[15px] leading-[1.8]">{path}</code>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </Block>
      )}
      {decisions && (
        <Block title={t("การตัดสินใจสำคัญ", "Key decisions")}>
          <div className="space-y-4">
            {decisions.map(({ title, why, alternative, tradeoff }) => (
              <article key={title} className="rounded-[6px] border border-line bg-surface p-5 md:p-7">
                <h4 className="text-[19px] font-medium leading-snug">{title}</h4>
                <p className="mt-3 max-w-[42em]">{why}</p>
                <dl className="mt-5 grid gap-x-8 gap-y-4 border-t border-line pt-5 md:grid-cols-2">
                  {[[t("ทางเลือกอื่น", "Alternative"), alternative], [t("ข้อแลกเปลี่ยน", "Trade-off"), tradeoff]].map(
                    ([label, text]) =>
                      text && (
                        <div key={label}>
                          <dt className="text-[15px] text-muted">{label}</dt>
                          <dd className="mt-1">{text}</dd>
                        </div>
                      ),
                  )}
                </dl>
              </article>
            ))}
          </div>
        </Block>
      )}
    </>
  );
}

function Feature({ title, text, frontend, backend, image }) {
  const { t } = useLang();
  return (
    <article className="border-t border-line py-10 first:border-t-0 first:pt-0">
      {image && (
        <a href={image} target="_blank" rel="noopener noreferrer" aria-label={t(`เปิดภาพ ${title} ขนาดเต็ม`, `Open the full-size image: ${title}`)} className="relative mb-7 block aspect-[1280/610] overflow-hidden rounded-[6px] border border-line">
          <Image src={image} alt={t(`หน้าจอ${title}`, `Screenshot: ${title}`)} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover object-top" />
        </a>
      )}
      <h3 className="font-display text-[24px] font-semibold leading-snug tracking-[-0.01em]">{title}</h3>
      <p className="mt-3 max-w-[42em]">{text}</p>
      <dl className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
        {[[t("ฝั่งหน้าจอ", "Frontend"), frontend], [t("ฝั่งเซิร์ฟเวอร์", "Backend"), backend]].map(
          ([label, value]) =>
            value && (
              <div key={label}>
                <dt className="text-[15px] text-muted">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ),
        )}
      </dl>
    </article>
  );
}

const DIAGRAMS = {
  stock: [
    [{ th: "ก่อน: อ่านแล้วค่อยเขียน", en: "Before: read, then write" }, BeforeDiagram],
    [{ th: "หลัง: UPDATE แบบมีเงื่อนไขคำสั่งเดียว", en: "After: one conditional UPDATE" }, AfterDiagram],
  ],
};

function Implementation({ features, diagram }) {
  const { lang } = useLang();
  return (
    <>
      {features?.map((feature) => <Feature key={feature.title} {...feature} />)}
      {diagram && (
        <Block title={diagram.title}>
          <div className="grid gap-6 md:grid-cols-2">
            {DIAGRAMS[diagram.type].map(([label, Drawing]) => (
              <figure key={label.en}>
                <div className="aspect-[19/14] overflow-hidden rounded-[6px] border border-line"><Drawing /></div>
                <figcaption className="mt-3 text-[15px]">{label[lang]}</figcaption>
              </figure>
            ))}
          </div>
        </Block>
      )}
    </>
  );
}

function Results({ status, metrics, answers, expected }) {
  const { t } = useLang();
  return (
    <>
      {status && <p className="max-w-[42em] rounded-[2px] border border-ink px-5 py-4">{status}</p>}
      {metrics && (
        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {metrics.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt>{label}</dt>
              <dd className="font-display text-[48px] font-semibold leading-tight tracking-[-0.03em]">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {answers && (
        <Block title={t("ปัญหาเดิมถูกแก้อย่างไร", "How the old problems are solved")}>
          <ul className="border-b border-line">
            {answers.map(([problem, answer]) => (
              <li key={problem} className="grid gap-x-8 gap-y-1 border-t border-line py-4 md:grid-cols-[260px_1fr]">
                <span className="text-muted">{problem}</span>
                <span className="font-medium">{answer}</span>
              </li>
            ))}
          </ul>
        </Block>
      )}
      <List title={t("ประโยชน์ที่คาดไว้", "Expected benefits")} items={expected} />
    </>
  );
}

function Lessons({ challenges, learned, next }) {
  const { t } = useLang();
  return (
    <>
      <Rows title={t("เรื่องที่ยาก และวิธีแก้", "Challenges and solutions")} items={challenges} />
      <Pair>
        <List title={t("สิ่งที่ได้เรียนรู้", "What I learned")} items={learned} />
        <List title={t("สิ่งที่จะทำต่อ", "What comes next")} items={next} />
      </Pair>
    </>
  );
}

function Role({ contributions }) {
  const { t } = useLang();
  return <Rows title={t("วิธีคิดในแต่ละขั้น", "How I approached each step")} items={contributions} />;
}

const SECTIONS = [
  ["problem", { th: "ปัญหาทางธุรกิจ", en: "Business problem" }, Problem],
  ["analysis", { th: "ความต้องการและการวิเคราะห์", en: "Requirements and analysis" }, Analysis],
  ["design", { th: "การออกแบบระบบ", en: "Solution design" }, Design],
  ["implementation", { th: "การพัฒนาและฟีเจอร์หลัก", en: "Implementation and features" }, Implementation],
  ["results", { th: "ผลลัพธ์ต่อธุรกิจ", en: "Results and impact" }, Results],
  ["lessons", { th: "ความท้าทายและบทเรียน", en: "Challenges and lessons" }, Lessons],
  ["role", { th: "บทบาทและการตัดสินใจ", en: "My role and decisions" }, Role],
];

export default function CaseStudy({ study }) {
  const { lang } = useLang();
  const sections = useMemo(() => SECTIONS.filter(([id]) => study[id]), [study]);
  const items = useMemo(
    () => sections.map(([id, title]) => ({ id, title: title[lang] })),
    [sections, lang],
  );
  return (
    <div className="wrap cols pb-20 md:pb-[120px]">
      <Contents items={items} />
      <div className="col-span-full lg:col-span-9 lg:col-start-4">
        {sections.map(([id, title, Section]) => (
          <section key={id} id={id} className="scroll-mt-[56px] border-line py-14 [&+&]:border-t md:py-20 lg:scroll-mt-0 lg:first:scroll-mt-8 lg:first:pt-0">
            <h2 className="mb-7 font-display text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.3] tracking-[-0.02em]">{title[lang]}</h2>
            {/* The first block follows the heading directly when there is no summary. */}
            <div className="[&>:first-child]:mt-0">
              <Section {...study[id]} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
