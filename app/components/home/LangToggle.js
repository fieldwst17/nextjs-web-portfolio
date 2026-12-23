"use client";
import { useEffect } from "react";
import clsx from "clsx";
import { useLang } from "../../context/language";

export default function LangToggle({ className }) {
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <button
      type="button"
      lang={t("en", "th")}
      aria-label={t("Switch to English", "เปลี่ยนเป็นภาษาไทย")}
      onClick={() => setLang(t("en", "th"))}
      className={clsx("flex h-11 items-center font-mono text-[14px]", className)}
    >
      {["th", "en"].map((code) => (
        <span key={code} className={clsx("rounded-[2px] px-1.5 py-0.5", code === lang ? "bg-note text-ink" : "text-muted")}>
          {code.toUpperCase()}
        </span>
      ))}
    </button>
  );
}
