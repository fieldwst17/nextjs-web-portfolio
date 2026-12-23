"use client";
import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useLang } from "../../context/language";
import { usePortfolio } from "../../context/PortfolioContext";
import { ContactButton } from "./ui";
import LangToggle from "./LangToggle";
import { useContent } from "./useContent";

export default function SiteNav() {
  const sheet = useRef(null);
  const { profile } = usePortfolio();
  const { NAV } = useContent();
  const { t } = useLang();
  const [first, ...rest] = profile.name.replace(/\s*\(.*\)/, "").split(" ");
  // Section links point back to the home page from anywhere else.
  const base = usePathname() === "/" ? "" : "/";
  // On the home page they are plain anchors: next/link does not scroll when the
  // URL already ends in the same #section, but the browser always does.
  const NavLink = base ? Link : "a";
  const close = () => sheet.current?.close();

  const name = (
    <NavLink href={base || "#top"} onClick={close} className="flex items-baseline gap-4">
      <span className="font-display text-[20px] font-semibold tracking-[-0.03em]">
        {first} <span className="max-lg:hidden">{rest.join(" ")}</span>
      </span>
      <span className="meta hidden text-muted xl:inline">Software Developer, Nonthaburi</span>
    </NavLink>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="wrap flex h-[72px] items-center justify-between">
        {name}
        <nav aria-label={t("เมนูหลัก", "Main menu")} className="hidden items-center gap-5 text-[16px] md:flex lg:gap-7">
          {NAV.map(({ href, label }) => (
            <NavLink key={href} href={base + href} className="text-link !bg-[length:100%_0] hover:!bg-[length:100%_100%]">
              {label}
            </NavLink>
          ))}
          <LangToggle />
          <ContactButton className="lg:ml-1" />
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <LangToggle />
          <button
            type="button"
            className="-mr-3 h-12 px-3 text-[16px] font-medium"
            onClick={() => sheet.current?.showModal()}
          >
            {t("เมนู", "Menu")}
          </button>
        </div>
      </div>

      <dialog
        ref={sheet}
        aria-label={t("เมนู", "Menu")}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-paper text-ink"
      >
        <div className="wrap flex h-full flex-col">
          <div className="flex h-[72px] shrink-0 items-center justify-between">
            {name}
            <button type="button" aria-label={t("ปิดเมนู", "Close menu")} className="-mr-3 grid size-12 place-items-center" onClick={close}>
              <X size={24} strokeWidth={1.75} />
            </button>
          </div>
          <nav aria-label={t("เมนู", "Menu")} className="flex flex-col border-t border-line">
            {NAV.map(({ href, label }) => (
              <NavLink
                key={href}
                href={base + href}
                onClick={close}
                className="border-b border-line py-4 font-display text-[38px] font-semibold leading-tight tracking-[-0.01em]"
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <a href="#contact" onClick={close} className="btn btn-primary mt-8 self-start">
            {t("ติดต่อ", "Contact")}
          </a>
        </div>
      </dialog>
    </header>
  );
}
