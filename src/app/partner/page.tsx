"use client";

import React, { useState } from "react";
import { BarChart3, CheckCircle2, EyeOff, ShieldCheck } from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { PARTNER_COHORT_METRICS } from "@/data/community";

const MIN_COHORT_THRESHOLD = 10;

export default function PartnerDashboardPage() {
  const { employerPledges, signDignityPledge } = useVeer();

  const [orgName, setOrgName] = useState("");
  const [sector, setSector] = useState("");
  const [rolesText, setRolesText] = useState("");
  const [minBand, setMinBand] = useState("Supervisor (NSQF L5+)");
  const [pledgeStatus, setPledgeStatus] = useState<string | null>(null);

  const visibleCohorts = PARTNER_COHORT_METRICS.filter(
    (c) => c.cohortSize >= MIN_COHORT_THRESHOLD
  );
  const suppressedCohorts = PARTNER_COHORT_METRICS.filter(
    (c) => c.cohortSize < MIN_COHORT_THRESHOLD
  );

  const totalVisibleVeterans = visibleCohorts.reduce((acc, c) => acc + c.cohortSize, 0);
  const totalCoursesCompleted = visibleCohorts.reduce((acc, c) => acc + c.coursesCompleted, 0);
  const totalMentorSessions = visibleCohorts.reduce((acc, c) => acc + c.mentorSessions, 0);
  const totalPlacements = visibleCohorts.reduce(
    (acc, c) => acc + c.voluntaryMatchedPlacements,
    0
  );

  const handleSignPledge = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signDignityPledge({
      organization: orgName,
      sector,
      pledgedRoles: rolesText
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean),
      minLeadershipBand: minBand,
    });
    if (res.ok) {
      setPledgeStatus(`Dignity Pledge verified for ${orgName}!`);
      setOrgName("");
      setSector("");
      setRolesText("");
    } else {
      setPledgeStatus(res.error || "Please fill organization and sector.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
          <ShieldCheck className="w-4 h-4 text-[#1F5C66]" />
          <span>Demo Partner View • k-Anonymity Enforced (Cohorts &lt; 10 Hidden)</span>
        </div>
        <h1 className="font-geo text-4xl text-black">Partner & Organisation Dashboard</h1>
        <p className="text-sm sm:text-base text-zinc-700">
          Displays anonymised aggregate outcomes only (courses completed, mentor sessions, pathway progress, voluntary skill-matched placements). Individual veterans are never identifiable, and any cohort smaller than 10 is automatically suppressed.
        </p>
      </div>

      {/* Aggregate KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="paper-card rounded-2xl p-4">
          <p className="text-xs font-bold uppercase text-[#1F5C66]">Reported Cohort Veterans</p>
          <p className="font-geo text-4xl text-black mt-1">{totalVisibleVeterans}</p>
          <p className="text-[11px] text-zinc-600">Across {visibleCohorts.length} eligible cohorts</p>
        </div>
        <div className="paper-card rounded-2xl p-4">
          <p className="text-xs font-bold uppercase text-[#1F5C66]">Courses Completed</p>
          <p className="font-geo text-4xl text-[#0B4DA2] mt-1">{totalCoursesCompleted}</p>
          <p className="text-[11px] text-zinc-600">Sample partner aggregate</p>
        </div>
        <div className="paper-card rounded-2xl p-4">
          <p className="text-xs font-bold uppercase text-[#1F5C66]">Mentor & Seva Sessions</p>
          <p className="font-geo text-4xl text-black mt-1">{totalMentorSessions}</p>
          <p className="text-[11px] text-zinc-600">Two-way & peer sessions</p>
        </div>
        <div className="paper-card rounded-2xl p-4">
          <p className="text-xs font-bold uppercase text-[#1F5C66]">Voluntary Skill Placements</p>
          <p className="font-geo text-4xl text-[#1F5C66] mt-1">{totalPlacements}</p>
          <p className="text-[11px] text-zinc-600">Self-reported by veterans</p>
        </div>
      </div>

      {/* Visible Cohorts >= 10 */}
      <section className="paper-card rounded-3xl p-6 space-y-4">
        <h2 className="font-geo text-2xl sm:text-3xl text-black flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-[#0B4DA2]" />
          Anonymised Cohort Metrics (n ≥ 10)
        </h2>

        <div className="space-y-3">
          {visibleCohorts.map((c) => (
            <div key={c.cohortLabel} className="rounded-2xl border border-zinc-200 bg-white p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-sm sm:text-base text-black">{c.cohortLabel}</p>
                <span className="rounded-full bg-[#A6D60B]/70 px-3 py-0.5 text-xs font-bold">
                  n = {c.cohortSize} (Privacy Safe)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-zinc-700 pt-1">
                <div>
                  Courses Completed: <strong className="text-black">{c.coursesCompleted}</strong>
                </div>
                <div>
                  Mentor Sessions: <strong className="text-black">{c.mentorSessions}</strong>
                </div>
                <div>
                  Avg Pathway Progress: <strong className="text-black">{c.avgPathwayProgressPct}%</strong>
                </div>
                <div>
                  Voluntary Placements: <strong className="text-black">{c.voluntaryMatchedPlacements}</strong>
                </div>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#EDEDED] overflow-hidden">
                <div
                  className="h-full bg-[#0B4DA2]"
                  style={{ width: `${c.avgPathwayProgressPct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Suppressed cohorts (< 10) notice */}
        <div className="rounded-2xl border-2 border-dashed border-[#1F5C66] bg-[#A8E0F0]/25 p-4 flex items-start gap-3">
          <EyeOff className="w-5 h-5 text-[#1F5C66] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-zinc-900 space-y-1">
            <p className="font-bold">
              {suppressedCohorts.length} small cohort(s) hidden by k-anonymity rule (n &lt; 10)
            </p>
            <p className="text-zinc-700">
              Cohorts with fewer than 10 veterans are never rendered to prevent re-identification of individuals.
            </p>
          </div>
        </div>
      </section>

      {/* Employer Dignity Pledge Sign-Up + List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleSignPledge} className="lg:col-span-5 paper-card rounded-3xl p-6 space-y-3">
          <h2 className="font-geo text-2xl text-black">Sign the Employer Dignity Pledge</h2>
          <p className="text-xs text-zinc-700">
            Commit to leadership-aligned titles, transparent pay bands, and zero default assignment to low-skill guard roles.
          </p>
          <input
            type="text"
            required
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            placeholder="Organisation Name"
            className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
          />
          <input
            type="text"
            required
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            placeholder="Sector (e.g., Clean Energy / Warehousing)"
            className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
          />
          <input
            type="text"
            value={rolesText}
            onChange={(e) => setRolesText(e.target.value)}
            placeholder="Pledged Roles (comma separated)"
            className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
          />
          <select
            aria-label="Minimum leadership band"
            value={minBand}
            onChange={(e) => setMinBand(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs font-medium"
          >
            <option>Supervisor (NSQF L5+)</option>
            <option>Manager / Trainer</option>
            <option>Senior Advisor / Board</option>
          </select>
          <button
            type="submit"
            className="w-full rounded-xl bg-[#0B4DA2] py-2.5 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
          >
            Sign Dignity Pledge (Demo)
          </button>
          {pledgeStatus && (
            <p className="text-xs font-bold text-[#1F5C66] flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> {pledgeStatus}
            </p>
          )}
        </form>

        <section className="lg:col-span-7 paper-card rounded-3xl p-6 space-y-3">
          <h2 className="font-geo text-2xl text-black">
            Verified Dignity Pledge Employers ({employerPledges.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {employerPledges.map((emp) => (
              <div key={emp.id} className="rounded-xl border border-zinc-200 bg-white p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-[#1F5C66]">{emp.sector}</span>
                  <span className="rounded bg-[#A6D60B]/70 px-2 py-0.5 text-[10px] font-bold">
                    Verified
                  </span>
                </div>
                <p className="font-bold text-sm text-black">{emp.organization}</p>
                <p className="text-xs text-zinc-600">{emp.minLeadershipBand}</p>
                <p className="text-[11px] text-zinc-700">
                  Roles: {emp.pledgedRoles.join(", ") || "Supervisory & Advisory"}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
