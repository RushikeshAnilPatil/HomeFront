"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ExternalLink,
  Heart,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Wind,
} from "lucide-react";
import { SainikLocatorCard } from "@/components/SainikLocatorCard";
import { useVeer } from "@/context/VeerContext";
import { TRUSTED_PORTALS } from "@/data/community";
import { pickText } from "@/lib/i18n";

const LS_WELLBEING_KEY = "homefront_wellbeing_checkin_v1";

const BREATH_PHASES = ["Inhale slowly (4s)", "Hold calmly (4s)", "Exhale gently (4s)", "Rest (4s)"];

export default function MentalHealthPage() {
  const { locale } = useVeer();

  // Private local-only check-in state
  const [sleep, setSleep] = useState(3);
  const [stress, setStress] = useState(2);
  const [purpose, setPurpose] = useState(4);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // Box breathing timer
  const [breathingActive, setBreathingActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(4);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_WELLBEING_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.sleep === "number") setSleep(parsed.sleep);
        if (typeof parsed.stress === "number") setStress(parsed.stress);
        if (typeof parsed.purpose === "number") setPurpose(parsed.purpose);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!breathingActive) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setPhaseIdx((p) => (p + 1) % BREATH_PHASES.length);
          return 4;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [breathingActive]);

  const saveLocalCheckin = () => {
    try {
      localStorage.setItem(
        LS_WELLBEING_KEY,
        JSON.stringify({ sleep, stress, purpose, updatedAt: new Date().toISOString() })
      );
      setSavedNotice("Saved privately on this device only (never sent to any server).");
    } catch {
      setSavedNotice("Could not save locally.");
    }
  };

  const healthPortals = TRUSTED_PORTALS.filter((p) => p.category === "Mental Health");

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
          <Heart className="w-4 h-4 text-[#1F5C66]" />
          <span>Mental Health & Transition Wellbeing • 100% Private</span>
        </div>
        <h1 className="font-geo text-4xl text-black">
          Strength Includes Looking After Your Mind
        </h1>
        <p className="text-sm sm:text-base text-zinc-700 max-w-3xl">
          Leaving decades of structured service, camaraderie, and routine is a major life shift. Feeling unsettled, restless, or unheard during transition is common — and support is always dignified and confidential.
        </p>

        {/* Crisis / Helpline Banner */}
        <div className="rounded-2xl border-2 border-[#0B4DA2] bg-[#A8E0F0]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <PhoneCall className="w-5 h-5 text-[#0B4DA2] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-zinc-900">
              <p className="font-bold">Need to speak with a trained counsellor right now? (Free, 24x7, Multilingual)</p>
              <p className="text-zinc-700 mt-0.5">
                Call <strong>Tele-MANAS: 14416</strong> or <strong>1800-891-4416</strong> • <strong>Kiran Helpline: 1800-599-0019</strong> • Emergency: <strong>112</strong>
              </p>
            </div>
          </div>
          <a
            href="tel:14416"
            className="shrink-0 rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-bold text-white text-center hover:bg-[#093d82]"
          >
            Call 14416 (Tele-MANAS)
          </a>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Private Local-Only Wellbeing Check-in */}
        <section className="lg:col-span-7 paper-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="font-geo text-2xl text-black">Private Transition Check-In</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#A6D60B]/30 px-2.5 py-0.5 text-[11px] font-bold text-zinc-900">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1F5C66]" /> Local-Only (Never Shared)
            </span>
          </div>
          <p className="text-xs text-zinc-600">
            This reflection stays only in your browser. Use it to notice patterns during your civilian transition.
          </p>

          <div className="space-y-4 text-sm">
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>Sleep & Rest Quality (1 = Restless, 5 = Restful)</span>
                <span className="text-[#0B4DA2]">{sleep}/5</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={sleep}
                onChange={(e) => setSleep(Number(e.target.value))}
                className="w-full accent-[#0B4DA2]"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>Transition Stress Load (1 = Calm, 5 = Heavy)</span>
                <span className="text-[#1F5C66]">{stress}/5</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={stress}
                onChange={(e) => setStress(Number(e.target.value))}
                className="w-full accent-[#1F5C66]"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>Sense of Daily Purpose & Routine (1 = Lost, 5 = Anchored)</span>
                <span className="text-[#0B4DA2]">{purpose}/5</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={purpose}
                onChange={(e) => setPurpose(Number(e.target.value))}
                className="w-full accent-[#0B4DA2]"
              />
            </div>
          </div>

          {/* Gentle suggestion */}
          <div className="rounded-xl border border-zinc-300 bg-[#FAF9F6] p-3.5 text-xs text-zinc-800 space-y-1">
            <p className="font-bold text-[#1F5C66] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Gentle Suggestion Based on Your Check-In:
            </p>
            {stress >= 4 || sleep <= 2 ? (
              <p>
                Your stress or sleep score shows a heavy week. Try 2 minutes of box breathing on the right, speak openly with a peer in the{" "}
                <Link href="/community" className="text-[#0B4DA2] font-bold underline">
                  Fauji Buddy Check-in Circle
                </Link>
                , or call <strong>14416 (Tele-MANAS)</strong> for confidential support.
              </p>
            ) : (
              <p>
                You are maintaining steady balance. Staying connected with a weekly{" "}
                <Link href="/community" className="text-[#0B4DA2] font-bold underline">
                  Veteran Community Circle
                </Link>{" "}
                or mentoring students for 1–2 Seva hours keeps daily purpose strong.
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={saveLocalCheckin}
              className="rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-bold text-white hover:bg-[#093d82] cursor-pointer"
            >
              Save Check-In Privately
            </button>
            {savedNotice && <span className="text-xs font-semibold text-[#1F5C66]">{savedNotice}</span>}
          </div>
        </section>

        {/* Interactive Box Breathing */}
        <section className="lg:col-span-5 paper-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Wind className="w-5 h-5 text-[#1F5C66]" />
              <h2 className="font-geo text-2xl text-black">2-Minute Tactical Box Breathing</h2>
            </div>
            <p className="text-xs text-zinc-700">
              Used globally to steady heart rate and clear mental fog in 60–120 seconds.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-zinc-900 bg-[#FAF9F6] p-6 text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1F5C66]">
              {breathingActive ? BREATH_PHASES[phaseIdx] : "Ready when you are"}
            </p>
            <p className="font-geo text-5xl text-black">
              {breathingActive ? `${secondsLeft}s` : "4-4-4-4"}
            </p>
            <p className="text-xs text-zinc-600">
              {breathingActive ? "Follow the rhythm gently" : "Press Start for a 4-second guided cycle"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (breathingActive) {
                setBreathingActive(false);
              } else {
                setPhaseIdx(0);
                setSecondsLeft(4);
                setBreathingActive(true);
              }
            }}
            className={`w-full rounded-xl py-2.5 text-sm font-bold cursor-pointer ${
              breathingActive
                ? "bg-zinc-900 text-white"
                : "bg-[#A6D60B] text-black border border-zinc-900 hover:brightness-95"
            }`}
          >
            {breathingActive ? "Pause Breathing Guide" : "Start Box Breathing"}
          </button>
        </section>
      </div>

      {/* Verified Mental Health & ECHS Portals */}
      <section className="paper-card rounded-2xl p-6 space-y-4">
        <h2 className="font-geo text-2xl text-black">Verified Mental Health & Defence Healthcare Support</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {healthPortals.map((p) => (
            <div key={p.id} className="rounded-xl border border-zinc-300 bg-white p-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <p className="font-bold text-sm text-zinc-900">{p.name}</p>
                <span className="text-[11px] text-zinc-500">Verified: {p.lastVerified}</span>
              </div>
              <p className="text-xs text-zinc-700">{pickText(p.description, locale)}</p>
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0B4DA2] hover:underline"
              >
                {p.contact} <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
        <div className="flex items-start gap-2 text-xs text-zinc-600 pt-1">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-zinc-500" />
          <span>
            VeerSeva is a peer & navigation prototype, not a clinical medical service. In any emergency or crisis, call <strong>14416</strong> or <strong>112</strong> or visit your nearest ECHS Polyclinic / hospital.
          </span>
        </div>
      </section>

      {/* District-Level Zila Sainik Board & ECHS Directory */}
      <SainikLocatorCard />
    </div>
  );
}
