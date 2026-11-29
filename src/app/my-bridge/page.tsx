"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { BRIDGE_COURSES } from "@/data/courses";
import { SEED_MENTORS } from "@/data/community";
import { RANK_PATHWAYS } from "@/data/pathways";
import { pickText, RANK_LABELS } from "@/lib/i18n";
import { KnowledgeAuditScores, RankGroup } from "@/types/veersetu";

export default function MyBridgePage() {
  const {
    profile,
    locale,
    switchDemoUser,
    saveProfile,
    togglePathwayStep,
    toggleSavedCourse,
    updateKnowledgeAudit,
    setVeerAiOpen,
    hydrated,
  } = useVeer();

  const activeProfile = profile;
  const rank: RankGroup = activeProfile?.rankGroup || "nco";
  const pathway = RANK_PATHWAYS[rank];

  const [auditScores, setAuditScores] = useState<KnowledgeAuditScores>(
    activeProfile?.knowledgeAudit || {
      digitalTools: 3,
      aiBasics: 2,
      financeCompliance: 3,
      modernManagement: 4,
      governance: 4,
    }
  );
  const [auditSavedMsg, setAuditSavedMsg] = useState(false);

  if (!hydrated) {
    return <div className="paper-card rounded-2xl p-8 text-center">Loading your bridge...</div>;
  }

  if (!activeProfile) {
    return (
      <div className="paper-card rounded-3xl p-6 sm:p-10 max-w-2xl mx-auto text-center space-y-5">
        <h1 className="font-geo text-4xl text-black">Start Your Personalised Bridge</h1>
        <p className="text-sm sm:text-base text-zinc-700">
          Complete the quick 3-step onboarding, or preview a demo user immediately by rank track:
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/onboarding"
            className="rounded-xl bg-[#0B4DA2] px-6 py-3 text-sm font-bold text-white"
          >
            Go to 3-Step Onboarding
          </Link>
          {(["nco", "jco", "officer"] as RankGroup[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => switchDemoUser(r)}
              className="rounded-xl border border-zinc-900 bg-white hover:bg-[#A6D60B] px-4 py-3 text-sm font-bold cursor-pointer"
            >
              Demo {r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const completedSteps = pathway.steps.filter((s) =>
    activeProfile.completedPathwayStepIds.includes(s.id)
  ).length;
  const progressPct = Math.round((completedSteps / pathway.steps.length) * 100);

  const visibleRoles = pathway.targetRoles.filter(
    (r) => !r.isLowerLevel || activeProfile.includeLowerLevelOptIn
  );

  const recommendedCourses = BRIDGE_COURSES.filter((c) => c.rankGroups.includes(rank)).slice(0, 4);

  const suggestedMentor =
    SEED_MENTORS.find((m) => m.rankBackground === rank) ||
    SEED_MENTORS.find((m) => m.mentorType === "student_to_veteran") ||
    SEED_MENTORS[0];

  const reverseMentor = SEED_MENTORS.find((m) => m.mentorType === "student_to_veteran");

  const handleToggleLowerOptIn = () => {
    void saveProfile({
      ...activeProfile,
      includeLowerLevelOptIn: !activeProfile.includeLowerLevelOptIn,
    });
  };

  const handleSaveAudit = () => {
    updateKnowledgeAudit(auditScores);
    setAuditSavedMsg(true);
    setTimeout(() => setAuditSavedMsg(false), 3000);
  };

  const auditPillars: { key: keyof KnowledgeAuditScores; label: string; courseId: string; tip: string }[] = [
    {
      key: "digitalTools",
      label: "Modern Digital & Cloud Workspace",
      courseId: "crs-15",
      tip: "Refresh Sheets, Cloud Docs, and collaborative dashboards.",
    },
    {
      key: "aiBasics",
      label: "AI Basics & Prompt Hygiene",
      courseId: "crs-17",
      tip: "Practice safe AI summarization + human verification.",
    },
    {
      key: "financeCompliance",
      label: "Corporate Finance, GST & Compliance",
      courseId: "crs-19",
      tip: "Review P&L literacy, GST basics, and regulatory oversight.",
    },
    {
      key: "modernManagement",
      label: "Modern Agile & Product Management",
      courseId: "crs-21",
      tip: "Bridge military planning to sprints, OKRs, and Kanban.",
    },
    {
      key: "governance",
      label: "Board Governance, ESG & CSR",
      courseId: "crs-20",
      tip: "Prepare for IICA Independent Director & CSR leadership.",
    },
  ];

  const lowestAuditPillars = auditPillars
    .filter((p) => auditScores[p.key] <= 3)
    .sort((a, b) => auditScores[a.key] - auditScores[b.key]);

  return (
    <div className="space-y-8">
      {/* Top Profile & Progress Banner */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
                {pickText(RANK_LABELS[rank], locale)}
              </span>
              {activeProfile.isDemoUser && (
                <span className="rounded-full bg-[#A6D60B] px-2.5 py-0.5 text-xs font-bold text-black">
                  Demo Profile
                </span>
              )}
            </div>
            <h1 className="font-geo text-3xl sm:text-4xl text-black">
              Welcome, {activeProfile.displayName}
            </h1>
            <p className="text-sm text-zinc-700">
              Exit age: <strong>{activeProfile.ageAtExit}</strong> • Service:{" "}
              <strong>{activeProfile.yearsOfService} yrs</strong> • Function:{" "}
              <strong className="capitalize">{activeProfile.serviceFunction}</strong> • Seva Hours:{" "}
              <strong>{activeProfile.sevaHoursLogged} hrs</strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["nco", "jco", "officer"] as RankGroup[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => switchDemoUser(r)}
                className={`rounded-xl px-3 py-2 text-xs font-bold border cursor-pointer ${
                  rank === r
                    ? "bg-[#0B4DA2] text-white border-[#0B4DA2]"
                    : "bg-white text-zinc-800 border-zinc-300 hover:bg-zinc-100"
                }`}
              >
                Switch {r.toUpperCase()} Demo
              </button>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 space-y-2">
          <div className="flex items-center justify-between text-sm font-bold">
            <span>Roadmap Progress ({completedSteps} of {pathway.steps.length} milestones)</span>
            <span className="text-[#1F5C66]">{progressPct}%</span>
          </div>
          <div className="w-full h-3.5 rounded-full bg-[#EDEDED] overflow-hidden">
            <div
              className="h-full bg-[#A6D60B] transition-all duration-300"
              style={{ width: `${Math.max(progressPct, 6)}%` }}
            />
          </div>
        </div>
      </section>

      {/* Officer Track: Knowledge-Gap Audit & Refresher Plan */}
      {rank === "officer" && (
        <section
          aria-labelledby="knowledge-audit-heading"
          className="paper-card rounded-3xl p-6 sm:p-8 space-y-5 border-2 border-[#1F5C66]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="rounded-full bg-[#A6D60B] px-3 py-0.5 text-xs font-bold text-black">
                Officer Track Exclusive
              </span>
              <h2 id="knowledge-audit-heading" className="font-geo text-3xl text-black mt-1">
                5-Pillar Knowledge-Gap Audit & Refresher Plan
              </h2>
              <p className="text-sm text-zinc-700">
                Rate your current comfort (1 = Need Refresher, 5 = Current). HomeFront builds your refresher & reverse-mentoring plan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setVeerAiOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F5C66] px-4 py-2.5 text-xs font-bold text-white cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#A6D60B]" />
              Ask Knowledge-Refresh Coach
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3 bg-white rounded-2xl border border-zinc-200 p-4">
              {auditPillars.map((p) => (
                <div key={p.key} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-zinc-900">
                    <label htmlFor={`audit-${p.key}`}>{p.label}</label>
                    <span className="text-[#0B4DA2]">{auditScores[p.key]} / 5</span>
                  </div>
                  <input
                    id={`audit-${p.key}`}
                    type="range"
                    min={1}
                    max={5}
                    value={auditScores[p.key]}
                    onChange={(e) =>
                      setAuditScores((prev) => ({ ...prev, [p.key]: Number(e.target.value) }))
                    }
                    className="w-full accent-[#0B4DA2]"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={handleSaveAudit}
                className="w-full rounded-xl bg-[#0B4DA2] py-2.5 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
              >
                Update Refresher Plan
              </button>
              {auditSavedMsg && (
                <p className="text-xs font-bold text-[#1F5C66]">✓ Audit scores saved to My Bridge.</p>
              )}
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-[#A8E0F0]/25 p-4 space-y-3">
              <h3 className="font-bold text-sm text-[#1F5C66]">
                Generated Refresher Plan ({lowestAuditPillars.length} priority areas)
              </h3>
              {lowestAuditPillars.length === 0 ? (
                <p className="text-sm text-zinc-800">
                  Strong readiness across all 5 pillars! Focus on Board/CSR networking and Seva mentoring.
                </p>
              ) : (
                <ul className="space-y-2 text-xs sm:text-sm">
                  {lowestAuditPillars.map((item) => (
                    <li key={item.key} className="rounded-xl bg-white p-3 border border-zinc-200">
                      <p className="font-bold text-zinc-900">
                        Priority: {item.label} (Score {auditScores[item.key]}/5)
                      </p>
                      <p className="text-zinc-700 mt-0.5">{item.tip}</p>
                      <button
                        type="button"
                        onClick={() => toggleSavedCourse(item.courseId)}
                        className="mt-1.5 text-xs font-bold text-[#0B4DA2] underline cursor-pointer"
                      >
                        {activeProfile.savedCourseIds.includes(item.courseId)
                          ? "✓ Saved in Learning Plan"
                          : "+ Save matching refresher course"}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {reverseMentor && (
                <div className="rounded-xl bg-white p-3 border border-[#1F5C66]">
                  <p className="text-xs font-bold text-[#1F5C66]">Reverse Mentoring Match</p>
                  <p className="text-xs text-zinc-800 mt-0.5">{reverseMentor.alias}</p>
                  <Link href="/mentors" className="text-xs font-bold text-[#0B4DA2] underline">
                    Book 1:1 Reverse Tech Session →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Matched Roles with Dignity Guard */}
      <section aria-labelledby="matched-roles-heading" className="paper-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F5C66]">
              <ShieldCheck className="w-4 h-4" />
              <span>Dignity Guard Active — Ranked by Skill Fit & Leadership Level</span>
            </div>
            <h2 id="matched-roles-heading" className="font-geo text-3xl text-black">
              Matched Civilian Roles
            </h2>
          </div>

          <label className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={activeProfile.includeLowerLevelOptIn}
              onChange={handleToggleLowerOptIn}
              className="accent-[#0B4DA2] w-4 h-4"
            />
            <span>Opt-in to view lower-level entry roles</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleRoles.map((role) => (
            <div
              key={role.id}
              className={`rounded-2xl border p-4 space-y-2 ${
                role.isLowerLevel
                  ? "border-amber-500 bg-amber-50"
                  : "border-zinc-300 bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#A8E0F0] px-2.5 py-0.5 text-[11px] font-bold text-zinc-900">
                  {role.leadershipLevel}
                </span>
                <span className="rounded-full bg-[#A6D60B]/70 px-2.5 py-0.5 text-[11px] font-bold text-black">
                  {role.skillFitScore}% Skill Fit
                </span>
              </div>
              {role.isLowerLevel && (
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Lower-level role (below your leadership band — shown via opt-in)</span>
                </div>
              )}
              <h3 className="font-bold text-base text-black">{pickText(role.title, locale)}</h3>
              <p className="text-xs font-semibold text-[#1F5C66]">{role.roleFamily}</p>
              <p className="text-xs sm:text-sm text-zinc-700">{pickText(role.dignityNote, locale)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Steps & Recommended Courses */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Next Steps */}
        <section className="lg:col-span-7 paper-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-geo text-2xl sm:text-3xl text-black">Your Next Milestones</h2>
            <Link href={`/pathways?rank=${rank}`} className="text-xs font-bold text-[#0B4DA2] underline">
              Full Timeline →
            </Link>
          </div>
          <div className="space-y-3">
            {pathway.steps.map((st) => {
              const done = activeProfile.completedPathwayStepIds.includes(st.id);
              return (
                <div
                  key={st.id}
                  className={`rounded-2xl border p-4 flex items-start gap-3 transition ${
                    done ? "border-[#A6D60B] bg-[#A6D60B]/15" : "border-zinc-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => togglePathwayStep(st.id)}
                    aria-label={done ? `Mark ${st.title.en} incomplete` : `Mark ${st.title.en} complete`}
                    className="mt-0.5 text-[#0B4DA2] cursor-pointer"
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#1F5C66]" />
                    ) : (
                      <Circle className="w-5 h-5 text-zinc-400" />
                    )}
                  </button>
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase text-[#1F5C66]">
                        {pickText(st.timelineWindow, locale)} • {st.category}
                      </span>
                    </div>
                    <p className="font-bold text-sm text-zinc-900">{pickText(st.title, locale)}</p>
                    <p className="text-xs text-zinc-700">{pickText(st.description, locale)}</p>
                    <p className="text-[11px] text-zinc-500">
                      Source: {st.source} (Verified: {st.lastVerified})
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recommended Courses + Mentor */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="paper-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-geo text-2xl text-black flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#0B4DA2]" />
                Recommended Courses
              </h2>
              <Link href="/courses" className="text-xs font-bold text-[#0B4DA2] underline">
                All 25 →
              </Link>
            </div>
            <div className="space-y-2.5">
              {recommendedCourses.map((crs) => {
                const saved = activeProfile.savedCourseIds.includes(crs.id);
                return (
                  <div key={crs.id} className="rounded-xl border border-zinc-200 bg-white p-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                      <span className="bg-[#A8E0F0]/60 px-2 py-0.5 rounded">
                        NSQF L{crs.nsqfLevel} • {crs.mode}
                      </span>
                      <span className="text-zinc-500">Sample: verify before enrolling</span>
                    </div>
                    <p className="font-bold text-xs sm:text-sm text-zinc-900">
                      {pickText(crs.title, locale)}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <a
                        href={crs.officialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-[#0B4DA2] underline"
                      >
                        {crs.source} <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleSavedCourse(crs.id)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                          saved
                            ? "bg-[#A6D60B] text-black"
                            : "bg-[#0B4DA2] text-white"
                        }`}
                      >
                        {saved ? "✓ Saved" : "Save"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mentor suggestion */}
          <div className="paper-card rounded-3xl p-6 space-y-3">
            <h2 className="font-geo text-2xl text-black flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#1F5C66]" />
              Suggested Mentor Match
            </h2>
            <p className="text-[11px] text-zinc-600">
              Matched by role family & transition stage (never by unit or location).
            </p>
            <div className="rounded-xl border border-zinc-200 bg-white p-3.5 space-y-1.5">
              <p className="font-bold text-sm text-zinc-900">{suggestedMentor.alias}</p>
              <p className="text-xs font-semibold text-[#1F5C66]">
                Role Family: {suggestedMentor.targetRoleFamily}
              </p>
              <p className="text-xs text-zinc-700">{pickText(suggestedMentor.topics[0], locale)}</p>
              <Link
                href="/mentors"
                className="inline-block mt-2 rounded-xl bg-[#1F5C66] px-4 py-2 text-xs font-bold text-white"
              >
                Request Session in Seva Circle →
              </Link>
            </div>
          </div>

          {/* Saved AI translations / bio if present */}
          {activeProfile.translatedSkills && activeProfile.translatedSkills.length > 0 && (
            <div className="paper-card rounded-3xl p-5 space-y-2">
              <h3 className="font-geo text-xl text-black flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#0B4DA2]" />
                Saved Civilian Skill Map
              </h3>
              {activeProfile.translatedSkills.map((sk, idx) => (
                <div key={idx} className="text-xs bg-white border border-zinc-200 rounded-lg p-2">
                  <p className="font-bold">{sk.competency}</p>
                  <p className="text-zinc-600">
                    {sk.roleFamily} • Confidence: {sk.confidence}%
                  </p>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
