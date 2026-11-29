"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Landmark,
  PiggyBank,
  ShieldCheck,
} from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { TRUSTED_PORTALS } from "@/data/community";
import { pickText } from "@/lib/i18n";

const CHECKLIST_ITEMS = [
  {
    id: "fin-1",
    title: "Verify SPARSH PPO, Pension Slip & Bank Mandate",
    detail: "Ensure PPO number, Aadhaar, and annual Jeevan Pramaan (Digital Life Certificate) are synced on sparsh.defencepension.gov.in.",
  },
  {
    id: "fin-2",
    title: "Activate ECHS Card for Self & Dependents",
    detail: "Avoid unexpected medical bills wiping out transition savings by keeping ECHS smart cards and polyclinic mapping active.",
  },
  {
    id: "fin-3",
    title: "Ring-Fence 12 Months Emergency Fund Before Any Venture",
    detail: "Never invest gratuity or emergency corpus into a new business or unverified chit/scheme. Keep emergency cash in liquid bank/FD.",
  },
  {
    id: "fin-4",
    title: "Update Nominees, Joint Accounts & PAN-Aadhaar Linking",
    detail: "Check all bank accounts, PPF/SCSS, insurance policies, and demat nominations.",
  },
  {
    id: "fin-5",
    title: "Separate Personal Pension Account from Udyam Business Account",
    detail: "If starting a business, open a dedicated current account for GST/Udyam billing so household pension stays protected.",
  },
  {
    id: "fin-6",
    title: "Review Tax Rules on Commuted & Disability Pension with a CA",
    detail: "Commuted pension & disability pension exemptions differ for defence retirees; verify current IT rules with a qualified CA.",
  },
];

export default function FinanceManagerPage() {
  const { locale, setTalkToHumanOpen } = useVeer();

  // Monthly budget state
  const [monthlyPension, setMonthlyPension] = useState(32000);
  const [secondIncome, setSecondIncome] = useState(25000);
  const [householdExpenses, setHouseholdExpenses] = useState(30000);
  const [emiDebt, setEmiDebt] = useState(8000);
  const [emergencyCorpus, setEmergencyCorpus] = useState(350000);

  // Corpus allocation planner (total lump sum e.g. gratuity/commutation)
  const [lumpSum, setLumpSum] = useState(1500000);
  const [pctSafeIncome, setPctSafeIncome] = useState(60); // SCSS / POMIS / FD
  const [pctEmergency, setPctEmergency] = useState(25);
  const pctGrowth = Math.max(0, 100 - pctSafeIncome - pctEmergency);

  const [checkedIds, setCheckedIds] = useState<string[]>(["fin-1", "fin-2"]);

  const summary = useMemo(() => {
    const totalIncome = monthlyPension + secondIncome;
    const totalOutflow = householdExpenses + emiDebt;
    const surplus = totalIncome - totalOutflow;
    const savingsRate = totalIncome > 0 ? Math.round((surplus / totalIncome) * 100) : 0;
    const runwayMonths = totalOutflow > 0 ? (emergencyCorpus / totalOutflow).toFixed(1) : "∞";
    return { totalIncome, totalOutflow, surplus, savingsRate, runwayMonths };
  }, [monthlyPension, secondIncome, householdExpenses, emiDebt, emergencyCorpus]);

  const financePortals = TRUSTED_PORTALS.filter(
    (p) => p.category === "Business & Finance" || p.category === "Defence & Welfare"
  );

  const toggleChecklist = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
          <PiggyBank className="w-4 h-4 text-[#1F5C66]" />
          <span>HomeFront Finance Manager • Local & Private</span>
        </div>
        <h1 className="font-geo text-4xl text-black">
          Transition Finance & Pension Manager
        </h1>
        <p className="text-sm sm:text-base text-zinc-700 max-w-3xl">
          Plan your monthly post-retirement cash flow, calculate your transition runway, ring-fence your retirement corpus before starting a business, and verify official pension/banking portals.
        </p>
        <div className="rounded-xl border border-amber-400 bg-amber-50 p-3 text-xs text-amber-950 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
          <span>
            <strong>Educational Planning Tool Only:</strong> HomeFront does not provide certified financial, tax, or investment advice, and never sells financial products. Consult a SEBI-registered advisor or Chartered Accountant before investing.
          </span>
        </div>
      </section>

      {/* Monthly Cash Flow & Runway Calculator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 paper-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-[#0B4DA2]" />
            <h2 className="font-geo text-2xl text-black">Monthly Budget & Transition Runway</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <label className="space-y-1">
              <span className="font-semibold text-zinc-800 block">Monthly Pension (₹)</span>
              <input
                type="number"
                min={0}
                step={1000}
                value={monthlyPension}
                onChange={(e) => setMonthlyPension(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 font-semibold"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-zinc-800 block">Second Career / Business Income (₹)</span>
              <input
                type="number"
                min={0}
                step={1000}
                value={secondIncome}
                onChange={(e) => setSecondIncome(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 font-semibold"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-zinc-800 block">Household & Family Expenses (₹)</span>
              <input
                type="number"
                min={0}
                step={1000}
                value={householdExpenses}
                onChange={(e) => setHouseholdExpenses(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 font-semibold"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-zinc-800 block">Monthly EMIs / Loans (₹)</span>
              <input
                type="number"
                min={0}
                step={500}
                value={emiDebt}
                onChange={(e) => setEmiDebt(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 font-semibold"
              />
            </label>
            <label className="space-y-1 sm:col-span-2">
              <span className="font-semibold text-zinc-800 block">Liquid Emergency Savings (₹)</span>
              <input
                type="number"
                min={0}
                step={10000}
                value={emergencyCorpus}
                onChange={(e) => setEmergencyCorpus(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 font-semibold"
              />
            </label>
          </div>
        </div>

        {/* Summary Output */}
        <div className="lg:col-span-5 paper-card rounded-2xl p-6 space-y-4 bg-[#FAF9F6]">
          <h2 className="font-geo text-2xl text-black">Your Financial Snapshot</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-zinc-300 bg-white p-3">
              <p className="text-xs text-zinc-500">Total Monthly Inflow</p>
              <p className="text-xl font-bold text-zinc-900">₹{summary.totalIncome.toLocaleString("en-IN")}</p>
            </div>
            <div className="rounded-xl border border-zinc-300 bg-white p-3">
              <p className="text-xs text-zinc-500">Total Monthly Outflow</p>
              <p className="text-xl font-bold text-zinc-900">₹{summary.totalOutflow.toLocaleString("en-IN")}</p>
            </div>
            <div className="rounded-xl border border-zinc-300 bg-white p-3">
              <p className="text-xs text-zinc-500">Monthly Surplus</p>
              <p className={`text-xl font-bold ${summary.surplus >= 0 ? "text-[#1F5C66]" : "text-red-700"}`}>
                ₹{summary.surplus.toLocaleString("en-IN")}
              </p>
              <p className="text-[11px] text-zinc-600">Savings rate: {summary.savingsRate}%</p>
            </div>
            <div className="rounded-xl border border-zinc-300 bg-[#A8E0F0]/35 p-3">
              <p className="text-xs text-zinc-700 font-semibold">Emergency Runway</p>
              <p className="text-xl font-bold text-[#0B4DA2]">{summary.runwayMonths} months</p>
              <p className="text-[11px] text-zinc-700">Target: 6–12 months</p>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-300 bg-white p-3 text-xs text-zinc-700 space-y-1">
            <p className="font-bold text-zinc-900">HomeFront Guardrail:</p>
            <p>
              {Number(summary.runwayMonths) >= 6
                ? "Your liquid emergency runway covers 6+ months of expenses — you can safely explore upskilling or validated micro-enterprise without distress borrowing."
                : "Build your emergency runway toward 6 months before taking on business risk or resigning from stable income."}
            </p>
          </div>

          <Link
            href="/business-guide"
            className="block w-full text-center rounded-xl bg-[#0B4DA2] text-white py-2.5 text-sm font-bold hover:bg-[#093d82]"
          >
            Open Udyam Cash-Flow & Break-Even Calculator →
          </Link>
        </div>
      </section>

      {/* Gratuity / Commutation Ring-Fencing Planner */}
      <section className="paper-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#1F5C66]" />
          <h2 className="font-geo text-2xl text-black">Retirement Corpus Ring-Fencing Planner</h2>
        </div>
        <p className="text-xs sm:text-sm text-zinc-700">
          Protect your lump-sum retirement benefits (gratuity, leave encashment, commutation) by separating safe income buckets from any optional venture seed.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <label className="space-y-1 text-sm">
            <span className="font-semibold text-zinc-800 block">Total Retirement Corpus (₹)</span>
            <input
              type="number"
              min={0}
              step={50000}
              value={lumpSum}
              onChange={(e) => setLumpSum(Math.max(0, Number(e.target.value)))}
              className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 font-semibold"
            />
          </label>
          <label className="space-y-1 text-sm">
            <span className="font-semibold text-zinc-800 block">
              Safe Income Bucket (SCSS / POMIS / FD): {pctSafeIncome}%
            </span>
            <input
              type="range"
              min={30}
              max={85}
              value={pctSafeIncome}
              onChange={(e) => {
                const v = Number(e.target.value);
                setPctSafeIncome(v);
                if (v + pctEmergency > 100) setPctEmergency(100 - v);
              }}
              className="w-full accent-[#0B4DA2]"
            />
          </label>
          <label className="space-y-1 text-sm">
            <span className="font-semibold text-zinc-800 block">
              Liquid Emergency Bucket: {pctEmergency}%
            </span>
            <input
              type="range"
              min={10}
              max={100 - pctSafeIncome}
              value={pctEmergency}
              onChange={(e) => setPctEmergency(Number(e.target.value))}
              className="w-full accent-[#1F5C66]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="rounded-xl border border-zinc-300 bg-white p-3">
            <p className="text-xs font-bold text-[#0B4DA2]">Safe Income ({pctSafeIncome}%)</p>
            <p className="text-lg font-bold">₹{Math.round((lumpSum * pctSafeIncome) / 100).toLocaleString("en-IN")}</p>
            <p className="text-[11px] text-zinc-600">Govt-backed / Capital preservation</p>
          </div>
          <div className="rounded-xl border border-zinc-300 bg-white p-3">
            <p className="text-xs font-bold text-[#1F5C66]">Liquid Emergency ({pctEmergency}%)</p>
            <p className="text-lg font-bold">₹{Math.round((lumpSum * pctEmergency) / 100).toLocaleString("en-IN")}</p>
            <p className="text-[11px] text-zinc-600">Instant access for family needs</p>
          </div>
          <div className="rounded-xl border border-zinc-300 bg-[#A6D60B]/20 p-3">
            <p className="text-xs font-bold text-zinc-900">Max Growth / Udyam Seed ({pctGrowth}%)</p>
            <p className="text-lg font-bold">₹{Math.round((lumpSum * pctGrowth) / 100).toLocaleString("en-IN")}</p>
            <p className="text-[11px] text-zinc-700">Never exceed this cap for a new venture</p>
          </div>
        </div>
      </section>

      {/* Veteran Financial Readiness Checklist */}
      <section className="paper-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-geo text-2xl text-black">Veteran Financial Readiness Checklist</h2>
          <span className="rounded-full bg-[#A6D60B] px-3 py-1 text-xs font-bold text-black">
            {checkedIds.length} / {CHECKLIST_ITEMS.length} Verified
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CHECKLIST_ITEMS.map((item) => {
            const done = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleChecklist(item.id)}
                className={`text-left rounded-xl border p-3.5 transition cursor-pointer flex items-start gap-3 ${
                  done
                    ? "border-[#1F5C66] bg-[#A8E0F0]/25"
                    : "border-zinc-300 bg-white hover:bg-zinc-50"
                }`}
              >
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 mt-0.5 ${done ? "text-[#1F5C66]" : "text-zinc-400"}`}
                />
                <div>
                  <p className="font-bold text-sm text-zinc-900">{item.title}</p>
                  <p className="text-xs text-zinc-600 mt-1">{item.detail}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Official Portals */}
      <section className="paper-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Landmark className="w-5 h-5 text-[#0B4DA2]" />
            <h2 className="font-geo text-2xl text-black">Official Pension, Defence & Finance Portals</h2>
          </div>
          <button
            type="button"
            onClick={() => setTalkToHumanOpen(true)}
            className="text-xs font-bold text-[#0B4DA2] underline cursor-pointer"
          >
            View All Trusted Contacts →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {financePortals.map((p) => (
            <div key={p.id} className="rounded-xl border border-zinc-300 bg-white p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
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
      </section>
    </div>
  );
}
