"use client";
import { useLang } from "../../context/language";
import { usePortfolio } from "../../context/PortfolioContext";
import { SOCIAL } from "./content";
import { usePage } from "./PageShell";
import { Workspace } from "./Previews";
import { FadeUp, ResumeButton, ResumeLink } from "./ui";
import { useContent } from "./useContent";

export function Process() {
  const { PROCESS } = useContent();
  const { t } = useLang();
  return (
    <section id="process" className="section wrap">
      <FadeUp className="cols mb-14 items-baseline gap-y-4">
        <p className="meta col-span-full text-muted md:col-span-3">
          004/ {t("วิธีทำงาน", "Process")}
        </p>
        <h2 className="title col-span-full md:col-start-4">{t("จากปัญหา", "From problem")} <span className="inline-block">{t("สู่เว็บที่ใช้ได้จริง", "to a working website")}</span></h2>
      </FadeUp>
      <FadeUp
        as="ol"
        className="grid border-y border-line max-lg:divide-y max-lg:divide-line lg:grid-cols-4 lg:divide-x lg:divide-line"
      >
        {PROCESS.map(([n, step, tag, text]) => (
          <li key={n} className="py-8 lg:px-6 lg:py-10 lg:first:pl-0">
            <span className="font-display text-[72px] font-semibold leading-none tracking-[-0.045em]">
              {n}
            </span>
            <h3 className="mt-6 font-display text-[24px] font-semibold leading-snug tracking-[-0.01em] lg:mt-16">
              {step}
            </h3>
            <p className="meta mt-1 text-muted">{tag}</p>
            <p className="mt-4 max-w-[19em]">{text}</p>
          </li>
        ))}
      </FadeUp>
    </section>
  );
}

export function Experience() {
  const { EXPERIENCE } = useContent();
  const { t } = useLang();
  return (
    <section id="experience" className="section wrap scroll-mt-12 !pt-0">
      <FadeUp className="cols mb-14 items-baseline gap-y-4">
        <p className="meta col-span-full text-muted md:col-span-3">003/ {t("ประสบการณ์", "Experience")}</p>
        <h2 className="title col-span-full md:col-start-4">{t("ประสบการณ์ทำงาน", "Work experience")}</h2>
      </FadeUp>
      {EXPERIENCE.map(({ period, role, company, text, work }, i) => (
        <FadeUp as="article" key={company} className="cols gap-y-6 border-t border-line pt-8">
          <p className="col-span-full self-start text-muted md:col-span-3 md:col-start-1 md:row-start-1">{period}</p>
          <div className="col-span-full md:col-start-4 md:row-start-1">
            <h3 lang="en" className="font-display text-[28px] font-semibold leading-[1.3] tracking-[-0.02em] md:text-[32px]">{role}</h3>
            <p lang="en" className="mt-1 font-medium">{company}</p>
            <p className="mt-5 max-w-[36em]">{text}</p>
            <dl className="mt-10 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {work.map(([name, detail]) => (
                <div key={name} className="skill py-5">
                  <dt className="font-medium">{name}</dt>
                  <dd className="mt-1 text-muted">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          {/* Under the period on wide screens, after the work on phones. */}
          {i === 0 && (
            <div className="col-span-full md:col-span-3 md:col-start-1 md:row-start-1 md:mt-9 md:self-start">
              <ResumeLink />
            </div>
          )}
        </FadeUp>
      ))}
    </section>
  );
}

export function About() {
  const { FACTS } = useContent();
  const { lang, t } = useLang();
  const { profile } = usePortfolio();
  const bio = lang === "en" ? profile.bioEn : profile.bio;
  return (
    <section id="about" className="section bg-surface">
      <FadeUp className="wrap cols items-end gap-y-10">
        <div className="col-span-full aspect-[4/5] overflow-hidden rounded-[6px] md:col-span-5">
          {profile.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element -- a data URL from the Profile page
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-full w-full object-cover grayscale"
            />
          ) : (
            <Workspace />
          )}
        </div>
        <div className="col-span-full md:col-span-6 md:col-start-7">
          <h2 className="title">{t("ซอฟต์แวร์ที่ดีต้องเคารพเวลาของคนใช้", "Good software respects people’s time")}</h2>
          <div className="mt-8 max-w-[34em] space-y-4">
            {bio && <p>{bio}</p>}
            <p>
              {t(
                "งานส่วนใหญ่คือระบบที่เข้ามาแทนแบบฟอร์มกระดาษหรือการจดด้วยมือ มีคนต้องใช้ทั้งวัน หน้าจอที่ช้าหรือข้อความแจ้งเตือนที่ไม่ชัดเจนจึงทำให้เขาเสียเวลาจริง โค้ดที่สะอาดช่วยให้แก้ครั้งต่อไปได้เร็ว และทำให้ระบบใช้งานลื่นอยู่เสมอ",
                "Most of my work replaces paper forms or notes kept by hand. People use these systems all day, so a slow screen or an unclear message costs them real time. Clean code makes the next change quick and keeps the system running smoothly.",
              )}
            </p>
          </div>
          <ul className="meta mt-12 border-b border-line">
            {FACTS.map((fact) => (
              <li key={fact} className="border-t border-line py-4">
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </FadeUp>
    </section>
  );
}

export function Contact() {
  const { t } = useLang();
  const { profile } = usePortfolio();
  const { copyLabel, copyEmail } = usePage();
  return (
    <section
      id="contact"
      className="on-note mx-4 mt-4 rounded-[20px] bg-note py-[72px] md:py-[120px]"
    >
      <FadeUp className="mx-auto w-[calc(100%-40px)] max-w-[1240px] md:w-[calc(100%-64px)]">
        <h2 className="title">{t("ขอบคุณที่แวะมาดูผลงานครับ", "Thank you for looking around")}</h2>
        <p className="mt-5 max-w-[34em]">
          {t(
            "มีคำถามหรืออยากคุยรายละเอียดเพิ่มเติม ส่งอีเมลมาได้เลยครับ",
            "If you have a question or want to know more about a project, send me an email.",
          )}
        </p>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-8">
          <p className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <a
              href={`mailto:${profile.email}`}
              className="font-display text-[clamp(18px,6vw,40px)] font-semibold leading-tight tracking-[-0.035em]"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="text-link"
              aria-live="polite"
            >
              {copyLabel}
            </button>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {t("ส่งอีเมล", "Send email")}
            </a>
            <ResumeButton />
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  const { profile } = usePortfolio();
  const first = profile.name.split(" ")[0];
  return (
    <footer className="overflow-hidden pt-16">
      <div className="wrap flex flex-wrap justify-between gap-x-10 gap-y-4 text-[15px]">
        <p className="text-muted">{t("นนทบุรี ประเทศไทย", "Nonthaburi, Thailand")}</p>
        <ul className="flex gap-6">
          {SOCIAL.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {/* Sized by name length so any name fills the width. */}
      <p
        aria-hidden="true"
        className="mt-12 h-[0.74em] whitespace-nowrap text-center font-display font-bold leading-none tracking-[-0.055em]"
        style={{ fontSize: `${Math.min(186 / first.length, 30)}vw` }}
      >
        {first}
      </p>
    </footer>
  );
}
