"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  CheckCircle2,
  ExternalLink,
  Mic,
  MicOff,
  Send,
  ShieldAlert,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { SUPPORTED_LOCALES } from "@/lib/i18n";
import { checkSensitiveContent } from "@/lib/privacyGuard";
import { TranslatedSkillDraft, VeerAiMode, VeerAiStructuredResponse } from "@/lib/veerAiRetrieval";

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  text: string;
  meta?: VeerAiStructuredResponse;
}

const MODE_LABELS: { id: VeerAiMode; label: { en: string; hi: string; mr: string } }[] = [
  { id: "general", label: { en: "Ask / Search", hi: "पूछें / खोजें", mr: "विचारा / शोधा" } },
  { id: "skill_translator", label: { en: "Skill Translator", hi: "कौशल अनुवादक", mr: "कौशल्य भाषांतर" } },
  { id: "bridge_planner", label: { en: "Bridge Planner", hi: "सेतु योजना", mr: "सेतू योजना" } },
  { id: "course_recommender", label: { en: "Course Finder", hi: "कोर्स सलाह", mr: "कोर्स शोधक" } },
  { id: "business_coach", label: { en: "Udyam Coach", hi: "उद्यम कोच", mr: "उद्यम कोच" } },
  { id: "resume_writer", label: { en: "Bio / Resume", hi: "बायो / रिज्यूमे", mr: "बायो / रिझ्युमे" } },
  { id: "knowledge_refresh", label: { en: "Refresh Coach", hi: "रिफ्रेश कोच", mr: "रिफ्रेश कोच" } },
];

export function VeerAiWidget() {
  const {
    profile,
    locale,
    veerAiOpen,
    setVeerAiOpen,
    saveProfile,
    toggleSavedCourse,
    setTalkToHumanOpen,
  } = useVeer();

  const [mode, setMode] = useState<VeerAiMode>("general");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [guardWarning, setGuardWarning] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [ttsSupported, setTtsSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [editableSkills, setEditableSkills] = useState<TranslatedSkillDraft[] | null>(null);
  const [editableResume, setEditableResume] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      id: "welcome",
      role: "assistant",
      text:
        locale === "hi"
          ? "नमस्ते! मैं Veer AI हूँ। रैंक-आधारित करियर सलाह, कौशल अनुवाद, कोर्स या उद्यम योजना पूछें। कृपया यूनिट नाम, सर्विस नंबर या तैनाती स्थान न लिखें।"
          : locale === "mr"
          ? "नमस्कार! मी Veer AI आहे. रँक-आधारित करिअर, कौशल्य भाषांतर, कोर्सेस किंवा व्यवसाय मार्गदर्शन विचारा. कृपया युनिटचे नाव, सर्व्हिस नंबर किंवा तैनाती ठिकाण लिहू नका."
          : "Namaste! I am Veer AI. Ask for skill translation, rank-aware pathways, courses, Udyam business plans, or Officer tech refreshers. Never enter unit names, service numbers, or locations.",
    },
  ]);

  const recognitionRef = useRef<{ stop: () => void; start: () => void } | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const w = window as unknown as {
        SpeechRecognition?: unknown;
        webkitSpeechRecognition?: unknown;
        speechSynthesis?: unknown;
      };
      setSpeechSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
      setTtsSupported(Boolean(w.speechSynthesis));
    }
  }, []);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, veerAiOpen]);

  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (ev: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (ev: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechRec) return;

    const speechLang = SUPPORTED_LOCALES.find((l) => l.code === locale)?.speechLang || "en-IN";
    const rec = new SpeechRec();
    rec.lang = speechLang;
    rec.interimResults = false;
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const speakText = (id: string, text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text.replace(/\*\*/g, ""));
    utter.lang = SUPPORTED_LOCALES.find((l) => l.code === locale)?.speechLang || "en-IN";
    utter.onend = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utter);
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setSavedFeedback(null);
    const guard = checkSensitiveContent(trimmed);
    if (guard.blocked) {
      setGuardWarning(
        `Privacy Guard blocked sending: ${guard.reasons.join("; ")}. Please remove unit names, postings, service numbers, or locations.`
      );
      return;
    }

    setGuardWarning(null);
    const userMsg: ChatTurn = { id: `u-${Date.now()}`, role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/veer-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          mode,
          locale,
          rankGroup: profile?.rankGroup || "nco",
          ageAtExit: profile?.ageAtExit || 40,
          yearsOfService: profile?.yearsOfService || 17,
        }),
      });
      const data = (await res.json()) as VeerAiStructuredResponse;
      const botMsg: ChatTurn = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: data.reply || "Could not generate response.",
        meta: data,
      };
      setMessages((prev) => [...prev, botMsg]);
      if (data.translatedSkills) setEditableSkills(data.translatedSkills);
      if (data.resumeDraft) setEditableResume(data.resumeDraft);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: "Offline connection fallback active: please check your network or try one of the quick topic buttons.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const saveTranslatedSkillsToProfile = async () => {
    if (!profile || !editableSkills) return;
    const res = await saveProfile({ ...profile, translatedSkills: editableSkills });
    setSavedFeedback(res.ok ? "Translated skills saved to My Bridge!" : res.error || "Blocked");
  };

  const saveResumeDraftToProfile = async () => {
    if (!profile || !editableResume) return;
    const res = await saveProfile({ ...profile, draftBio: editableResume });
    setSavedFeedback(res.ok ? "Bio saved to Profile after your review!" : res.error || "Blocked");
  };

  return (
    <>
      {/* Floating launcher button */}
      {!veerAiOpen && (
        <button
          type="button"
          onClick={() => setVeerAiOpen(true)}
          aria-label="Open Veer AI Assistant"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#0B4DA2] px-5 py-3.5 text-white shadow-lg hover:bg-[#093d82] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#A6D60B] transition-transform hover:scale-105 cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-[#A6D60B]" aria-hidden="true" />
          <span className="font-bold tracking-wide text-sm sm:text-base">Veer AI</span>
        </button>
      )}

      {/* Chat panel */}
      {veerAiOpen && (
        <aside
          aria-label="Veer AI Assistant"
          className="fixed bottom-3 right-3 left-3 sm:left-auto sm:w-[430px] max-h-[85vh] z-50 flex flex-col rounded-2xl border-2 border-zinc-900 bg-[#FAF9F6] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0B4DA2] text-white">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-[#A6D60B]" aria-hidden="true" />
              <div>
                <h2 className="font-geo text-xl leading-none tracking-wide">Veer AI</h2>
                <p className="text-[11px] text-sky-100">
                  Grounded • {profile ? profile.rankGroup.toUpperCase() : "NCO"} • {locale.toUpperCase()}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setVeerAiOpen(false)}
              aria-label="Close Veer AI"
              className="p-1.5 rounded-lg hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-[#A6D60B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mode selector chips */}
          <div className="flex gap-1.5 overflow-x-auto px-3 py-2 bg-[#EDEDED] border-b border-zinc-300">
            {MODE_LABELS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
                  mode === m.id
                    ? "bg-[#1F5C66] text-white border-[#1F5C66]"
                    : "bg-white text-zinc-800 border-zinc-300 hover:bg-[#A8E0F0]/40"
                }`}
              >
                {m.label[locale as "en" | "hi" | "mr"] || m.label.en}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 text-sm min-h-[240px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[92%] rounded-xl px-3.5 py-2.5 whitespace-pre-wrap leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#0B4DA2] text-white"
                      : "bg-white border border-zinc-300 text-zinc-900 shadow-xs"
                  }`}
                >
                  {m.meta?.providerUsed && (
                    <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                          m.meta.providerUsed === "offline-demo"
                            ? "bg-[#A8E0F0] text-zinc-900"
                            : "bg-[#A6D60B] text-zinc-900"
                        }`}
                      >
                        {m.meta.providerUsed === "offline-demo"
                          ? "Offline Demo Mode (Grounded)"
                          : `Live ${m.meta.providerUsed}`}
                      </span>
                      {ttsSupported && (
                        <button
                          type="button"
                          onClick={() => speakText(m.id, m.text)}
                          aria-label="Read response aloud"
                          className="inline-flex items-center gap-1 text-[11px] text-[#0B4DA2] hover:underline cursor-pointer"
                        >
                          {speakingId === m.id ? (
                            <>
                              <VolumeX className="w-3.5 h-3.5" /> Stop
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" /> Listen
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  )}

                  <div>{m.text}</div>

                  {/* Citations */}
                  {m.meta?.citations && m.meta.citations.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-zinc-200 space-y-1">
                      <p className="text-[11px] font-bold text-[#1F5C66]">Sources & Verified Dates:</p>
                      {m.meta.citations.map((c, idx) => (
                        <div key={idx} className="text-[11px] text-zinc-700 flex items-center gap-1 flex-wrap">
                          <span>• {c.source}</span>
                          <span className="text-zinc-500">(Verified: {c.lastVerified})</span>
                          {c.url && (
                            <a
                              href={c.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-0.5 text-[#0B4DA2] underline"
                            >
                              Portal <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Quick Save recommended courses */}
                  {m.meta?.recommendedCourseIds && m.meta.recommendedCourseIds.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.meta.recommendedCourseIds.map((cid) => {
                        const isSaved = profile?.savedCourseIds.includes(cid);
                        return (
                          <button
                            key={cid}
                            type="button"
                            onClick={() => toggleSavedCourse(cid)}
                            className="rounded-md bg-[#A8E0F0]/60 hover:bg-[#A6D60B]/60 px-2 py-1 text-[11px] font-semibold text-zinc-900 cursor-pointer"
                          >
                            {isSaved ? "✓ Saved in Plan" : `+ Save ${cid}`}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {m.meta?.suggestHumanMentor && (
                    <button
                      type="button"
                      onClick={() => setTalkToHumanOpen(true)}
                      className="mt-2 inline-flex items-center gap-1 rounded-lg bg-[#1F5C66] px-2.5 py-1 text-xs font-semibold text-white cursor-pointer"
                    >
                      Talk to a human / Find Mentor
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Editable Translated Skills Review Box */}
            {editableSkills && editableSkills.length > 0 && (
              <div className="rounded-xl border border-[#1F5C66] bg-[#A8E0F0]/25 p-3 space-y-2">
                <p className="text-xs font-bold text-[#1F5C66]">
                  Review & Adjust Confidence Before Saving:
                </p>
                {editableSkills.map((sk, idx) => (
                  <div key={idx} className="bg-white rounded-lg p-2 border border-zinc-200 space-y-1">
                    <p className="text-xs font-semibold text-zinc-900">{sk.competency}</p>
                    <div className="flex items-center justify-between text-[11px] text-zinc-700">
                      <span>{sk.roleFamily}</span>
                      <label className="flex items-center gap-1.5">
                        <span>{sk.confidence}%</span>
                        <input
                          type="range"
                          min={50}
                          max={100}
                          value={sk.confidence}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setEditableSkills((prev) =>
                              prev ? prev.map((item, i) => (i === idx ? { ...item, confidence: val } : item)) : prev
                            );
                          }}
                          className="w-20 accent-[#0B4DA2]"
                        />
                      </label>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={saveTranslatedSkillsToProfile}
                  className="w-full rounded-lg bg-[#0B4DA2] text-white py-1.5 text-xs font-semibold hover:bg-[#093d82] cursor-pointer"
                >
                  Save Reviewed Skills to My Bridge
                </button>
              </div>
            )}

            {/* Editable Resume Bio Review Box */}
            {editableResume !== null && (
              <div className="rounded-xl border border-[#1F5C66] bg-white p-3 space-y-2">
                <label className="block text-xs font-bold text-[#1F5C66]">
                  Review & Edit Bio Draft Before Saving:
                </label>
                <textarea
                  rows={3}
                  value={editableResume}
                  onChange={(e) => setEditableResume(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 p-2 text-xs text-zinc-900"
                />
                <button
                  type="button"
                  onClick={saveResumeDraftToProfile}
                  className="w-full rounded-lg bg-[#0B4DA2] text-white py-1.5 text-xs font-semibold hover:bg-[#093d82] cursor-pointer"
                >
                  Save Reviewed Bio to Profile
                </button>
              </div>
            )}

            {savedFeedback && (
              <div className="flex items-center gap-1.5 rounded-lg bg-[#A6D60B]/30 px-3 py-1.5 text-xs font-semibold text-zinc-900">
                <CheckCircle2 className="w-4 h-4 text-[#1F5C66]" />
                <span>{savedFeedback}</span>
              </div>
            )}

            {loading && (
              <p className="text-xs text-zinc-600 italic">Searching HomeFront verified data...</p>
            )}
            <div ref={listEndRef} />
          </div>

          {/* Sensitive content warning */}
          {guardWarning && (
            <div
              role="alert"
              className="mx-3 mb-2 flex items-start gap-2 rounded-lg border border-red-400 bg-red-50 p-2.5 text-xs text-red-900"
            >
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
              <span>{guardWarning}</span>
            </div>
          )}

          {/* Input form */}
          <form onSubmit={handleSend} className="p-3 border-t border-zinc-300 bg-white space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  mode === "skill_translator"
                    ? "Describe non-sensitive duties (e.g., led 20-person store & fleet dispatch)..."
                    : "Ask Veer AI in EN / हिं / मरा..."
                }
                aria-label="Message Veer AI"
                className="flex-1 rounded-xl border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:border-[#0B4DA2]"
              />
              {speechSupported && (
                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  aria-label={listening ? "Stop voice input" : "Start voice input"}
                  title={listening ? "Listening..." : "Voice input"}
                  className={`p-2.5 rounded-xl border cursor-pointer ${
                    listening
                      ? "bg-red-600 text-white border-red-600 animate-pulse"
                      : "bg-[#EDEDED] text-zinc-800 border-zinc-300 hover:bg-[#A8E0F0]"
                  }`}
                >
                  {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              )}
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-[#0B4DA2] text-white hover:bg-[#093d82] disabled:opacity-40 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between text-[11px] text-zinc-500">
              <span>
                {speechSupported
                  ? "Voice input & TTS active (Web Speech API)"
                  : "Voice input unsupported in this browser"}
              </span>
              <span>No operational / unit data</span>
            </div>
          </form>
        </aside>
      )}
    </>
  );
}
