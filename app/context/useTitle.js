"use client";
import { useEffect } from "react";

// Keeps the tab title in the current language. Next.js writes the Thai title
// from the page metadata after load, so the title is set again if it changes.
export function useTitle(title) {
  useEffect(() => {
    if (!title) return;
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [title]);
}
