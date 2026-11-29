"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  Compass,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { RANK_LABELS, pickText } from "@/lib/i18n";
import { RankGroup } from "@/types/veersetu";

interface QuarterTask {
  id: string;
  label: string;
  href?: string;
  linkText?: string;
}

interface QuarterPhase {
  id: string;
  windowLabel: string;
  minMonth: number;
  maxMonth: number;
  title: string;
  summary: string;
  tasks: QuarterTask[];
}

const PRE_RETIREMENT_PHASES: QuarterPhase[] = [
  {
    id: "q1",
    windowLabel: "12–9 Months Before Exit",
    minMonth: 9,
    maxMonth: 12,
    title: "1. Direction, DGR Window & Skill Translation",
    summary:
      "Start before your final year rush. Explore DGR resettlement courses (open during final 1–2 years of service) and map your military duties into civilian role families.",
    tasks: [
      {
        id: "pre-1",
        label: "Complete VeerSeva 3-step Onboarding (rank, exit age, service years, interests)",
        href: "/onboarding",
        linkText: "Open Onboarding →",
      },
      {
        id: "pre-2",
        label: "Translate non-sensitive duties into civilian competencies using Veer AI",
      },
      {
        id: "pre-3",
        label: "Check DGR Resettlement Course eligibility & nomination deadlines (dgrindia.gov.in)",
        href: "/courses",
        linkText: "Browse 25 Courses →",
      },
    ],
  },
  {
    id: "q2",
    windowLabel: "8–6 Months Before Exit",
    minMonth: 6,
    maxMonth: 8,
    title: "2. Finance Ring-Fencing, Documents & Reskilling",
    summary:
      "Lock in household financial safety before taking any career or business leap. Complete one part-time NSQF or SWAYAM refresher course.",
    tasks: [
      {
        id: "pre-4",
        label: "Calculate post-retirement monthly budget & 6–12 month emergency runway",
        href: "/finance",
        linkText: "Open Finance Manager →",
      },
      {
        id: "pre-5",
        label: "Plan how gratuity/commutation will be ring-fenced (Safe Income vs. Venture cap)",
        href: "/finance",
        linkText: "Corpus Planner →",
      },
      {
        id: "pre-6",
        label: "Update PAN-Aadhaar, joint bank accounts, and insurance/PF nominations",
      },
      {
        id: "pre-7",
        label: "If considering business, validate your Udyam idea & break-even before investing",
        href: "/business-guide",
        linkText: "Open Udyam Guide →",
      },
    ],
  },
  {
    id: "q3",
    windowLabel: "5–3 Months Before Exit",
    minMonth: 3,
    maxMonth: 5,
    title: "3. Mentors, Community & Transition Wellbeing",
    summary:
      "Build your civilian circle early so you never feel isolated after hanging up the uniform. Talk to veterans who have already crossed this bridge.",
    tasks: [
      {
        id: "pre-8",
        label: "Connect with a peer career or business mentor in your target role family",
        href: "/mentors",
        linkText: "Find a Mentor →",
      },
      {
        id: "pre-9",
        label: "Join an open Craft & Transition Circle in Veteran Community",
        href: "/community",
        linkText: "Open Community →",
      },
      {
        id: "pre-10",
        label: "Prepare a clean civilian bio/resume (zero unit names, postings, or service numbers)",
      },
      {
        id: "pre-11",
        label: "Discuss transition routine & expectations openly with family; try Wellbeing Check-in",
        href: "/mental-health",
        linkText: "Mental Health & Wellbeing →",
      },
    ],
  },
  {
    id: "q4",
    windowLabel: "2–0 Months (Exit & Day-1 Launch)",
    minMonth: 0,
    maxMonth: 2,
    title: "4. SPARSH, ECHS, Zila Sainik Board & Day-1 Launch",
    summary:
      "Ensure every pension and healthcare entitlement is active on exit week so your second mission starts smoothly.",
    tasks: [
      {
        id: "pre-12",
        label: "Verify SPARSH PPO details & Digital Life Certificate setup (sparsh.defencepension.gov.in)",
      },
      {
        id: "pre-13",
        label: "Confirm ECHS smart cards & locate your District Zila Sainik Welfare Office",
        href: "/profile",
        linkText: "Open Sainik & ECHS Directory →",
      },
      {
        id: "pre-14",
        label: "Apply to Dignity Pledge employers or launch your validated 90-day Udyam plan",
        href: "/partner",
        linkText: "View Dignity Pledge Employers →",
      },
    ],
  },
];

const LS_PRE_RETIRE_KEY = "veerseva_preretire_tasks_v1";

export default function PreRetirementPage() {
  const { profile, locale, setVeerAiOpen } = useVeer();
  const [monthsLeft, setMonthsLeft] = useState<number>(12);
  const [selectedRank, setSelectedRank] = useState<RankGroup>(profile?.rankGroup || "nco");
  const [doneIds, setDoneIds] = useState<string[]>(["pre-1"]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_PRE_RETIRE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setDoneIds(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleTask = (id: string) => {
    setDoneIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(LS_PRE_RETIRE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const totalTasks = PRE_RETIREMENT_PHASES.reduce((acc, p) => acc + p.tasks.length, 0);
  const pctDone = Math.round((doneIds.length / totalTasks) * 100);

  const rankTip: Record<RankGroup, string> = {
    nco: "Focus in your final year: apply early for DGR / Skill India RPL supervisor courses (Logistics, Safety/Fire, Drone, EV) so you step straight into supervisory roles—never watchman jobs.",
    jco: "Focus in your final year: target NSQF Trainer-Assessor, NCC/school instruction, or FPO/cooperative leadership roles where your 24–30 years of seniority is the qualification.",
    officer: "Focus in your final year: run the 5-Pillar Knowledge-Gap Audit early, pair with a reverse tech mentor for AI/ESG/compliance tools, and target Board Advisory, CSR, or Institution Building.",
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
          <CalendarClock className="w-4 h-4 text-[#1F5C66]" />
          <span>12-Month Pre-Retirement Transition Planner</span>
        </div>
        <h1 className="font-geo text-4xl text-black">
          Retiring Within 1 Year? Plan Your Next 12 Months
        </h1>
        <p className="text-sm sm:text-base text-zinc-700 max-w-3xl">
          The final 12 months before exit are the highest-leverage window for DGR courses, financial ring-fencing, SPARSH/ECHS readiness, and building your civilian mentor network. Use this month-by-month planner privately on your device.
        </p>

        {/* Interactive Countdown & Rank Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2 items-center">
          <div className="md:col-span-5 rounded-2xl border border-zinc-300 bg-white p-4 space-y-2">
            <div className="flex justify-between text-xs font-bold text-zinc-800">
              <span>Months Until Retirement</span>
              <span className="text-[#0B4DA2] text-sm">{monthsLeft} months left</span>
            </div>
            <input
              type="range"
              min={0}
              max={12}
              value={monthsLeft}
              onChange={(e) => setMonthsLeft(Number(e.target.value))}
              className="w-full accent-[#0B4DA2]"
            />
            <p className="text-[11px] text-zinc-500">
              Move slider to highlight your current action quarter below.
            </p>
          </div>

          <div className="md:col-span-4 rounded-2xl border border-zinc-300 bg-white p-4 space-y-2">
            <span className="text-xs font-bold text-zinc-800 block">Your Rank Track</span>
            <div className="flex gap-1.5">
              {(["nco", "jco", "officer"] as RankGroup[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSelectedRank(r)}
                  className={`flex-1 rounded-xl py-2 text-xs font-bold border cursor-pointer ${
                    selectedRank === r
                      ? "bg-[#0B4DA2] text-white border-[#0B4DA2]"
                      : "bg-[#FAF9F6] text-zinc-800 border-zinc-300"
                  }`}
                >
                  {r.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 rounded-2xl border border-zinc-300 bg-[#A6D60B]/30 p-4 text-center space-y-1">
            <p className="text-xs font-bold text-zinc-800">Readiness Progress</p>
            <p className="font-geo text-3xl text-black">{pctDone}%</p>
            <p className="text-[11px] text-zinc-700">
              {doneIds.length} of {totalTasks} steps checked
            </p>
          </div>
        </div>

        {/* Rank-specific tip */}
        <div className="rounded-2xl border border-[#1F5C66]/40 bg-[#FAF9F6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 text-xs sm:text-sm text-zinc-800">
            <p className="font-bold text-[#1F5C66] flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              <span>{pickText(RANK_LABELS[selectedRank], locale)}</span>
            </p>
            <p>{rankTip[selectedRank]}</p>
          </div>
          <button
            type="button"
            onClick={() => setVeerAiOpen(true)}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-bold text-white hover:bg-[#093d82] cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#A6D60B]" />
            <span>Ask Veer AI</span>
          </button>
        </div>
      </section>

      {/* 4-Quarter Timeline */}
      <section className="space-y-5">
        {PRE_RETIREMENT_PHASES.map((phase) => {
          const isCurrent = monthsLeft >= phase.minMonth && monthsLeft <= phase.maxMonth;
          return (
            <div
              key={phase.id}
              className={`paper-card rounded-3xl p-6 space-y-4 ${
                isCurrent ? "border-2 border-[#0B4DA2]" : ""
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
                    {phase.windowLabel}
                  </span>
                  {isCurrent && (
                    <span className="rounded-full bg-[#A6D60B] px-3 py-1 text-xs font-bold text-black">
                      Your Current Window
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h2 className="font-geo text-2xl sm:text-3xl text-black">{phase.title}</h2>
                <p className="text-xs sm:text-sm text-zinc-700 mt-1">{phase.summary}</p>
              </div>

              <div className="space-y-2.5">
                {phase.tasks.map((task) => {
                  const checked = doneIds.includes(task.id);
                  return (
                    <div
                      key={task.id}
                      className={`rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                        checked
                          ? "border-[#1F5C66] bg-[#A8E0F0]/20"
                          : "border-zinc-300 bg-white"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        className="flex items-start gap-2.5 text-left cursor-pointer"
                      >
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            checked ? "text-[#1F5C66]" : "text-zinc-400"
                          }`}
                        />
                        <span
                          className={`text-xs sm:text-sm font-semibold ${
                            checked ? "line-through text-zinc-500" : "text-zinc-900"
                          }`}
                        >
                          {task.label}
                        </span>
                      </button>

                      {task.href && (
                        <Link
                          href={task.href}
                          className="shrink-0 text-xs font-bold text-[#0B4DA2] hover:underline pl-7 sm:pl-0"
                        >
                          {task.linkText}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* Privacy & Official Verification Note */}
      <section className="rounded-2xl border border-zinc-300 bg-[#FAF9F6] p-4 text-xs text-zinc-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#1F5C66] mt-0.5" />
          <span>
            <strong>Privacy-First:</strong> Your retirement countdown and checklist stay only on this device. Always verify DGR pre-release course deadlines at{" "}
            <a
              href="https://dgrindia.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="text-[#0B4DA2] font-bold underline inline-flex items-center gap-0.5"
            >
              dgrindia.gov.in <ExternalLink className="w-3 h-3" />
            </a>
            .
          </span>
        </div>
      </section>
    </div>
  );
}
