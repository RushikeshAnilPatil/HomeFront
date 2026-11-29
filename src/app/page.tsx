"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HeroCollageSvg, TealDoodleUnderline } from "@/components/HalftoneArtwork";
import { useVeer } from "@/context/VeerContext";
import { RANK_PATHWAYS } from "@/data/pathways";
import { pickText, RANK_LABELS, UI_STRINGS } from "@/lib/i18n";
import { RankGroup } from "@/types/veersetu";

export default function LandingPage() {
  const router = useRouter();
  const { locale, switchDemoUser, employerPledges, setVeerAiOpen } = useVeer();

  const handleTryDemo = (rank: RankGroup) => {
    switchDemoUser(rank);
    router.push("/my-bridge");
  };

  const rankCards: {
    rank: RankGroup;
    badge: string;
    highlights: string[];
  }[] = [
    {
      rank: "nco",
      badge: "NCO • 15–20 yrs",
      highlights: [
        "Warehouse & Logistics Supervisor",
        "Safety & Fire Officer (EHS)",
        "Security Ops Management & Drone/GIS",
      ],
    },
    {
      rank: "jco",
      badge: "JCO • 24–30 yrs",
      highlights: [
        "NSQF Trainer & Assessor",
        "NCC / School & Disaster Instructor",
        "FPO / Cooperative Manager & Consulting",
      ],
    },
    {
      rank: "officer",
      badge: "Officer • Command & Staff",
      highlights: [
        "5-Pillar Knowledge-Gap Audit",
        "Reverse Mentoring + AI/ESG Refresh",
        "Board Advisory, CSR & Institution Building",
      ],
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="paper-card rounded-3xl p-6 sm:p-10 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#A8E0F0] px-3.5 py-1 text-xs font-bold text-zinc-900">
              <ShieldCheck className="w-4 h-4 text-[#1F5C66]" aria-hidden="true" />
              <span>PS-08 SecondMission • Free Forever for Veterans</span>
            </div>

            <div>
              <h1 className="font-geo text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-black">
                {pickText(UI_STRINGS.heroHeadline, locale)}
              </h1>
              <TealDoodleUnderline className="w-48 h-4 mt-2" />
            </div>

            <p className="text-base sm:text-lg text-zinc-800 leading-relaxed max-w-2xl">
              {pickText(UI_STRINGS.heroSub, locale)}
            </p>

            {/* Primary CTA + AI button */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#0B4DA2] px-6 py-4 text-base font-bold text-white shadow-md hover:bg-[#093d82] transition"
              >
                <span>{pickText(UI_STRINGS.startBridge, locale)}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setVeerAiOpen(true)}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#1F5C66] bg-white px-5 py-3.5 text-base font-bold text-[#1F5C66] hover:bg-[#A8E0F0]/35 transition cursor-pointer"
              >
                <Sparkles className="w-5 h-5" aria-hidden="true" />
                <span>Ask Veer AI</span>
              </button>
            </div>

            {/* One-click Demo Login Strip for Judges */}
            <div className="pt-3 border-t border-zinc-200 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1F5C66]">
                {pickText(UI_STRINGS.tryDemoTitle, locale)}:
              </p>
              <div className="flex flex-wrap gap-2">
                {(["nco", "jco", "officer"] as RankGroup[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleTryDemo(r)}
                    className="rounded-xl border border-zinc-900 bg-[#FAF9F6] hover:bg-[#A6D60B] px-3.5 py-2 text-xs sm:text-sm font-bold text-black transition cursor-pointer"
                  >
                    Try demo as {r.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <HeroCollageSvg />
          </div>
        </div>
      </section>

      {/* Three Rank Cards */}
      <section aria-labelledby="rank-tracks-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 id="rank-tracks-heading" className="font-geo text-3xl sm:text-4xl text-black">
              Three Rank-Aware Bridges
            </h2>
            <p className="text-sm text-zinc-700">
              Existing portals treat every veteran the same. VeerSeva honours your leadership level.
            </p>
          </div>
          <Link href="/pathways" className="text-sm font-bold text-[#0B4DA2] underline">
            Explore full timelines →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rankCards.map((card) => {
            const pathway = RANK_PATHWAYS[card.rank];
            return (
              <article
                key={card.rank}
                className="paper-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
                      {card.badge}
                    </span>
                    <span className="rounded-full bg-[#A6D60B]/70 px-2.5 py-0.5 text-[11px] font-bold text-black">
                      Dignity Guard
                    </span>
                  </div>
                  <h3 className="font-geo text-2xl text-black">
                    {pickText(RANK_LABELS[card.rank], locale)}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {pickText(pathway.summary, locale)}
                  </p>
                  <ul className="space-y-1.5 text-sm text-zinc-900 pt-1">
                    {card.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-[#1F5C66] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-zinc-200 flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleTryDemo(card.rank)}
                    className="flex-1 rounded-xl bg-[#0B4DA2] py-2.5 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
                  >
                    Open {card.rank.toUpperCase()} Bridge
                  </button>
                  <Link
                    href={`/pathways?rank=${card.rank}`}
                    className="rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
                  >
                    Timeline
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-it-works-heading" className="paper-card rounded-3xl p-6 sm:p-8 space-y-6">
        <h2 id="how-it-works-heading" className="font-geo text-3xl text-black">
          {pickText(UI_STRINGS.howItWorks, locale)}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#A8E0F0] flex items-center justify-center">
              <Compass className="w-5 h-5 text-[#1F5C66]" aria-hidden="true" />
            </div>
            <h3 className="font-bold text-base text-black">1. Safe 3-Step Onboarding</h3>
            <p className="text-sm text-zinc-700">
              Select rank group, exit age, service years, and civilian interests using clean chips. Sensitive unit/posting terms are automatically blocked.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#A6D60B]/60 flex items-center justify-center">
              <Award className="w-5 h-5 text-zinc-900" aria-hidden="true" />
            </div>
            <h3 className="font-bold text-base text-black">2. Reskill, Audit, or Build Udyam</h3>
            <p className="text-sm text-zinc-700">
              Follow verified timelines, filter 25 sample NSQF/DGR/SWAYAM bridge courses, or plan a micro-enterprise with our break-even calculator.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#A8E0F0] flex items-center justify-center">
              <HeartHandshake className="w-5 h-5 text-[#0B4DA2]" aria-hidden="true" />
            </div>
            <h3 className="font-bold text-base text-black">3. Two-Way Seva Bridge</h3>
            <p className="text-sm text-zinc-700">
              Mentor students in leadership & crisis calm to earn Seva Hours, while young professionals teach you digital & AI tools in return.
            </p>
          </div>
        </div>
      </section>

      {/* Dignity Pledge Section */}
      <section aria-labelledby="dignity-pledge-heading" className="paper-card rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A6D60B] px-3 py-1 text-xs font-bold text-black">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Verified Dignity Guard</span>
            </div>
            <h2 id="dignity-pledge-heading" className="font-geo text-3xl text-black">
              {pickText(UI_STRINGS.dignityPledgeTitle, locale)}
            </h2>
            <p className="text-sm sm:text-base text-zinc-800">
              VeerSeva ranks pathways strictly by leadership fit—never defaulting NCOs or JCOs to low-skill watchman jobs. Partner employers sign our Dignity Pledge committing to fair supervisory titles, transparent pay bands, and skill-matched onboarding.
            </p>
          </div>
          <Link
            href="/partner"
            className="shrink-0 rounded-xl border-2 border-[#0B4DA2] bg-white px-4 py-3 text-sm font-bold text-[#0B4DA2] hover:bg-[#0B4DA2] hover:text-white transition text-center"
          >
            Employer Pledge & Partner Metrics →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {employerPledges.slice(0, 4).map((emp) => (
            <div key={emp.id} className="rounded-2xl border border-zinc-300 bg-white p-4 space-y-2">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-bold text-[#1F5C66] uppercase">{emp.sector}</span>
                <span className="rounded-md bg-[#A6D60B]/70 px-2 py-0.5 text-[10px] font-bold text-black">
                  Pledge Verified
                </span>
              </div>
              <p className="font-bold text-sm text-zinc-900">{emp.organization}</p>
              <p className="text-xs text-zinc-600">Band: {emp.minLeadershipBand}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {emp.pledgedRoles.slice(0, 2).map((role) => (
                  <span
                    key={role}
                    className="rounded-md bg-[#A8E0F0]/50 px-2 py-0.5 text-[11px] font-medium text-zinc-900"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Holistic SecondMission Pillars: Finance, Business Mentors, Community, Mental Health */}
      <section className="space-y-4">
        <div className="paper-card rounded-2xl p-5 bg-[#A8E0F0]/25 border-2 border-[#0B4DA2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="rounded-full bg-[#A6D60B] px-2.5 py-0.5 text-[11px] font-bold text-black">
              Retiring Within 1 Year?
            </span>
            <h2 className="font-geo text-2xl sm:text-3xl text-black">
              12-Month Pre-Retirement Transition Planner
            </h2>
            <p className="text-xs sm:text-sm text-zinc-700">
              Use our interactive quarter-by-quarter countdown (12–9m, 8–6m, 5–3m, 2–0m) to lock in DGR courses, financial runway, SPARSH/ECHS, and mentors before exit.
            </p>
          </div>
          <Link
            href="/pre-retirement"
            className="shrink-0 rounded-xl bg-[#0B4DA2] px-5 py-3 text-sm font-bold text-white hover:bg-[#093d82] text-center"
          >
            Plan Your 12 Months →
          </Link>
        </div>

        <h2 className="font-geo text-3xl text-black pt-2">Complete Support Ecosystem</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/finance" className="paper-card rounded-2xl p-5 space-y-2 hover:border-[#0B4DA2] transition">
            <span className="rounded-full bg-[#A8E0F0] px-2.5 py-0.5 text-[11px] font-bold text-zinc-900">
              Pension & Runway
            </span>
            <h3 className="font-bold text-base text-black">Finance Manager</h3>
            <p className="text-xs text-zinc-700">
              Monthly pension & budget planner, transition runway calculator, and corpus ring-fencing before any venture.
            </p>
          </Link>
          <Link href="/business-guide" className="paper-card rounded-2xl p-5 space-y-2 hover:border-[#0B4DA2] transition">
            <span className="rounded-full bg-[#A6D60B]/60 px-2.5 py-0.5 text-[11px] font-bold text-black">
              Udyam + Mentors
            </span>
            <h3 className="font-bold text-base text-black">Business Guide & Mentors</h3>
            <p className="text-xs text-zinc-700">
              10 veteran-friendly business ideas, MUDRA/PMEGP schemes, break-even calculator, and dedicated veteran founders as mentors.
            </p>
          </Link>
          <Link href="/community" className="paper-card rounded-2xl p-5 space-y-2 hover:border-[#0B4DA2] transition">
            <span className="rounded-full bg-[#A8E0F0] px-2.5 py-0.5 text-[11px] font-bold text-zinc-900">
              Peer Circles
            </span>
            <h3 className="font-bold text-base text-black">Veteran Community</h3>
            <p className="text-xs text-zinc-700">
              Join craft & transition circles, ask peers safely with Sensitive-Content Guard, and log Two-Way Seva Hours.
            </p>
          </Link>
          <Link href="/mental-health" className="paper-card rounded-2xl p-5 space-y-2 hover:border-[#0B4DA2] transition">
            <span className="rounded-full bg-[#A6D60B]/60 px-2.5 py-0.5 text-[11px] font-bold text-black">
              14416 Tele-MANAS
            </span>
            <h3 className="font-bold text-base text-black">Mental Health & Wellbeing</h3>
            <p className="text-xs text-zinc-700">
              Private local-only transition check-in, tactical box breathing, ECHS & 24x7 Tele-MANAS helpline access.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
