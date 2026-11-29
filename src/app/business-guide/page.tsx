"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Briefcase,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { BUSINESS_IDEAS, BUSINESS_STRUCTURES, FUNDING_SCHEMES } from "@/data/business";
import { SEED_MENTORS } from "@/data/community";
import { pickText } from "@/lib/i18n";

export default function BusinessGuidePage() {
  const { locale, requestMentor } = useVeer();

  const [selectedIdeaId, setSelectedIdeaId] = useState(BUSINESS_IDEAS[0].id);
  const selectedIdea =
    BUSINESS_IDEAS.find((b) => b.id === selectedIdeaId) || BUSINESS_IDEAS[0];

  const [validationChecked, setValidationChecked] = useState<Record<string, boolean>>({});
  const [selectedStructure, setSelectedStructure] = useState(BUSINESS_STRUCTURES[0].id);
  const [planChecked, setPlanChecked] = useState<Record<string, boolean>>({});

  // Cash-flow & Break-even calculator state
  const [unitPrice, setUnitPrice] = useState(selectedIdea.defaultUnitPrice);
  const [variableCost, setVariableCost] = useState(selectedIdea.defaultVariableCost);
  const [monthlyFixed, setMonthlyFixed] = useState(selectedIdea.defaultMonthlyFixed);
  const [startupCapex, setStartupCapex] = useState(selectedIdea.defaultStartupCapex);
  const [expectedUnitsPerMonth, setExpectedUnitsPerMonth] = useState(14);
  const [mentorReqStatus, setMentorReqStatus] = useState<string | null>(null);

  const handleSelectIdea = (id: string) => {
    setSelectedIdeaId(id);
    const next = BUSINESS_IDEAS.find((b) => b.id === id);
    if (next) {
      setUnitPrice(next.defaultUnitPrice);
      setVariableCost(next.defaultVariableCost);
      setMonthlyFixed(next.defaultMonthlyFixed);
      setStartupCapex(next.defaultStartupCapex);
    }
  };

  const contributionMargin = Math.max(1, unitPrice - variableCost);
  const breakEvenUnitsPerMonth = Math.ceil(monthlyFixed / contributionMargin);
  const projectedMonthlyProfit = expectedUnitsPerMonth * contributionMargin - monthlyFixed;
  const paybackMonths =
    projectedMonthlyProfit > 0 ? Math.ceil(startupCapex / projectedMonthlyProfit) : null;

  const handleRequestBizMentor = async () => {
    const res = await requestMentor(
      "mtr-3",
      "Veteran-Entrepreneur Mentor Desk",
      `Udyam validation & 90-day plan for: ${selectedIdea.title.en}`
    );
    setMentorReqStatus(
      res.ok
        ? "Mentor request logged in Seva Circle! Open Mentors & Seva to view status."
        : res.error || "Could not submit request"
    );
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <span className="rounded-full bg-[#A6D60B] px-3 py-1 text-xs font-bold text-black">
          Udyam Guide • Guided Veteran Entrepreneurship
        </span>
        <h1 className="font-geo text-4xl text-black">Udyam Business Guide</h1>
        <p className="text-sm sm:text-base text-zinc-700">
          Pick from 10 veteran-friendly ideas, validate demand, choose a legal structure, explore Udyam/GST & funding schemes, calculate break-even numbers, and follow a 90-day launch checklist.
        </p>
      </div>

      {/* Explicit Income Disclaimer */}
      <div
        role="note"
        className="rounded-2xl border-2 border-amber-500 bg-amber-50 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950"
      >
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong>No Guarantee of Income:</strong> All financial calculations, capital estimates, and funding schemes are illustrative educational aids only. Verify scheme rules on official portals and consult a Chartered Accountant (CA) before investing capital.
        </div>
      </div>

      {/* Step 1: Pick from 10 Veteran-Friendly Ideas */}
      <section className="paper-card rounded-3xl p-6 space-y-4">
        <h2 className="font-geo text-2xl sm:text-3xl text-black flex items-center gap-2">
          <Briefcase className="w-6 h-6 text-[#0B4DA2]" />
          1. Pick a Veteran-Friendly Business Idea (10 Blueprints)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {BUSINESS_IDEAS.map((idea) => {
            const active = idea.id === selectedIdea.id;
            return (
              <button
                key={idea.id}
                type="button"
                onClick={() => handleSelectIdea(idea.id)}
                className={`rounded-2xl border p-3 text-left transition cursor-pointer ${
                  active
                    ? "border-2 border-[#0B4DA2] bg-[#A8E0F0]/40"
                    : "border-zinc-300 bg-white hover:bg-zinc-50"
                }`}
              >
                <p className="text-[10px] font-bold uppercase text-[#1F5C66]">
                  {idea.bestForRanks.map((r) => r.toUpperCase()).join("/")} • {idea.typicalCapitalRange}
                </p>
                <p className="font-bold text-xs sm:text-sm text-zinc-900 mt-1">
                  {pickText(idea.title, locale)}
                </p>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-zinc-300 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-geo text-2xl text-black">{pickText(selectedIdea.title, locale)}</h3>
            <span className="rounded-full bg-[#A6D60B]/70 px-3 py-1 text-xs font-bold">
              Est. Capital: {selectedIdea.typicalCapitalRange}
            </span>
          </div>
          <p className="text-sm text-zinc-800">{pickText(selectedIdea.summary, locale)}</p>

          {/* Step 2: Validation Checklist */}
          <div className="pt-2 border-t border-zinc-200 space-y-2">
            <h4 className="font-bold text-sm text-[#1F5C66]">
              2. Idea Validation Checklist (Check before spending ₹1)
            </h4>
            {selectedIdea.validationQuestions.map((q, idx) => {
              const key = `${selectedIdea.id}-q-${idx}`;
              return (
                <label
                  key={key}
                  className="flex items-start gap-2.5 rounded-xl bg-[#EDEDED]/60 p-3 text-xs sm:text-sm cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(validationChecked[key])}
                    onChange={(e) =>
                      setValidationChecked((prev) => ({ ...prev, [key]: e.target.checked }))
                    }
                    className="mt-0.5 accent-[#0B4DA2] w-4 h-4"
                  />
                  <span>{pickText(q, locale)}</span>
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {/* Step 3 & 4: Business Structure + Udyam/GST Registration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="paper-card rounded-3xl p-6 space-y-4">
          <h2 className="font-geo text-2xl text-black">3. Choose Business Structure</h2>
          <div className="space-y-2.5">
            {BUSINESS_STRUCTURES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setSelectedStructure(st.id)}
                className={`w-full rounded-xl border p-3.5 text-left cursor-pointer ${
                  selectedStructure === st.id
                    ? "border-2 border-[#0B4DA2] bg-[#A8E0F0]/30"
                    : "border-zinc-300 bg-white"
                }`}
              >
                <p className="font-bold text-sm text-zinc-900">{st.name}</p>
                <p className="text-xs text-zinc-700 mt-0.5">{st.bestFor}</p>
                <p className="text-[11px] font-semibold text-[#1F5C66] mt-1">{st.udyamNote}</p>
              </button>
            ))}
          </div>
        </section>

        <section className="paper-card rounded-3xl p-6 space-y-4">
          <h2 className="font-geo text-2xl text-black">4. Udyam & GST Registration Steps</h2>
          <ol className="space-y-3 text-xs sm:text-sm">
            <li className="rounded-xl border border-zinc-200 bg-white p-3">
              <strong>Step A — Free Udyam Registration:</strong> Visit{" "}
              <a
                href="https://udyamregistration.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="text-[#0B4DA2] underline font-semibold"
              >
                udyamregistration.gov.in
              </a>{" "}
              (zero govt fee; beware of paid fake portals). Keep Aadhaar, PAN & bank IFSC ready.
            </li>
            <li className="rounded-xl border border-zinc-200 bg-white p-3">
              <strong>Step B — Current Bank Account & UPI Invoicing:</strong> Open a dedicated business account with your Udyam certificate.
            </li>
            <li className="rounded-xl border border-zinc-200 bg-white p-3">
              <strong>Step C — GST Basics:</strong> Mandatory only above statutory turnover threshold (or for inter-state / e-commerce / B2B corporate billing). Confirm current threshold with a CA on{" "}
              <a
                href="https://www.gst.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="text-[#0B4DA2] underline font-semibold"
              >
                gst.gov.in
              </a>
              .
            </li>
            <li className="rounded-xl border border-zinc-200 bg-white p-3">
              <strong>Step D — GeM Seller Onboarding:</strong> Micro/Small MSEs get procurement priority on Government e-Marketplace (gem.gov.in).
            </li>
          </ol>
        </section>
      </div>

      {/* Step 5: Cash-Flow & Break-Even Calculator */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-geo text-3xl text-black flex items-center gap-2">
            <Calculator className="w-6 h-6 text-[#0B4DA2]" />
            5. Simple Cash-Flow & Break-Even Calculator
          </h2>
          <span className="text-xs font-semibold text-zinc-600">
            Illustrative planning numbers only — no guaranteed profit
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white rounded-2xl border border-zinc-200 p-4">
            <div>
              <label className="block text-xs font-bold text-zinc-800 mb-1">
                Price per Unit / Contract (₹)
              </label>
              <input
                type="number"
                min={100}
                value={unitPrice}
                onChange={(e) => setUnitPrice(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-800 mb-1">
                Direct Variable Cost / Unit (₹)
              </label>
              <input
                type="number"
                min={0}
                value={variableCost}
                onChange={(e) => setVariableCost(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-800 mb-1">
                Monthly Fixed Expenses (Rent, Staff, EMI) (₹)
              </label>
              <input
                type="number"
                min={0}
                value={monthlyFixed}
                onChange={(e) => setMonthlyFixed(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-800 mb-1">
                Initial Startup Capex (₹)
              </label>
              <input
                type="number"
                min={0}
                value={startupCapex}
                onChange={(e) => setStartupCapex(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm font-bold"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-zinc-800 mb-1">
                Expected Monthly Sales Volume (Units / Contracts): {expectedUnitsPerMonth}
              </label>
              <input
                type="range"
                min={1}
                max={60}
                value={expectedUnitsPerMonth}
                onChange={(e) => setExpectedUnitsPerMonth(Number(e.target.value))}
                className="w-full accent-[#0B4DA2]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#1F5C66] bg-[#A8E0F0]/25 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div>
                <p className="text-xs font-bold uppercase text-[#1F5C66]">Margin per Unit/Contract</p>
                <p className="font-geo text-3xl text-black">₹{contributionMargin.toLocaleString("en-IN")}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-[#1F5C66]">Monthly Break-Even Volume</p>
                <p className="font-geo text-3xl text-[#0B4DA2]">
                  {breakEvenUnitsPerMonth} units / mo
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-[#1F5C66]">
                  Estimated Monthly Net (at {expectedUnitsPerMonth} units)
                </p>
                <p
                  className={`font-geo text-3xl ${
                    projectedMonthlyProfit >= 0 ? "text-[#1F5C66]" : "text-red-700"
                  }`}
                >
                  {projectedMonthlyProfit >= 0 ? "+" : ""}₹
                  {projectedMonthlyProfit.toLocaleString("en-IN")}
                </p>
              </div>
              <p className="text-xs text-zinc-800">
                Est. Startup Capex Payback:{" "}
                <strong>
                  {paybackMonths ? `${paybackMonths} months (illustrative)` : "Increase volume or lower fixed cost"}
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Step 6: Funding Schemes */}
      <section className="paper-card rounded-3xl p-6 space-y-4">
        <h2 className="font-geo text-2xl sm:text-3xl text-black flex items-center gap-2">
          <Landmark className="w-6 h-6 text-[#0B4DA2]" />
          6. Funding Options & ESM Bank Schemes (Verify Officially)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FUNDING_SCHEMES.map((sch) => (
            <div key={sch.id} className="rounded-2xl border border-zinc-300 bg-white p-4 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <span className="rounded bg-[#A6D60B]/70 px-2 py-0.5 text-[10px] font-bold text-black">
                  Sample data: verify on portal
                </span>
                <h3 className="font-bold text-sm text-black">{pickText(sch.name, locale)}</h3>
                <p className="text-xs font-semibold text-[#1F5C66]">{sch.agency}</p>
                <p className="text-xs font-bold text-[#0B4DA2]">{sch.maxSupport}</p>
                <p className="text-xs text-zinc-700">{pickText(sch.eligibilitySummary, locale)}</p>
              </div>
              <div className="pt-2 border-t border-zinc-200 flex items-center justify-between text-[11px]">
                <a
                  href={sch.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#0B4DA2] underline"
                >
                  {sch.source} <ExternalLink className="w-3 h-3" />
                </a>
                <span className="text-zinc-500">Verified: {sch.lastVerified}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Step 7: First 90 Days Plan + Request Veteran Mentor */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="font-geo text-2xl sm:text-3xl text-black">
          7. First-90-Days Launch Plan ({pickText(selectedIdea.title, locale)})
        </h2>
        <div className="space-y-2.5">
          {selectedIdea.first90Days.map((stepText, idx) => {
            const key = `${selectedIdea.id}-p-${idx}`;
            return (
              <label
                key={key}
                className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-sm cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={Boolean(planChecked[key])}
                  onChange={(e) =>
                    setPlanChecked((prev) => ({ ...prev, [key]: e.target.checked }))
                  }
                  className="mt-1 accent-[#0B4DA2] w-4 h-4"
                />
                <span className="font-medium text-zinc-900">{pickText(stepText, locale)}</span>
              </label>
            );
          })}
        </div>

        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200">
          <div className="flex items-center gap-2 text-xs text-zinc-700">
            <ShieldCheck className="w-4 h-4 text-[#1F5C66]" />
            <span>Need a sounding board before registering? Request a veteran entrepreneur mentor.</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleRequestBizMentor}
              className="rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
            >
              Request Veteran-Entrepreneur Mentor
            </button>
            <Link
              href="/mentors"
              className="rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold"
            >
              Open Mentors Circle
            </Link>
          </div>
        </div>
        {mentorReqStatus && (
          <div className="flex items-center gap-2 rounded-xl bg-[#A6D60B]/35 p-3 text-xs font-bold text-zinc-900">
            <CheckCircle2 className="w-4 h-4 text-[#1F5C66]" />
            <span>{mentorReqStatus}</span>
          </div>
        )}

        {/* Featured Business Mentors */}
        <div className="pt-4 border-t border-zinc-200 space-y-3">
          <h3 className="font-bold text-base text-black">
            Dedicated Veteran Business Mentors (Udyam Founders)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SEED_MENTORS.filter((m) => m.mentorType === "business_mentor").map((bm) => (
              <div key={bm.id} className="rounded-xl border border-zinc-300 bg-white p-3.5 space-y-1.5">
                <p className="font-bold text-sm text-zinc-900">{bm.alias}</p>
                {bm.businessFocus && (
                  <p className="text-xs font-semibold text-[#1F5C66]">
                    Focus: {bm.businessFocus} ({bm.yearsInBusiness} yrs)
                  </p>
                )}
                <p className="text-xs text-zinc-700">{pickText(bm.topics[0], locale)}</p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-zinc-500">
                    Languages: {bm.languages.map((l) => l.toUpperCase()).join(", ")}
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await requestMentor(
                        bm.id,
                        bm.alias,
                        `Udyam Guidance: ${pickText(selectedIdea.title, locale)}`
                      );
                      setMentorReqStatus(
                        res.ok
                          ? `Requested business mentor ${bm.alias}! Check Mentors & Seva for status.`
                          : res.error || "Could not send request"
                      );
                    }}
                    className="rounded-lg bg-[#0B4DA2] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#093d82] cursor-pointer"
                  >
                    Request Mentor
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
