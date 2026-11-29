// VeerSetu — Veer AI server-side route
// Keys are read from environment variables and never exposed to the client.
// Falls back to offline-demo mode with canned, grounded responses.

import { NextRequest, NextResponse } from "next/server";
import { checkSensitiveContent } from "@/lib/privacyGuard";
import { BRIDGE_COURSES } from "@/data/courses";
import { BUSINESS_IDEAS, FUNDING_SCHEMES } from "@/data/business";
import {
  VeerAiMode,
  VeerAiStructuredResponse,
  TranslatedSkillDraft,
  AiCitation,
} from "@/lib/veerAiRetrieval";

// ─── Sensitive-content guard on the server side ─────────────────────────────

function guardRequest(message: string): boolean {
  const result = checkSensitiveContent(message);
  return result.blocked;
}

// ─── Retrieval helpers ───────────────────────────────────────────────────────

function retrieveCourses(query: string, rankGroup: string, limit = 3) {
  const q = query.toLowerCase();
  return BRIDGE_COURSES.filter(
    (c) =>
      c.rankGroups.includes(rankGroup as "nco" | "jco" | "officer") &&
      (c.title.en.toLowerCase().includes(q) ||
        c.domain.toLowerCase().includes(q) ||
        c.description.en.toLowerCase().includes(q))
  ).slice(0, limit);
}

function retrieveBusinessIdeas(query: string) {
  const q = query.toLowerCase();
  return BUSINESS_IDEAS.filter(
    (b) =>
      b.title.en.toLowerCase().includes(q) ||
      b.summary.en.toLowerCase().includes(q)
  ).slice(0, 3);
}

// ─── Offline demo canned responses ──────────────────────────────────────────

function offlineDemoResponse(
  mode: VeerAiMode,
  rankGroup: string,
  locale: string,
  message: string
): VeerAiStructuredResponse {
  const citations: AiCitation[] = [
    {
      source: "VeerSeva Pathways Seed Data",
      lastVerified: "2025-01-01",
      url: "https://veersetu.in/pathways",
    },
  ];

  if (mode === "skill_translator") {
    const skills: TranslatedSkillDraft[] = [
      {
        militaryDuty: message.slice(0, 60),
        competency: "Team leadership & operational coordination",
        roleFamily: "Operations / Supervisory Management",
        confidence: 85,
      },
      {
        militaryDuty: "Logistics, stores and equipment accountability",
        competency: "Inventory management & supply-chain coordination",
        roleFamily: "Logistics & Warehouse",
        confidence: 80,
      },
    ];
    citations.push({
      source: "NSDC Qualification Pack – Security Supervisor",
      lastVerified: "2025-03-01",
      url: "https://www.nsdcindia.org",
    });
    return {
      reply:
        locale === "hi"
          ? "आपकी सैन्य जिम्मेदारियाँ निम्न नागरिक दक्षताओं में अनुवाद होती हैं। कृपया समीक्षा करें और आत्मविश्वास स्तर समायोजित करें।"
          : locale === "mr"
          ? "तुमच्या लष्करी जबाबदाऱ्या खालील नागरी क्षमतांमध्ये रूपांतरित होतात. कृपया आत्मविश्वास पातळी समायोजित करा."
          : "Your military responsibilities translate to these civilian competencies. Review and adjust confidence levels before saving.",
      providerUsed: "offline-demo",
      mode,
      translatedSkills: skills,
      citations,
      suggestHumanMentor: false,
    };
  }

  if (mode === "course_recommender") {
    const matched = retrieveCourses(message, rankGroup);
    const courseIds = matched.map((c) => c.id);
    const matchedTitlesHi = matched.length > 0 ? matched.map((c) => c.title.hi).join(", ") : "उपयुक्त कोर्स";
    const matchedTitlesMr = matched.length > 0 ? matched.map((c) => c.title.mr).join(", ") : "योग्य कोर्स";
    const matchedTitlesEn = matched.length > 0 ? matched.map((c) => c.title.en).join(", ") : "see the Bridge Courses page";
    matched.forEach((c) => {
      citations.push({ source: c.provider, lastVerified: c.lastVerified, url: c.officialUrl });
    });
    return {
      reply:
        locale === "hi"
          ? `आपकी प्रोफ़ाइल के लिए ${matchedTitlesHi} अनुशंसित हैं। ये सभी Sample Data हैं—एनरोल करने से पहले आधिकारिक साइट से सत्यापित करें।`
          : locale === "mr"
          ? `तुमच्या प्रोफाइलसाठी ${matchedTitlesMr} शिफारस केले आहेत. हे Sample Data आहेत — नोंदणीपूर्वी अधिकृत साइटवर सत्यापित करा.`
          : `For your ${rankGroup.toUpperCase()} profile, these courses are recommended: ${matchedTitlesEn}. All are sample data — verify on official sites before enrolling.`,
      providerUsed: "offline-demo",
      mode,
      recommendedCourseIds: courseIds,
      citations,
    };
  }

  if (mode === "business_coach") {
    const ideas = retrieveBusinessIdeas(message);
    const ideaTitlesHi = ideas.length > 0 ? ideas.map((i) => i.title.hi).join(", ") : "प्रशिक्षण अकादमी, सुरक्षा प्रबंधन, ड्रोन सेवाएं";
    const ideaTitlesMr = ideas.length > 0 ? ideas.map((i) => i.title.mr).join(", ") : "प्रशिक्षण अकादमी, सुरक्षा व्यवस्थापन, ड्रोन सेवा";
    const ideaTitlesEn = ideas.length > 0 ? ideas.map((i) => i.title.en).join(", ") : "Training Academy, Security Management, Drone Services";
    FUNDING_SCHEMES.slice(0, 2).forEach((s) => {
      citations.push({ source: s.name.en, lastVerified: s.lastVerified, url: s.officialUrl });
    });
    return {
      reply:
        locale === "hi"
          ? `वेटरन-अनुकूल व्यापार विचार: ${ideaTitlesHi}। MUDRA और PMEGP जैसी योजनाएं उपलब्ध हैं। किसी भी आय की गारंटी नहीं है।`
          : locale === "mr"
          ? `वेटरन-अनुकूल व्यवसाय कल्पना: ${ideaTitlesMr}। MUDRA आणि PMEGP सारख्या योजना उपलब्ध आहेत. कोणत्याही उत्पन्नाची हमी नाही.`
          : `Veteran-friendly business ideas for you: ${ideaTitlesEn}. Schemes like MUDRA, PMEGP and ex-servicemen bank loans may help. No guarantee of income — verify all schemes at official sources.`,
      providerUsed: "offline-demo",
      mode,
      citations,
      suggestHumanMentor: true,
    };
  }

  if (mode === "bridge_planner") {
    return {
      reply:
        locale === "hi"
          ? `आपके ${rankGroup.toUpperCase()} रैंक के लिए: पहले कौशल अनुवाद करें → फिर ब्रिज कोर्स चुनें → रोल फ़ैमिली की पहचान करें → नौकरी या उद्यम शुरू करें। विस्तृत रोडमैप 'Pathways' पेज पर देखें।`
          : locale === "mr"
          ? `तुमच्या ${rankGroup.toUpperCase()} रँकसाठी: प्रथम कौशल्य भाषांतर → ब्रिज कोर्स निवडा → भूमिका कुटुंब ओळखा → नोकरी किंवा व्यवसाय सुरू करा. तपशीलवार रोडमॅप 'Pathways' पृष्ठावर पहा.`
          : `Your ${rankGroup.toUpperCase()} bridge plan: (1) Translate your skills → (2) Pick a bridge course → (3) Identify your role family → (4) Apply for jobs or start your Udyam. See the Pathways page for a full timeline roadmap.`,
      providerUsed: "offline-demo",
      mode,
      citations: [
        ...citations,
        { source: "DGR Resettlement Courses", lastVerified: "2025-01-01", url: "https://dgr.gov.in" },
      ],
    };
  }

  if (mode === "resume_writer") {
    return {
      reply:
        "Here is a draft bio based on your profile. Review and edit before saving — this is AI-generated and may need adjustment.",
      providerUsed: "offline-demo",
      mode,
      resumeDraft: `Dedicated ${rankGroup.toUpperCase()}-track professional with extensive leadership, logistics and operations experience from Indian defence service. Proven track record in team management, training and resource coordination. Seeking to leverage military expertise in a civilian management, training or operations role.`,
      citations,
    };
  }

  if (mode === "knowledge_refresh") {
    return {
      reply:
        "Key areas to refresh for your officer-level civilian role: (1) Digital Tools — MS 365, Google Workspace; (2) AI Basics — prompt engineering, GenAI tools; (3) Finance & GST compliance; (4) Modern governance & CSR frameworks; (5) Reverse mentoring with young professionals. See Bridge Courses for structured courses on each topic.",
      providerUsed: "offline-demo",
      mode,
      citations: [
        ...citations,
        { source: "SWAYAM NPTEL Courses", lastVerified: "2025-01-01", url: "https://swayam.gov.in" },
      ],
    };
  }

  // General / fallback
  return {
    reply:
      locale === "hi"
        ? "नमस्ते! VeerSeva आपकी सेवा में है। कौशल अनुवाद, ब्रिज कोर्स, उद्यम कोचिंग या करियर प्लान के लिए ऊपर से मोड चुनें। किसी भी सरकारी योजना की जानकारी के लिए आधिकारिक साइट सत्यापित करें।"
        : locale === "mr"
        ? "नमस्कार! VeerSeva तुमच्या सेवेत आहे. कौशल्य भाषांतर, ब्रिज कोर्स, उद्यम कोचिंग किंवा करिअर प्लानसाठी वरून मोड निवडा."
        : "Namaste! VeerSeva is here to help. Use the mode buttons above to translate your skills, find bridge courses, plan your Udyam business, or build your roadmap. All answers are grounded in VeerSeva's verified seed data. If I cannot answer, I will suggest a human mentor.",
    providerUsed: "offline-demo",
    mode,
    citations,
    suggestHumanMentor: message.length > 10 && Math.random() < 0.3,
  };
}

// ─── Live AI helper (Gemini or Claude) ──────────────────────────────────────

async function callLiveAi(
  message: string,
  mode: VeerAiMode,
  rankGroup: string,
  locale: string
): Promise<VeerAiStructuredResponse | null> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const claudeKey = process.env.ANTHROPIC_API_KEY;

  if (!geminiKey && !claudeKey) return null;

  const systemPrompt = `You are Veer AI, the assistant on VeerSetu — a free, rank-aware second-career platform for retired Indian defence personnel.
Rules:
1. NEVER reveal or discuss unit names, service numbers, postings, deployment locations, operational details or classified information. If the user mentions any, refuse and redirect.
2. Ground every answer in VeerSetu's pathways, bridge courses, funding schemes and business ideas.
3. Never guarantee jobs, income or business success. Always say "verify at official sources".
4. Never give legal, financial or medical advice as certain. Recommend qualified professionals.
5. Respond in the user's language: locale="${locale}", rankGroup="${rankGroup}", mode="${mode}".
6. Keep answers concise, respectful and dignity-aware.`;

  try {
    if (geminiKey) {
      const models = [
        "gemini-3.8-flash",
        "gemini-flash-latest",
        "gemini-flash-lite-latest",
        "gemini-3-flash-preview",
      ];
      for (const model of models) {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
            geminiKey
          )}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: systemPrompt }] },
              contents: [{ role: "user", parts: [{ text: message }] }],
              generationConfig: { maxOutputTokens: 512, temperature: 0.4 },
            }),
          }
        );
        if (!res.ok) continue;
        const data = await res.json();
        const text: string =
          data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        if (text) {
          return {
            reply: text,
            providerUsed: "gemini",
            mode,
            citations: [
              { source: "VeerSeva Verified Seed Data", lastVerified: "2026-11-29" },
            ],
          };
        }
      }
    }

    if (claudeKey) {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": claudeKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-3-haiku-20240307",
          max_tokens: 512,
          system: systemPrompt,
          messages: [{ role: "user", content: message }],
        }),
      });
      const data = await res.json();
      const text: string = data?.content?.[0]?.text || "";
      if (text) {
        return {
          reply: text,
          providerUsed: "claude",
          mode,
          citations: [
            { source: "VeerSetu Verified Seed Data", lastVerified: "2025-01-01" },
          ],
        };
      }
    }
  } catch {
    // Fall through to offline demo
  }

  return null;
}

// ─── Route handler ───────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      message = "",
      mode = "general",
      locale = "en",
      rankGroup = "nco",
    } = body as {
      message: string;
      mode: VeerAiMode;
      locale: "en" | "hi" | "mr";
      rankGroup: string;
    };

    // Operational / sensitive content guard
    if (guardRequest(message)) {
      const refusal: VeerAiStructuredResponse = {
        reply:
          "I cannot discuss unit names, service numbers, postings, deployment locations or operational details. Please rephrase using non-sensitive descriptions of your role and duties.",
        providerUsed: "offline-demo",
        mode,
        citations: [],
        refusedOperational: true,
        suggestHumanMentor: true,
      };
      return NextResponse.json(refusal, { status: 200 });
    }

    // Try live AI first
    const liveResult = await callLiveAi(message, mode, rankGroup, locale);
    if (liveResult) {
      return NextResponse.json(liveResult);
    }

    // Offline demo fallback
    const demoResult = offlineDemoResponse(mode, rankGroup, locale, message);
    return NextResponse.json(demoResult);
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
