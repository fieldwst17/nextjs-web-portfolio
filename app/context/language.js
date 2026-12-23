"use client";
import { useCallback, useSyncExternalStore } from "react";

// The site's language: Thai unless the visitor picked English before.
// Any component can call useLang(); no provider is needed.
const KEY = "pf_lang";
const listeners = new Set();
let current = null;

function read() {
  if (!current) {
    try {
      current = localStorage.getItem(KEY) === "en" ? "en" : "th";
    } catch {
      current = "th"; // localStorage unavailable
    }
  }
  return current;
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setLang(lang) {
  current = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* ignore */
  }
  listeners.forEach((listener) => listener());
}

// t("ไทย", "English") returns the text for the current language.
export function useLang() {
  const lang = useSyncExternalStore(subscribe, read, () => "th");
  const t = useCallback((th, en) => (lang === "en" ? en : th), [lang]);
  return { lang, setLang, t };
}
