"use client";

import React, { useMemo, useState } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, ExternalLink, Filter, GraduationCap } from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { BRIDGE_COURSES } from "@/data/courses";
import { pickText } from "@/lib/i18n";
import { CourseDomain, Locale, RankGroup } from "@/types/veersetu";

const DOMAIN_OPTIONS: { id: CourseDomain | "all"; label: string }[] = [
  { id: "all", label: "All Domains" },
  { id: "logistics", label: "Logistics & Supply Chain" },
  { id: "safety_fire", label: "Safety & Fire" },
  { id: "security_mgmt", label: "Industrial Security Management" },
  { id: "drone_gis", label: "Drone & GIS" },
  { id: "ev_technical", label: "EV & Technical Trades" },
  { id: "trainer_assessor", label: "Trainer-Assessor" },
  { id: "agri_fpo", label: "Agri & FPO Management" },
  { id: "digital_literacy", label: "Digital Literacy" },
  { id: "ai_basics", label: "AI Basics for Professionals" },
  { id: "gst_compliance", label: "GST & Compliance" },
  { id: "project_mgmt", label: "Project Management" },
  { id: "cyber_hygiene", label: "Cyber Hygiene" },
  { id: "entrepreneurship", label: "Entrepreneurship" },
];

export default function CoursesPage() {
  const { profile, locale, toggleSavedCourse, toggleCompletedCourse } = useVeer();

  const [viewMode, setViewMode] = useState<"catalogue" | "plan">("catalogue");
  const [rankFilter, setRankFilter] = useState<RankGroup | "all">("all");
  const [domainFilter, setDomainFilter] = useState<CourseDomain | "all">("all");
  const [durationFilter, setDurationFilter] = useState<"all" | "short" | "medium">("all");
  const [modeFilter, setModeFilter] = useState<string>("all");
  const [langFilter, setLangFilter] = useState<Locale | "all">("all");
  const [costFilter, setCostFilter] = useState<string>("all");
  const [nsqfFilter, setNsqfFilter] = useState<string>("all");

  const savedIds = useMemo(() => profile?.savedCourseIds || [], [profile?.savedCourseIds]);
  const completedIds = useMemo(() => profile?.completedCourseIds || [], [profile?.completedCourseIds]);

  const filtered = useMemo(() => {
    return BRIDGE_COURSES.filter((c) => {
      if (viewMode === "plan" && !savedIds.includes(c.id)) return false;
      if (rankFilter !== "all" && !c.rankGroups.includes(rankFilter)) return false;
      if (domainFilter !== "all" && c.domain !== domainFilter) return false;
      if (durationFilter === "short" && c.durationWeeks > 4) return false;
      if (durationFilter === "medium" && c.durationWeeks <= 4) return false;
      if (modeFilter !== "all" && c.mode !== modeFilter) return false;
      if (langFilter !== "all" && !c.languages.includes(langFilter)) return false;
      if (costFilter !== "all" && c.costType !== costFilter) return false;
      if (nsqfFilter !== "all" && String(c.nsqfLevel) !== nsqfFilter) return false;
      return true;
    });
  }, [
    viewMode,
    savedIds,
    rankFilter,
    domainFilter,
    durationFilter,
    modeFilter,
    langFilter,
    costFilter,
    nsqfFilter,
  ]);

  const resetFilters = () => {
    setRankFilter("all");
    setDomainFilter("all");
    setDurationFilter("all");
    setModeFilter("all");
    setLangFilter("all");
    setCostFilter("all");
    setNsqfFilter("all");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-geo text-4xl text-black">Bridge Courses Catalogue (25)</h1>
          <p className="text-sm text-zinc-700">
            Filterable by rank track, domain, duration, mode, regional language, cost, and NSQF level. All items are{" "}
            <strong className="text-zinc-900">Sample data: verify before enrolling</strong> on official portals.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-zinc-400 bg-white p-1 self-start">
          <button
            type="button"
            onClick={() => setViewMode("catalogue")}
            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer ${
              viewMode === "catalogue" ? "bg-[#0B4DA2] text-white" : "text-zinc-800"
            }`}
          >
            All Courses ({BRIDGE_COURSES.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode("plan")}
            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer ${
              viewMode === "plan" ? "bg-[#1F5C66] text-white" : "text-zinc-800"
            }`}
          >
            My Learning Plan ({savedIds.length})
          </button>
        </div>
      </div>

      {/* Filters */}
      <section aria-label="Course filters" className="paper-card rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#1F5C66]">
            <Filter className="w-4 h-4" /> Filter Courses
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-bold text-[#0B4DA2] underline cursor-pointer"
          >
            Reset all filters
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5 text-xs">
          <select
            aria-label="Filter by rank group"
            value={rankFilter}
            onChange={(e) => setRankFilter(e.target.value as RankGroup | "all")}
            className="rounded-xl border border-zinc-300 bg-white px-2.5 py-2 font-medium"
          >
            <option value="all">All Ranks</option>
            <option value="nco">NCO Track</option>
            <option value="jco">JCO Track</option>
            <option value="officer">Officer Track</option>
          </select>

          <select
            aria-label="Filter by domain"
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value as CourseDomain | "all")}
            className="rounded-xl border border-zinc-300 bg-white px-2.5 py-2 font-medium"
          >
            {DOMAIN_OPTIONS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by duration"
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value as "all" | "short" | "medium")}
            className="rounded-xl border border-zinc-300 bg-white px-2.5 py-2 font-medium"
          >
            <option value="all">Any Duration</option>
            <option value="short">Short (≤ 4 wks)</option>
            <option value="medium">Extended (5–8 wks)</option>
          </select>

          <select
            aria-label="Filter by mode"
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
            className="rounded-xl border border-zinc-300 bg-white px-2.5 py-2 font-medium"
          >
            <option value="all">Any Mode</option>
            <option value="Online">Online</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Part-time Regional">Part-time Regional</option>
            <option value="In-person">In-person</option>
          </select>

          <select
            aria-label="Filter by language"
            value={langFilter}
            onChange={(e) => setLangFilter(e.target.value as Locale | "all")}
            className="rounded-xl border border-zinc-300 bg-white px-2.5 py-2 font-medium"
          >
            <option value="all">Any Language</option>
            <option value="en">English</option>
            <option value="hi">Hindi (हिन्दी)</option>
            <option value="mr">Marathi (मराठी)</option>
          </select>

          <select
            aria-label="Filter by cost"
            value={costFilter}
            onChange={(e) => setCostFilter(e.target.value)}
            className="rounded-xl border border-zinc-300 bg-white px-2.5 py-2 font-medium"
          >
            <option value="all">Any Cost</option>
            <option value="Free">Free</option>
            <option value="Subsidised">Subsidised</option>
            <option value="Paid">Paid</option>
          </select>

          <select
            aria-label="Filter by NSQF level"
            value={nsqfFilter}
            onChange={(e) => setNsqfFilter(e.target.value)}
            className="rounded-xl border border-zinc-300 bg-white px-2.5 py-2 font-medium"
          >
            <option value="all">Any NSQF</option>
            {[3, 4, 5, 6, 7, 8].map((lvl) => (
              <option key={lvl} value={String(lvl)}>
                NSQF Level {lvl}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Learning Plan Summary if in plan mode */}
      {viewMode === "plan" && (
        <div className="paper-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 bg-[#A8E0F0]/25">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#1F5C66]" />
            <span className="text-sm font-bold">
              Learning Plan: {savedIds.length} saved • {completedIds.filter((id) => savedIds.includes(id)).length} completed
            </span>
          </div>
          <span className="text-xs text-zinc-700">Cached offline on this device (PWA ready).</span>
        </div>
      )}

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="paper-card rounded-2xl p-8 text-center space-y-3">
          <p className="font-bold text-base">
            {viewMode === "plan"
              ? "No saved courses in your Learning Plan yet."
              : "No courses match the selected filter combination."}
          </p>
          <button
            type="button"
            onClick={() => {
              setViewMode("catalogue");
              resetFilters();
            }}
            className="rounded-xl bg-[#0B4DA2] px-4 py-2 text-sm font-bold text-white cursor-pointer"
          >
            Show All 25 Courses
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((crs) => {
            const isSaved = savedIds.includes(crs.id);
            const isDone = completedIds.includes(crs.id);
            return (
              <article
                key={crs.id}
                className="paper-card rounded-2xl p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="rounded-full bg-[#A8E0F0] px-2.5 py-0.5 text-[11px] font-bold text-zinc-900">
                      NSQF L{crs.nsqfLevel} • {crs.mode}
                    </span>
                    <span className="rounded-full bg-[#A6D60B]/75 px-2.5 py-0.5 text-[11px] font-bold text-black">
                      {pickText(crs.costLabel, locale)}
                    </span>
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-900 bg-amber-100 rounded px-2 py-0.5 inline-block">
                    Sample data: verify before enrolling
                  </p>

                  <h2 className="font-bold text-base text-black leading-snug">
                    {pickText(crs.title, locale)}
                  </h2>
                  <p className="text-xs font-semibold text-[#1F5C66]">{crs.provider}</p>
                  <p className="text-xs text-zinc-700 leading-relaxed">
                    {pickText(crs.description, locale)}
                  </p>

                  <div className="flex flex-wrap gap-1.5 text-[11px] text-zinc-700 pt-1">
                    <span className="rounded bg-[#EDEDED] px-2 py-0.5">
                      {pickText(crs.duration, locale)}
                    </span>
                    <span className="rounded bg-[#EDEDED] px-2 py-0.5">
                      Ranks: {crs.rankGroups.map((r) => r.toUpperCase()).join(", ")}
                    </span>
                    <span className="rounded bg-[#EDEDED] px-2 py-0.5">
                      Lang: {crs.languages.map((l) => l.toUpperCase()).join("/")}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-200 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-zinc-600">
                    <a
                      href={crs.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-[#0B4DA2] underline"
                    >
                      {crs.source} <ExternalLink className="w-3 h-3" />
                    </a>
                    <span>Verified: {crs.lastVerified}</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSavedCourse(crs.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold cursor-pointer ${
                        isSaved
                          ? "bg-[#A6D60B] text-black"
                          : "bg-[#0B4DA2] text-white hover:bg-[#093d82]"
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck className="w-4 h-4" /> Saved
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-4 h-4" /> Save to Plan
                        </>
                      )}
                    </button>

                    {isSaved && (
                      <button
                        type="button"
                        onClick={() => toggleCompletedCourse(crs.id)}
                        className={`rounded-xl border px-3 py-2 text-xs font-bold cursor-pointer ${
                          isDone
                            ? "bg-[#1F5C66] text-white border-[#1F5C66]"
                            : "bg-white text-zinc-800 border-zinc-300"
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 inline mr-1" />
                        {isDone ? "Done" : "Mark Done"}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
