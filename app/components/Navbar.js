"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePortfolio } from "../context/PortfolioContext";

const LINKS = [
  { href: "/", label: "หน้าเว็บ" },
  { href: "/admin", label: "จัดการ" },
  { href: "/profile", label: "โปรไฟล์" },
];

// Header for the internal pages. The home and project pages bring
// their own (home/SiteNav).
export default function Navbar() {
  const pathname = usePathname() ?? "";
  const { profile } = usePortfolio();
  if (pathname === "/" || pathname.startsWith("/projects/")) return null;

  const links =
    process.env.NODE_ENV === "production" ? LINKS.slice(0, 1) : LINKS;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="wrap-narrow flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          className="truncate font-display text-[20px] font-semibold tracking-[-0.03em]"
        >
          {profile.name}
        </Link>
        <nav className="flex gap-5 text-[16px]">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={pathname === href ? "text-link" : "hover:underline"}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
