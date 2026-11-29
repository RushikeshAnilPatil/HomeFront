"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useVeer } from "@/context/VeerContext";

const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "CODE",
  "PRE",
  "TEXTAREA",
  "INPUT",
  "SELECT",
  "OPTION",
  "SVG",
]);

function shouldSkipElement(el: Element | null): boolean {
  let curr: Element | null = el;
  while (curr) {
    if (SKIP_TAGS.has(curr.tagName)) return true;
    if (curr.getAttribute("data-no-translate") === "true") return true;
    curr = curr.parentElement;
  }
  return false;
}

function isTranslatableText(raw: string): boolean {
  const trimmed = raw.trim();
  if (trimmed.length < 2) return false;
  // Must contain at least 2 English letters
  if (!/[A-Za-z]{2,}/.test(trimmed)) return false;
  // Skip URLs and emails
  if (/^(https?:\/\/|mailto:|www\.)/i.test(trimmed)) return false;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return false;
  // Skip brand wordmark alone
  if (trimmed === "VeerSeva") return false;
  return true;
}

export function PageTranslator() {
  const { locale } = useVeer();
  const pathname = usePathname();
  const originalsRef = useRef<WeakMap<Text, string>>(new WeakMap());
  const trackedNodesRef = useRef<Set<Text>>(new Set());
  const cacheRef = useRef<Record<string, Record<string, string>>>({});
  const inFlightRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Load persisted translation cache for current locale
    if (locale !== "en" && !cacheRef.current[locale]) {
      try {
        const raw = localStorage.getItem(`veerseva_tr_v1_${locale}`);
        cacheRef.current[locale] = raw ? (JSON.parse(raw) as Record<string, string>) : {};
      } catch {
        cacheRef.current[locale] = {};
      }
    }

    if (locale === "en") {
      // Restore all tracked text nodes back to original English
      for (const node of trackedNodesRef.current) {
        const orig = originalsRef.current.get(node);
        if (orig !== undefined && node.nodeValue !== orig) {
          node.nodeValue = orig;
        }
      }
      return;
    }

    let cancelled = false;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const applyOrFetch = async () => {
      if (cancelled || typeof document === "undefined") return;
      const langCache = cacheRef.current[locale] || (cacheRef.current[locale] = {});

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const pendingNodes: { node: Text; orig: string; trimmed: string; leading: string; trailing: string }[] = [];
      const missingTexts = new Set<string>();

      let current = walker.nextNode();
      while (current) {
        const textNode = current as Text;
        if (!shouldSkipElement(textNode.parentElement)) {
          let orig = originalsRef.current.get(textNode);
          if (orig === undefined) {
            orig = textNode.nodeValue || "";
            if (isTranslatableText(orig)) {
              originalsRef.current.set(textNode, orig);
              trackedNodesRef.current.add(textNode);
            } else {
              current = walker.nextNode();
              continue;
            }
          }

          if (isTranslatableText(orig)) {
            const match = orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
            const leading = match?.[1] || "";
            const trimmed = match?.[2] || orig.trim();
            const trailing = match?.[3] || "";

            const cached = langCache[trimmed];
            if (cached) {
              const nextVal = `${leading}${cached}${trailing}`;
              if (textNode.nodeValue !== nextVal) {
                textNode.nodeValue = nextVal;
              }
            } else {
              pendingNodes.push({ node: textNode, orig, trimmed, leading, trailing });
              if (!inFlightRef.current.has(`${locale}:${trimmed}`)) {
                missingTexts.add(trimmed);
              }
            }
          }
        }
        current = walker.nextNode();
      }

      if (missingTexts.size === 0) return;

      const toFetch = Array.from(missingTexts);
      toFetch.forEach((t) => inFlightRef.current.add(`${locale}:${t}`));

      try {
        for (let i = 0; i < toFetch.length; i += 60) {
          if (cancelled) break;
          const chunk = toFetch.slice(i, i + 60);
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ targetLang: locale, texts: chunk }),
          });
          if (!res.ok) continue;
          const data = (await res.json()) as { ok: boolean; translations?: Record<string, string> };
          if (data?.translations) {
            Object.assign(langCache, data.translations);
            try {
              localStorage.setItem(`veerseva_tr_v1_${locale}`, JSON.stringify(langCache));
            } catch {
              // ignore quota
            }
          }
        }

        if (!cancelled) {
          for (const item of pendingNodes) {
            const tr = langCache[item.trimmed];
            if (tr) {
              item.node.nodeValue = `${item.leading}${tr}${item.trailing}`;
            }
          }
        }
      } finally {
        toFetch.forEach((t) => inFlightRef.current.delete(`${locale}:${t}`));
      }
    };

    // Initial pass
    const initTimer = setTimeout(() => {
      void applyOrFetch();
    }, 40);

    // Observe dynamic DOM updates (modals, tabs, filtered lists, Veer AI replies)
    const observer = new MutationObserver(() => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        void applyOrFetch();
      }, 150);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      cancelled = true;
      clearTimeout(initTimer);
      if (debounceTimer) clearTimeout(debounceTimer);
      observer.disconnect();
    };
  }, [locale, pathname]);

  return null;
}
