"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useLang } from "../../context/language";

// Section navigation: a sticky column on wide screens, a sticky scrolling strip
// under the header on narrow ones. Marks the section being read.
export default function Contents({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  const strip = useRef(null);
  const { t } = useLang();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // The last section whose top has passed the upper third of the window.
      const passed = items.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= window.innerHeight / 3;
      });
      setActive((passed.at(-1) ?? items[0])?.id);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  // Keep the current item in view without touching the page's own scroll.
  useEffect(() => {
    const el = strip.current;
    const link = el?.querySelector('[aria-current="true"]');
    if (link && el.scrollWidth > el.clientWidth) {
      el.scrollTo({ left: link.offsetLeft - 20, behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav aria-label={t("หัวข้อในหน้านี้", "On this page")} className="sticky top-[72px] z-30 col-span-full border-y border-line bg-paper lg:top-[104px] lg:col-span-3 lg:self-start lg:border-0 lg:bg-transparent lg:pr-10">
      <ol ref={strip} className="relative flex gap-6 overflow-x-auto [scrollbar-width:none] lg:block lg:border-b lg:border-line">
        {items.map(({ id, title }, i) => (
          <li key={id} className="shrink-0 lg:border-t lg:border-line">
            <a
              href={`#${id}`}
              aria-current={active === id}
              className={clsx("flex items-baseline gap-3 whitespace-nowrap py-3 text-[15px] hover:text-ink", active === id ? "font-medium text-ink" : "text-muted")}
            >
              <span className="font-mono text-[14px] max-lg:hidden">{String(i + 1).padStart(2, "0")}</span>
              <span className={active === id ? "text-link" : undefined}>{title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
