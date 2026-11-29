"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Circle, ExternalLink, Flag } from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { RANK_PATHWAYS } from "@/data/pathways";
import { pickText, RANK_LABELS } from "@/lib/i18n";
import { RankGroup } from "@/types/veersetu";

function PathwaysContent() {
  const searchParams = useSearchParams();
  const { profile, locale, togglePathwayStep, reportOutdated, outdatedReports } = useVeer();

  const initialRank = (searchParams.get("rank") as RankGroup) || profile?.rankGroup || "nco";
  const [selectedRank, setSelectedRank] = useState<RankGroup>(
    ["nco", "jco", "officer"].includes(initialRank) ? initialRank : "nco"
  );
  const [reportingStepId, setReportingStepId] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState("");
  const [reportFeedback, setReportFeedback] = useState<string | null>(null);

  useEffect(() => {
    const paramRank = searchParams.get("rank") as RankGroup | null;
    if (paramRank && ["nco", "jco", "officer"].includes(paramRank)) {
      setSelectedRank(paramRank);
    }
  }, [searchParams]);

  const pathway = RANK_PATHWAYS[selectedRank];

  const handleReportSubmit = async (stepId: string) => {
    const res = await reportOutdated("pathway", stepId, reportReason || "Link or date appears outdated");
    if (!res.ok) {
      setReportFeedback(res.error || "Could not submit report");
      return;
    }
    setReportingStepId(null);
    setReportReason("");
    setReportFeedback(`Report logged for ${stepId}. Thank you for keeping HomeFront accurate.`);
    setTimeout(() => setReportFeedback(null), 4000);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-geo text-4xl text-black">Pathways Guide (Rank Timelines)</h1>
        <p className="text-sm sm:text-base text-zinc-700">
          Step-by-step roadmaps covering Reskilling, Certification, Employment, Entrepreneurship, and Community Service. Every milestone cites its source and last-verified date.
        </p>
      </div>

      {/* Rank Tabs */}
      <div className="flex flex-wrap gap-2">
        {(["nco", "jco", "officer"] as RankGroup[]).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setSelectedRank(r)}
            className={`rounded-xl px-4 py-2.5 text-sm font-bold border transition cursor-pointer ${
              selectedRank === r
                ? "bg-[#0B4DA2] text-white border-[#0B4DA2]"
                : "bg-white text-zinc-900 border-zinc-300 hover:bg-[#A8E0F0]/40"
            }`}
          >
            {pickText(RANK_LABELS[r], locale)}
          </button>
        ))}
      </div>

      <div className="paper-card rounded-3xl p-6 space-y-2">
        <h2 className="font-geo text-2xl sm:text-3xl text-black">
          {pickText(pathway.tagline, locale)}
        </h2>
        <p className="text-sm text-zinc-800">{pickText(pathway.summary, locale)}</p>
      </div>

      {reportFeedback && (
        <div role="status" className="rounded-xl border border-[#1F5C66] bg-[#A6D60B]/30 p-3 text-sm font-semibold">
          {reportFeedback}
        </div>
      )}

      {/* Timeline View */}
      <ol className="relative border-l-4 border-[#1F5C66] ml-3 sm:ml-5 space-y-6 pl-6">
        {pathway.steps.map((step, index) => {
          const isDone = profile?.completedPathwayStepIds.includes(step.id);
          const reportsCount = outdatedReports.filter((r) => r.itemId === step.id).length;

          return (
            <li key={step.id} className="relative paper-card rounded-2xl p-5 space-y-3">
              <span
                aria-hidden="true"
                className={`absolute -left-[38px] top-6 w-6 h-6 rounded-full border-2 border-zinc-900 flex items-center justify-center text-xs font-bold ${
                  isDone ? "bg-[#A6D60B] text-black" : "bg-white text-zinc-900"
                }`}
              >
                {index + 1}
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#A8E0F0] px-3 py-0.5 text-xs font-bold text-zinc-900">
                    {pickText(step.timelineWindow, locale)}
                  </span>
                  <span className="rounded-full bg-[#EDEDED] px-2.5 py-0.5 text-xs font-semibold uppercase text-zinc-700">
                    {step.category}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => togglePathwayStep(step.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1 text-xs font-bold cursor-pointer hover:bg-[#A6D60B]/30"
                >
                  {isDone ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#1F5C66]" /> Completed
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4 text-zinc-400" /> Mark Complete
                    </>
                  )}
                </button>
              </div>

              <h3 className="font-geo text-2xl text-black">{pickText(step.title, locale)}</h3>
              <p className="text-sm text-zinc-800 leading-relaxed">
                {pickText(step.description, locale)}
              </p>

              <ul className="space-y-1 text-xs sm:text-sm text-zinc-800 bg-white rounded-xl border border-zinc-200 p-3">
                {step.actionChecklist.map((chk, i) => (
                  <li key={i}>• {pickText(chk, locale)}</li>
                ))}
              </ul>

              {/* Source + Last Verified + Report Outdated */}
              <div className="pt-2 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2 text-zinc-700">
                  <span>
                    <strong>Source:</strong>{" "}
                    <a
                      href={step.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#0B4DA2] font-semibold underline inline-flex items-center gap-1"
                    >
                      {step.source} <ExternalLink className="w-3 h-3" />
                    </a>
                  </span>
                  <span className="text-zinc-500">• Last verified: {step.lastVerified}</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setReportingStepId(reportingStepId === step.id ? null : step.id)
                  }
                  className="inline-flex items-center gap-1 text-zinc-700 hover:text-red-700 font-semibold cursor-pointer"
                >
                  <Flag className="w-3.5 h-3.5" />
                  Report outdated {reportsCount > 0 ? `(${reportsCount})` : ""}
                </button>
              </div>

              {reportingStepId === step.id && (
                <div className="rounded-xl border border-zinc-300 bg-white p-3 space-y-2">
                  <label className="block text-xs font-bold text-zinc-900">
                    What changed or looks outdated? (Do not include sensitive/unit info)
                  </label>
                  <input
                    type="text"
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    placeholder="e.g., Official portal URL moved or eligibility age updated"
                    className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-xs"
                  />
                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setReportingStepId(null)}
                      className="rounded-lg border border-zinc-300 px-3 py-1 text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReportSubmit(step.id)}
                      className="rounded-lg bg-[#0B4DA2] px-3 py-1 text-xs font-bold text-white cursor-pointer"
                    >
                      Submit Report
                    </button>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function PathwaysPage() {
  return (
    <Suspense fallback={<div className="paper-card rounded-2xl p-8">Loading pathways...</div>}>
      <PathwaysContent />
    </Suspense>
  );
}
