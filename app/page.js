"use client";
import { MotionConfig } from "motion/react";
import { useLang } from "./context/language";
import { useTitle } from "./context/useTitle";
import Hero from "./components/home/Hero";
import PageShell from "./components/home/PageShell";
import SiteNav from "./components/home/SiteNav";
import Capabilities from "./components/home/Capabilities";
import { Stack, Work } from "./components/home/Work";
import {
  About,
  Contact,
  Experience,
  Footer,
  Process,
} from "./components/home/Sections";

export default function Home() {
  const { t } = useLang();

  useTitle(`Wongsathorn Phumthong | Software Developer ${t("นนทบุรี", "Nonthaburi")}`);

  return (
    <MotionConfig reducedMotion="user">
      <PageShell>
        <noscript>
          <style>{`[data-fade] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <SiteNav />
        <main>
          <Hero />
          <Stack />
          <Work />
          <Experience />
          <Capabilities />
          <Process />
          <About />
          <Contact />
        </main>
        <Footer />
      </PageShell>
    </MotionConfig>
  );
}
