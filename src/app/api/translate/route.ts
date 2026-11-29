import { NextRequest, NextResponse } from "next/server";

const ALLOWED_LANGS = new Set(["hi", "mr", "ta", "te", "kn", "bn", "pa"]);
const serverCache = new Map<string, string>();
const SEP = "\n@@\n";

async function translateSingle(text: string, targetLang: string): Promise<string> {
  const key = `${targetLang}:${text}`;
  const hit = serverCache.get(key);
  if (hit) return hit;

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
      targetLang
    )}&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url, { next: { revalidate: 86400 } });
    if (!res.ok) return text;
    const data = (await res.json()) as [[string, string][]];
    const translated = (data?.[0] || []).map((chunk) => chunk?.[0] || "").join("").trim();
    if (translated) {
      serverCache.set(key, translated);
      return translated;
    }
  } catch {
    // fallback to original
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

  // Group into chunks of up to 15 strings
  const chunkSize = 15;
  for (let i = 0; i < uncached.length; i += chunkSize) {
    const chunk = uncached.slice(i, i + chunkSize);
    const joined = chunk.join(SEP);
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
        targetLang
      )}&dt=t&q=${encodeURIComponent(joined)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = (await res.json()) as [[string, string][]];
        const fullTranslated = (data?.[0] || []).map((c) => c?.[0] || "").join("");
        const parts = fullTranslated.split(/\s*@@\s*/);
        if (parts.length === chunk.length) {
          chunk.forEach((orig, idx) => {
            const tr = parts[idx].trim() || orig;
            serverCache.set(`${targetLang}:${orig}`, tr);
            result[orig] = tr;
          });
          continue;
        }
      }
    } catch {
      // fall through to individual fallback
    }

    // Individual fallback if batch delimiter didn't align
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
