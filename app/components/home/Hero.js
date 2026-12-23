"use client";
import { motion } from "motion/react";
import { useLang } from "../../context/language";
import { usePortfolio } from "../../context/PortfolioContext";
import { GITHUB } from "./content";
import { useContent } from "./useContent";
import { Mark, ResumeButton } from "./ui";

const TILT = [-4, 2, -1];

function HeroCard({ i, className }) {
  const [label, text] = useContent().HIGHLIGHTS[i];
  return (
    <motion.div
      data-fade
      className={`note aspect-square ${className}`}
      initial={{ opacity: 0, y: -28, rotate: TILT[i] * 2.5 }}
      animate={{ opacity: 1, y: 0, rotate: TILT[i] }}
      transition={{ type: "spring", stiffness: 220, damping: 17, delay: 0.75 + i * 0.1 }}
    >
      <p className="text-[14px] font-normal">{label}</p>
      <p className="mt-1">{text}</p>
    </motion.div>
  );
}

const Line = ({ n, children }) => (
  <span className="rise block" style={{ "--delay": `${0.1 + n * 0.08}s` }}>
    {children}
  </span>
);

export default function Hero() {
  const { profile } = usePortfolio();
  const { HIGHLIGHTS } = useContent();
  const { t } = useLang();
  return (
    <section id="top" className="wrap relative flex flex-col md:min-h-[clamp(620px,82vh,900px)]">
      <div className="cols flex-1 content-center items-start gap-y-10 pb-12 pt-10 md:py-16">
        <div className="meta col-span-full flex justify-between gap-4 text-muted md:justify-start lg:col-span-3 lg:block lg:pt-3">
          <p>000/ {t("พอร์ตโฟลิโอ", "Portfolio")}</p>
          <p>{t("นนทบุรี", "Nonthaburi")}</p>
        </div>

        <div className="col-span-full lg:col-start-4">
          <h1 className="display">
            <Line n={0}>{t("นักพัฒนาซอฟต์แวร์", "Software developer")}</Line>
            <Line n={1}>{t("ที่เข้าใจโจทย์ธุรกิจ", "who learns the business")}</Line>
            <Line n={2}>
              {t("ก่อน", "before ")}<Mark>{t("เขียนโค้ด", "writing code")}</Mark>
            </Line>
          </h1>
          <p className="rise mt-8 max-w-[540px] md:max-lg:max-w-[calc(100%-190px)]" style={{ "--delay": "0.34s" }}>
            <span className="font-medium">{profile.name}</span>{" "}
            {t(
              "ถนัดงาน Back-end และพัฒนาเว็บแอปแบบ Full-Stack ได้ ตั้งแต่วิเคราะห์ความต้องการ ออกแบบฐานข้อมูลและ API ไปจนถึงหน้าจอที่ผู้ใช้ใช้งานจริง",
              "is a back-end focused developer who also builds full-stack web apps, from analyzing requirements and designing databases and APIs to the screens people use.",
            )}
          </p>
          <div className="rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-4" style={{ "--delay": "0.42s" }}>
            <a href="#work" className="btn btn-primary">
              {t("ดูผลงาน", "View work")}
            </a>
            <ResumeButton />
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="text-link sm:ml-4">
              {t("ดู GitHub", "View GitHub")}
            </a>
          </div>
          <HeroCard i={0} className="mt-10 w-[168px] md:hidden" />
        </div>
      </div>

      <div className="absolute right-[calc(-1*clamp(0px,(100vw-1240px)/2-24px,150px))] top-1/2 hidden w-[clamp(140px,13vw,168px)] -translate-y-1/2 flex-col gap-3 md:flex">
        {HIGHLIGHTS.map(([label], i) => (
          <HeroCard key={label} i={i} className={["", "-ml-6", "ml-1"][i]} />
        ))}
      </div>
    </section>
  );
}
