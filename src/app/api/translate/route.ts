import { NextRequest, NextResponse } from "next/server";

const ALLOWED_LANGS = new Set(["hi", "mr", "ta", "te", "kn", "bn", "pa"]);
const serverCache = new Map<string, string>();
const SEP = "\n@@\n";
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

async function fetchGoogleClients5(text: string, targetLang: string): Promise<string | null> {
  try {
    const url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=${encodeURIComponent(
      targetLang
    )}&q=${encodeURIComponent(text)}`;
    const res = await fetch(url, { headers: { "User-Agent": UA }, cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data) && typeof data[0] === "string") {
      return data[0];
    }
    if (Array.isArray(data) && Array.isArray(data[0]) && typeof data[0][0] === "string") {
      return data[0][0];
    }
  } catch {
    // ignore
  }
  return null;
}

async function fetchGoogleGtx(text: string, targetLang: string): Promise<string | null> {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
      targetLang
    )}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url, { headers: { "User-Agent": UA }, cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as [[string, string][]];
    const joined = (data?.[0] || []).map((chunk) => chunk?.[0] || "").join("");
    return joined || null;
  } catch {
    // ignore
  }
  return null;
}

async function fetchMyMemory(text: string, targetLang: string): Promise<string | null> {
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=en|${encodeURIComponent(targetLang)}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { responseStatus?: number; responseData?: { translatedText?: string } };
    if (data?.responseStatus === 200 && data?.responseData?.translatedText) {
      return data.responseData.translatedText;
    }
  } catch {
    // ignore
  }
  return null;
}

async function translateSingle(text: string, targetLang: string): Promise<string> {
  const key = `${targetLang}:${text}`;
  const hit = serverCache.get(key);
  if (hit) return hit;

  const tr =
    (await fetchGoogleClients5(text, targetLang)) ||
    (await fetchGoogleGtx(text, targetLang)) ||
    (await fetchMyMemory(text, targetLang));

  if (tr && tr.trim() && tr.trim() !== text.trim()) {
    const clean = tr.trim();
    serverCache.set(key, clean);
    return clean;
  }
  return text;
}

async function translateBatch(texts: string[], targetLang: string): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  const uncached: string[] = [];

  for (const t of texts) {
    const hit = serverCache.get(`${targetLang}:${t}`);
    if (hit) {
      result[t] = hit;
    } else {
      uncached.push(t);
    }
  }

  if (uncached.length === 0) return result;

  const chunkSize = 15;
  for (let i = 0; i < uncached.length; i += chunkSize) {
    const chunk = uncached.slice(i, i + chunkSize);
    const joined = chunk.join(SEP);

    const batchRes =
      (await fetchGoogleClients5(joined, targetLang)) ||
      (await fetchGoogleGtx(joined, targetLang));

    if (batchRes) {
      const parts = batchRes.split(/\s*@@\s*/);
      if (parts.length === chunk.length) {
        chunk.forEach((orig, idx) => {
          const tr = parts[idx].trim() || orig;
          serverCache.set(`${targetLang}:${orig}`, tr);
          result[orig] = tr;
        });
        continue;
      }
    }

    const singles = await Promise.all(chunk.map((t) => translateSingle(t, targetLang)));
    chunk.forEach((orig, idx) => {
      result[orig] = singles[idx];
    });
  }

  return result;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const targetLang = String(body?.targetLang || "");
    const texts = Array.isArray(body?.texts)
      ? body.texts
          .filter((x: unknown): x is string => typeof x === "string" && x.trim().length > 0)
          .slice(0, 80)
      : [];

    if (!ALLOWED_LANGS.has(targetLang) || texts.length === 0) {
      return NextResponse.json({ ok: true, translations: {} });
    }

    const translations = await translateBatch(texts, targetLang);
    return NextResponse.json({ ok: true, translations });
  } catch {
    return NextResponse.json({ ok: false, translations: {} }, { status: 400 });
  }
}
