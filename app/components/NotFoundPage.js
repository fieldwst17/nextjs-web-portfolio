"use client";
import Link from "next/link";
import { useLang } from "../context/language";

export default function NotFoundPage() {
  const { t } = useLang();
  return (
    <main className="wrap-narrow main">
      <p className="meta text-muted">404</p>
      <h1 className="page-title mt-2">{t("ไม่พบหน้านี้", "Page not found")}</h1>
      <p className="page-sub">
        {t("ลิงก์อาจผิด หรือหน้านี้ถูกย้ายไปแล้ว", "The link may be wrong, or the page has moved.")}
      </p>
      <Link href="/" className="btn btn-primary">
        {t("กลับหน้าแรก", "Back to home")}
      </Link>
    </main>
  );
}
