"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLang } from "../../context/language";
import { usePortfolio } from "../../context/PortfolioContext";

const PageContext = createContext(null);
export const usePage = () => useContext(PageContext);

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Clipboard API blocked (plain http, embedded views): copy from a hidden field.
    const field = document.createElement("textarea");
    field.value = text;
    field.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(field);
    const active = document.activeElement;
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    active?.focus?.({ preventScroll: true });
    return ok;
  }
}

// Draws the layout grid behind the page and owns the C shortcut.
export default function PageShell({ children }) {
  const { profile } = usePortfolio();
  const { t } = useLang();
  const [copied, setCopied] = useState(null); // null, true or false
  const timer = useRef(null);

  const copyEmail = useCallback(async () => {
    setCopied(await copyText(profile.email));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 2500);
  }, [profile.email]);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      if (document.querySelector("dialog[open]")) return;
      // Physical key, so the shortcut also works on a Thai keyboard layout.
      if (e.code === "KeyC") {
        copyEmail();
        document.getElementById("contact")?.scrollIntoView();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [copyEmail]);

  const copyLabel =
    copied === null
      ? t("คัดลอก", "Copy")
      : copied
        ? t("คัดลอกแล้ว", "Copied")
        : t("คัดลอกไม่สำเร็จ", "Copy failed");

  return (
    <PageContext.Provider value={{ copyLabel, copyEmail }}>
      <noscript>
        <style>{`[data-fade] { opacity: 1 !important; transform: none !important; }`}</style>
      </noscript>
      <div className="page-grid" aria-hidden="true">
        <div className="wrap cols h-full">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
      </div>
      {children}
    </PageContext.Provider>
  );
}
