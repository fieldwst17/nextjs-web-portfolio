"use client";
import clsx from "clsx";
import { Download } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../../context/language";
import { RESUME } from "./content";

export const EASE = [0.22, 1, 0.36, 1];

export function FadeUp({ as = "div", ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      data-fade
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: EASE }}
      {...props}
    />
  );
}

// The C key is wired up once, in PageShell: it copies the email and jumps here too.
export function ContactButton({ className }) {
  const { t } = useLang();
  return (
    <a href="#contact" aria-keyshortcuts="C" className={clsx("btn btn-primary", className)}>
      {t("ติดต่อ", "Contact")}
      <span className="keycap" aria-hidden="true">
        C
      </span>
    </a>
  );
}

export function ResumeButton() {
  const { t } = useLang();
  return (
    <a href={RESUME} download className="btn btn-ghost !gap-2.5">
      <Download size={18} strokeWidth={1.75} aria-hidden="true" />
      {t("ดาวน์โหลดเรซูเม่", "Download resume")}
    </a>
  );
}

// The quiet version of ResumeButton, for use beside text.
export function ResumeLink() {
  const { t } = useLang();
  return (
    <a href={RESUME} download className="inline-flex min-h-11 items-center gap-2">
      <Download size={18} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
      <span className="text-link">{t("ดาวน์โหลดเรซูเม่", "Download resume")}</span>
    </a>
  );
}

export function Mark({ children }) {
  return <span className="mark">{children}</span>;
}
