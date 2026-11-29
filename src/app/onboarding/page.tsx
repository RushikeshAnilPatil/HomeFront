"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { SUPPORTED_LOCALES } from "@/lib/i18n";
import { checkSensitiveContent } from "@/lib/privacyGuard";
import { Locale, RankGroup, ServiceFunction, VeteranProfile, VisibilityMode } from "@/types/veersetu";

const FUNCTIONS: { id: ServiceFunction; label: string }[] = [
  { id: "logistics", label: "Logistics & Supply" },
  { id: "communications", label: "Communications & Signals" },
  { id: "technical", label: "Technical & Engineering" },
  { id: "medical", label: "Medical & Healthcare" },
  { id: "admin", label: "Administration & HR" },
  { id: "training", label: "Training & Instruction" },
  { id: "command", label: "Command & Operations" },
];

const CERT_CHIPS = [
  "Storekeeping & Inventory Control",
  "Heavy Vehicle & Fleet Safety",
  "First Aid / Trauma Responder",
  "Drill & Leadership Instructor",
  "Electrical / Mechanical Trade",
  "IT / Radio Maintenance",
  "Disaster Response",
  "Enterprise Audit & Procurement",
];

const INTEREST_CHIPS = [
  "Warehouse & Logistics Ops",
  "Safety & Fire Officer",
  "Security Ops Management",
  "Drone & GIS Mapping",
  "EV & Solar Technical Trades",
  "Vocational Trainer / Assessor",
  "NCC & School Instruction",
  "Agri & FPO Management",
  "CSR & Board Advisory",
  "Starting a Small Business (Udyam)",
];

export default function OnboardingPage() {
  const router = useRouter();
  const { locale, setLocale, saveProfile, profile } = useVeer();

  const [step, setStep] = useState(1);
  const [rankGroup, setRankGroup] = useState<RankGroup>(profile?.rankGroup || "nco");
  const [ageAtExit, setAgeAtExit] = useState<number>(profile?.ageAtExit || 38);
  const [yearsOfService, setYearsOfService] = useState<number>(profile?.yearsOfService || 17);
  const [preferredLanguage, setPreferredLanguage] = useState<Locale>(locale);
  const [serviceFunction, setServiceFunction] = useState<ServiceFunction>(
    profile?.serviceFunction || "logistics"
  );
  const [certifications, setCertifications] = useState<string[]>(
    profile?.certifications || ["Storekeeping & Inventory Control"]
  );
  const [interests, setInterests] = useState<string[]>(
    profile?.interests || ["Warehouse & Logistics Ops", "Safety & Fire Officer"]
  );
  const [displayName, setDisplayName] = useState(
    profile?.isDemoUser ? "" : profile?.displayName || ""
  );
  const [goalNote, setGoalNote] = useState(profile?.isDemoUser ? "" : profile?.draftBio || "");
  const [visibility, setVisibility] = useState<VisibilityMode>(profile?.visibility || "private");
  const [guardError, setGuardError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const toggleChip = (item: string, list: string[], setList: (v: string[]) => void) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const validateFreeTextFields = (text: string) => {
    const check = checkSensitiveContent(text);
    if (check.blocked) {
      setGuardError(
        `Sensitive-Content Guard Warning: ${check.reasons.join("; ")} (matched: "${check.matchedTerms.join(
          ", "
        )}"). Please remove unit names, postings, service numbers, operations, or deployment locations.`
      );
      return false;
    }
    setGuardError(null);
    return true;
  };

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    const combinedFreeText = `${displayName} ${goalNote}`;
    if (!validateFreeTextFields(combinedFreeText)) return;

    setSaving(true);
    const nextProfile: VeteranProfile = {
      id: profile && !profile.isDemoUser ? profile.id : `vet-${Date.now()}`,
      displayName: displayName.trim() || `Veteran (${rankGroup.toUpperCase()})`,
      rankGroup,
      ageAtExit,
      yearsOfService,
      serviceFunction,
      certifications,
      interests,
      preferredLanguage,
      visibility,
      familyViewEnabled: false,
      includeLowerLevelOptIn: false,
      savedCourseIds: profile?.savedCourseIds || [],
      completedCourseIds: profile?.completedCourseIds || [],
      completedPathwayStepIds: profile?.completedPathwayStepIds || [],
      sevaHoursLogged: profile?.sevaHoursLogged || 0,
      draftBio: goalNote.trim() || undefined,
      onboardingComplete: true,
      isDemoUser: false,
      updatedAt: new Date().toISOString(),
    };

    const res = await saveProfile(nextProfile);
    setSaving(false);
    if (!res.ok) {
      setGuardError(res.error || "Blocked by sensitive-content guard");
      return;
    }
    setLocale(preferredLanguage);
    router.push("/my-bridge");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
          <Lock className="w-3.5 h-3.5 text-[#1F5C66]" aria-hidden="true" />
          <span>Data Minimised • Zero Service Number, Unit, or Location Asked</span>
        </div>
        <h1 className="font-geo text-4xl text-black">Start Your Bridge (3 Steps)</h1>
        <p className="text-sm text-zinc-700">
          Choose options tailored to your rank band. Every sensitive term is checked locally before saving.
        </p>
      </div>

      {/* Step Indicator */}
      <div className="paper-card rounded-2xl p-4 flex items-center justify-between gap-2">
        {[
          { num: 1, label: "Rank & Exit" },
          { num: 2, label: "Function & Chips" },
          { num: 3, label: "Privacy & Save" },
        ].map((s) => (
          <button
            key={s.num}
            type="button"
            onClick={() => setStep(s.num)}
            className={`flex-1 rounded-xl py-2 px-3 text-xs sm:text-sm font-bold transition cursor-pointer ${
              step === s.num
                ? "bg-[#0B4DA2] text-white"
                : step > s.num
                ? "bg-[#A6D60B]/70 text-black"
                : "bg-[#EDEDED] text-zinc-700"
            }`}
          >
            {s.num}. {s.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleFinish} className="paper-card rounded-3xl p-6 sm:p-8 space-y-6">
        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-zinc-900 mb-2">
                1. Select your Rank Group
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    { id: "nco", title: "NCO", sub: "Leader, Not Guard" },
                    { id: "jco", title: "JCO", sub: "Experience Is the Asset" },
                    { id: "officer", title: "Officer", sub: "Refresh & Return" },
                  ] as { id: RankGroup; title: string; sub: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRankGroup(item.id)}
                    aria-pressed={rankGroup === item.id}
                    className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
                      rankGroup === item.id
                        ? "border-[#0B4DA2] bg-[#A8E0F0]/35"
                        : "border-zinc-300 bg-white hover:bg-zinc-50"
                    }`}
                  >
                    <p className="font-geo text-2xl text-black">{item.title}</p>
                    <p className="text-xs font-semibold text-[#1F5C66]">{item.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="ageAtExit" className="block text-sm font-bold text-zinc-900 mb-1.5">
                  Age at Exit
                </label>
                <select
                  id="ageAtExit"
                  value={ageAtExit}
                  onChange={(e) => setAgeAtExit(Number(e.target.value))}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-medium"
                >
                  {[32, 35, 38, 40, 42, 45, 48, 50, 52, 54, 56, 58, 60].map((age) => (
                    <option key={age} value={age}>
                      {age} years
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="yearsOfService" className="block text-sm font-bold text-zinc-900 mb-1.5">
                  Years of Service
                </label>
                <select
                  id="yearsOfService"
                  value={yearsOfService}
                  onChange={(e) => setYearsOfService(Number(e.target.value))}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-medium"
                >
                  {[5, 10, 15, 17, 20, 22, 24, 26, 28, 30, 32, 35].map((yrs) => (
                    <option key={yrs} value={yrs}>
                      {yrs} years
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="prefLang" className="block text-sm font-bold text-zinc-900 mb-1.5">
                  Preferred Language
                </label>
                <select
                  id="prefLang"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value as Locale)}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-medium"
                >
                  {SUPPORTED_LOCALES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.nativeName} ({lang.code.toUpperCase()})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B4DA2] px-6 py-3 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
              >
                Next: Function & Interests <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <label htmlFor="serviceFunc" className="block text-sm font-bold text-zinc-900 mb-1.5">
                Primary Service Function (Dropdown)
              </label>
              <select
                id="serviceFunc"
                value={serviceFunction}
                onChange={(e) => setServiceFunction(e.target.value as ServiceFunction)}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-medium"
              >
                {FUNCTIONS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-bold text-zinc-900 mb-2">
                Certifications & Strengths (Select chips)
              </span>
              <div className="flex flex-wrap gap-2">
                {CERT_CHIPS.map((chip) => {
                  const selected = certifications.includes(chip);
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => toggleChip(chip, certifications, setCertifications)}
                      aria-pressed={selected}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                        selected
                          ? "bg-[#0B4DA2] text-white border-[#0B4DA2]"
                          : "bg-white text-zinc-800 border-zinc-300 hover:bg-[#A8E0F0]/40"
                      }`}
                    >
                      {selected ? "✓ " : "+ "}
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-sm font-bold text-zinc-900 mb-2">
                Second-Mission Interests (Select chips)
              </span>
              <div className="flex flex-wrap gap-2">
                {INTEREST_CHIPS.map((chip) => {
                  const selected = interests.includes(chip);
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => toggleChip(chip, interests, setInterests)}
                      aria-pressed={selected}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                        selected
                          ? "bg-[#1F5C66] text-white border-[#1F5C66]"
                          : "bg-white text-zinc-800 border-zinc-300 hover:bg-[#A6D60B]/35"
                      }`}
                    >
                      {selected ? "✓ " : "+ "}
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B4DA2] px-6 py-3 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
              >
                Next: Privacy & Save <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="rounded-xl border border-[#1F5C66] bg-[#A8E0F0]/25 p-3.5 text-xs text-zinc-900 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1F5C66] shrink-0 mt-0.5" />
              <span>
                <strong>Sensitive-Content Guard Active:</strong> Do NOT enter unit/regiment names, postings, operation names, service numbers, or deployment locations. Our guard will warn and block saving if detected.
              </span>
            </div>

            <div>
              <label htmlFor="displayAlias" className="block text-sm font-bold text-zinc-900 mb-1.5">
                Preferred Name or Alias (non-sensitive)
              </label>
              <input
                id="displayAlias"
                type="text"
                value={displayName}
                onChange={(e) => {
                  setDisplayName(e.target.value);
                  validateFreeTextFields(`${e.target.value} ${goalNote}`);
                }}
                placeholder="e.g., Rajesh K. (Retd.)"
                className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="goalNote" className="block text-sm font-bold text-zinc-900 mb-1.5">
                Optional Goal Note (test our Sensitive-Content Guard here)
              </label>
              <textarea
                id="goalNote"
                rows={3}
                value={goalNote}
                onChange={(e) => {
                  setGoalNote(e.target.value);
                  validateFreeTextFields(`${displayName} ${e.target.value}`);
                }}
                placeholder="e.g., Looking for warehouse supervisor or safety trainer roles in civil sector."
                className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="visibilityMode" className="block text-sm font-bold text-zinc-900 mb-1.5">
                Profile Visibility Consent
              </label>
              <select
                id="visibilityMode"
                value={visibility}
                onChange={(e) => setVisibility(e.target.value as VisibilityMode)}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-medium"
              >
                <option value="private">Private (Only me & my local device)</option>
                <option value="mentors">Mentors Only (Matched by role family, never unit/location)</option>
                <option value="employers">Dignity-Pledge Employers Only</option>
              </select>
            </div>

            {guardError && (
              <div
                role="alert"
                className="rounded-xl border-2 border-red-500 bg-red-50 p-3.5 flex items-start gap-2 text-xs sm:text-sm text-red-900 font-medium"
              >
                <AlertTriangle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                <span>{guardError}</span>
              </div>
            )}

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="submit"
                disabled={saving || Boolean(guardError)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B4DA2] px-6 py-3 text-sm font-bold text-white hover:bg-[#093d82] disabled:opacity-50 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                {saving ? "Saving..." : "Build My Bridge"}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
