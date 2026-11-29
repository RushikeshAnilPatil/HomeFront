"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Flag,
  HeartHandshake,
  Lock,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { SEED_MENTORS } from "@/data/community";
import { pickText, SUPPORTED_LOCALES } from "@/lib/i18n";
import { checkSensitiveContent } from "@/lib/privacyGuard";
import { Locale, MentorProfile, RankGroup } from "@/types/veersetu";

export default function MentorsPage() {
  const {
    profile,
    authUser,
    customMentors,
    registerMentor,
    locale,
    logSevaHours,
    requestMentor,
    mentorRequests,
    reportOutdated,
  } = useVeer();

  const [tab, setTab] = useState<"all" | MentorProfile["mentorType"]>("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedMentor, setSelectedMentor] = useState<MentorProfile | null>(null);
  const [goalNote, setGoalNote] = useState("");
  const [requestMsg, setRequestMsg] = useState<string | null>(null);
  const [requestErr, setRequestErr] = useState<string | null>(null);
  const [sevaAdd, setSevaAdd] = useState(2);
  const [sevaTopic, setSevaTopic] = useState("Leadership & Crisis Thinking (Student Circle)");
  const [showCertificate, setShowCertificate] = useState(false);

  // Mentor registration state
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [regAlias, setRegAlias] = useState("");
  const [regType, setRegType] = useState<MentorProfile["mentorType"]>("finance_mentor");
  const [regRank, setRegRank] = useState<RankGroup>("nco");
  const [regRoleFamily, setRegRoleFamily] = useState("");
  const [regFocus, setRegFocus] = useState("");
  const [regLangs, setRegLangs] = useState<Locale[]>(["en", "hi"]);
  const [regTopic, setRegTopic] = useState("");
  const [regMsg, setRegMsg] = useState<string | null>(null);
  const [regErr, setRegErr] = useState<string | null>(null);

  const [concernText, setConcernText] = useState("");
  const [concernSubmitted, setConcernSubmitted] = useState<string | null>(null);

  const allMentors = useMemo(() => [...customMentors, ...SEED_MENTORS], [customMentors]);
  const roleFamilies = Array.from(new Set(allMentors.map((m) => m.targetRoleFamily)));
  const filteredMentors = allMentors.filter((m) => {
    if (tab !== "all" && m.mentorType !== tab) return false;
    if (roleFilter !== "all" && m.targetRoleFamily !== roleFilter) return false;
    return true;
  });

  const sevaHours = profile?.sevaHoursLogged || 0;
  const badgeName =
    sevaHours >= 25
      ? "Seva Pillar Badge (25+ hrs)"
      : sevaHours >= 10
      ? "Bridge Builder Badge (10+ hrs)"
      : sevaHours >= 2
      ? "First Seva Spark Badge (2+ hrs)"
      : "Ready for First Seva Session";

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMentor) return;
    setRequestErr(null);
    setRequestMsg(null);

    const guard = checkSensitiveContent(goalNote);
    if (guard.blocked) {
      setRequestErr(
        `Privacy Guard blocked request: ${guard.reasons.join("; ")}. Never share unit, posting, or service number.`
      );
      return;
    }

    const res = await requestMentor(
      selectedMentor.id,
      selectedMentor.alias,
      goalNote.trim() || `Looking for guidance on ${selectedMentor.targetRoleFamily}`
    );
    if (!res.ok) {
      setRequestErr(res.error || "Could not send request");
      return;
    }
    setRequestMsg(`Opt-in request sent to ${selectedMentor.alias}.`);
    setGoalNote("");
    setSelectedMentor(null);
  };

  const handleReportConcern = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!concernText.trim()) return;
    const res = await reportOutdated("mentor_concern", "seva-circle", concernText.trim());
    if (res.ok) {
      setConcernSubmitted("Safety/moderation report logged for review. Thank you.");
      setConcernText("");
    } else {
      setConcernSubmitted(res.error || "Blocked by privacy guard");
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
          <ShieldCheck className="w-4 h-4 text-[#1F5C66]" />
          <span>Opt-In Directory • Matched by Role Family & Stage (Never Unit or Location)</span>
        </div>
        <h1 className="font-geo text-4xl text-black">Mentors & Seva Circle</h1>
        <p className="text-sm sm:text-base text-zinc-700">
          The Two-Way Bridge: veterans mentor students in leadership, discipline, and crisis thinking; students and young professionals teach digital & AI skills back. Participation is recognised through Seva Hours, badges, and certificates—never paid or monetarily ranked.
        </p>
      </div>

      {/* Seva Hours & Certificate Card */}
      <section className="paper-card rounded-3xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-[#0B4DA2]" />
            <h2 className="font-geo text-3xl text-black">Your Seva Hours & Non-Monetary Recognition</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl bg-[#A6D60B]/70 px-4 py-2">
              <p className="text-xs font-bold uppercase text-zinc-800">Total Seva Hours</p>
              <p className="font-geo text-3xl text-black">{sevaHours} hrs</p>
            </div>
            <div className="rounded-2xl bg-[#A8E0F0]/50 px-4 py-2">
              <p className="text-xs font-bold uppercase text-[#1F5C66]">Current Honour Badge</p>
              <p className="font-bold text-sm text-black">{badgeName}</p>
            </div>
          </div>
          <p className="text-xs text-zinc-600">
            Seva Hours are never monetised, sold, or ranked on a leaderboard—honouring selfless service.
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-zinc-300 bg-white p-4 space-y-3">
          <p className="font-bold text-xs uppercase text-[#1F5C66]">Log a Seva Mentoring Session</p>
          <select
            aria-label="Seva session topic"
            value={sevaTopic}
            onChange={(e) => setSevaTopic(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-xs font-medium"
          >
            <option>Leadership & Crisis Thinking (Student Circle)</option>
            <option>Peer Veteran Transition Call</option>
            <option>Campus Discipline & Disaster Readiness</option>
          </select>
          <div className="flex items-center gap-2">
            <select
              aria-label="Hours contributed"
              value={sevaAdd}
              onChange={(e) => setSevaAdd(Number(e.target.value))}
              className="rounded-xl border border-zinc-300 px-3 py-2 text-xs font-bold"
            >
              <option value={1}>+1 hr</option>
              <option value={2}>+2 hrs</option>
              <option value={4}>+4 hrs</option>
            </select>
            <button
              type="button"
              onClick={() => logSevaHours(sevaAdd)}
              className="flex-1 rounded-xl bg-[#0B4DA2] py-2 text-xs font-bold text-white hover:bg-[#093d82] cursor-pointer"
            >
              Log Seva Hours
            </button>
            <button
              type="button"
              onClick={() => setShowCertificate(!showCertificate)}
              className="rounded-xl border border-[#1F5C66] px-3 py-2 text-xs font-bold text-[#1F5C66] cursor-pointer"
            >
              {showCertificate ? "Hide Cert" : "View Cert"}
            </button>
          </div>
        </div>
      </section>

      {/* Seva Certificate Preview */}
      {showCertificate && (
        <section className="rounded-3xl border-4 border-[#1F5C66] bg-[#FAF9F6] p-6 sm:p-8 text-center space-y-3 shadow-md">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1F5C66]">
            HomeFront • Two-Way Seva Bridge Certificate (Prototype)
          </p>
          <h3 className="font-geo text-4xl text-black">Certificate of Seva Contribution</h3>
          <p className="text-sm text-zinc-700">Proudly recognises</p>
          <p className="font-geo text-3xl text-[#0B4DA2]">
            {profile?.displayName || "Veteran Bridge Member"}
          </p>
          <p className="text-sm text-zinc-800 max-w-xl mx-auto">
            for contributing <strong>{sevaHours} verified Seva Hours</strong> mentoring youth and peers in leadership, calm crisis thinking, and dignified civilian transition ({badgeName}).
          </p>
          <p className="text-[11px] text-zinc-500 pt-2">
            Non-monetary community recognition • Sample prototype certificate
          </p>
        </section>
      )}

      {/* Directory Filters */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Mentors" },
                { id: "veteran_to_veteran", label: "Career & Ops" },
                { id: "business_mentor", label: "Business (Udyam)" },
                { id: "finance_mentor", label: "Finance & Pension" },
                { id: "mental_health_mentor", label: "Mental Health (Peer)" },
                { id: "course_mentor", label: "Courses & NSQF" },
                { id: "student_to_veteran", label: "Reverse Tech (Youth -> Vet)" },
                { id: "veteran_to_student", label: "Student Seva (Vet -> Youth)" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold border cursor-pointer ${
                  tab === t.id
                    ? "bg-[#0B4DA2] text-white border-[#0B4DA2]"
                    : "bg-white text-zinc-800 border-zinc-300"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter mentors by role family"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold"
          >
            <option value="all">All Role Families</option>
            {roleFamilies.map((rf) => (
              <option key={rf} value={rf}>
                {rf}
              </option>
            ))}
          </select>
        </div>

        {requestMsg && (
          <div className="rounded-xl bg-[#A6D60B]/40 p-3 text-sm font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#1F5C66]" />
            <span>{requestMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMentors.map((mentor) => (
            <article key={mentor.id} className="paper-card rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#A8E0F0] px-2.5 py-0.5 text-[11px] font-bold text-zinc-900">
                    {mentor.transitionStage}
                  </span>
                  <span className="text-[11px] font-bold text-[#1F5C66]">
                    {mentor.sevaHoursContributed} Seva hrs
                  </span>
                </div>
                <h3 className="font-bold text-base text-black">{mentor.alias}</h3>
                {mentor.businessFocus && (
                  <p className="rounded-lg bg-[#A6D60B]/25 border border-[#1F5C66]/30 px-2.5 py-1 text-[11px] font-bold text-zinc-900">
                    Business Focus: {mentor.businessFocus}
                    {mentor.yearsInBusiness ? ` • ${mentor.yearsInBusiness} yrs running` : ""}
                  </p>
                )}
                <p className="text-xs font-semibold text-[#0B4DA2]">
                  Role Family: {mentor.targetRoleFamily}
                </p>
                <p className="text-[11px] text-zinc-600">
                  Languages: {mentor.languages.map((l) => l.toUpperCase()).join(" / ")}
                </p>
                <ul className="space-y-1 text-xs text-zinc-800 pt-1">
                  {mentor.topics.map((tp, i) => (
                    <li key={i}>• {pickText(tp, locale)}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedMentor(mentor);
                  setRequestErr(null);
                }}
                className="w-full rounded-xl bg-[#1F5C66] py-2.5 text-xs font-bold text-white hover:opacity-90 cursor-pointer"
              >
                Request Opt-In Session
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Request Session Modal/Form */}
      {selectedMentor && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <form
            onSubmit={handleRequestSubmit}
            className="w-full max-w-md rounded-2xl border-2 border-zinc-900 bg-[#FAF9F6] p-5 space-y-4 shadow-2xl"
          >
            <h3 className="font-geo text-2xl text-black">Request Session</h3>
            <p className="text-xs text-zinc-700">
              Connecting with: <strong>{selectedMentor.alias}</strong> ({selectedMentor.targetRoleFamily})
            </p>
            <div>
              <label className="block text-xs font-bold mb-1">
                What would you like to discuss? (No unit, posting, or service number)
              </label>
              <textarea
                rows={3}
                value={goalNote}
                onChange={(e) => setGoalNote(e.target.value)}
                placeholder="e.g., Preparing for warehouse supervisor interviews and NSQF certification"
                className="w-full rounded-xl border border-zinc-300 bg-white p-2.5 text-xs"
              />
            </div>
            {requestErr && (
              <div className="rounded-lg border border-red-400 bg-red-50 p-2 text-xs text-red-900 flex items-start gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{requestErr}</span>
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedMentor(null)}
                className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              {authUser ? (
                <button
                  type="submit"
                  className="rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Send Request
                </button>
              ) : (
                <Link
                  href="/login?next=/mentors"
                  className="rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-bold text-white"
                >
                  Sign In to Send Request
                </Link>
              )}
            </div>
          </form>
        </div>
      )}

      {/* Active Requests */}
      {mentorRequests.length > 0 && (
        <section className="paper-card rounded-2xl p-5 space-y-2">
          <h3 className="font-geo text-2xl text-black flex items-center gap-2">
            <Users className="w-5 h-5 text-[#0B4DA2]" />
            Your Logged Mentor Requests ({mentorRequests.length})
          </h3>
          <div className="space-y-2">
            {mentorRequests.map((req) => (
              <div key={req.id} className="rounded-xl border border-zinc-200 bg-white p-3 text-xs flex flex-wrap justify-between gap-2">
                <div>
                  <p className="font-bold text-zinc-900">{req.mentorAlias}</p>
                  <p className="text-zinc-700">{req.goalSummary}</p>
                </div>
                <span className="self-start rounded-full bg-[#A6D60B]/70 px-2.5 py-0.5 font-bold">
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Veteran Mentor Registration Section */}
      <section className="paper-card rounded-3xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A6D60B]/60 px-3 py-0.5 text-[11px] font-bold text-black mb-1">
              <UserPlus className="w-3.5 h-3.5" />
              <span>Contribute Your Experience</span>
            </div>
            <h2 className="font-geo text-3xl text-black">Register as a Veteran Mentor</h2>
            <p className="text-xs sm:text-sm text-zinc-700">
              Want to guide fellow veterans or students in Finance, Mental Health, Courses, Business, or Career Leadership? Register your mentor profile here.
            </p>
          </div>
          {authUser ? (
            <button
              type="button"
              onClick={() => setShowRegisterForm(!showRegisterForm)}
              className="shrink-0 rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
            >
              {showRegisterForm ? "Hide Form" : "+ Register as Mentor"}
            </button>
          ) : (
            <Link
              href="/login?next=/mentors"
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#093d82]"
            >
              <Lock className="w-4 h-4" />
              <span>Sign In to Register (Mobile / Google)</span>
            </Link>
          )}
        </div>

        {regMsg && (
          <div className="rounded-xl bg-[#A6D60B]/35 p-3 text-xs font-bold text-zinc-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#1F5C66]" />
            <span>{regMsg}</span>
          </div>
        )}

        {authUser && showRegisterForm && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setRegErr(null);
              setRegMsg(null);
              const res = await registerMentor({
                alias: regAlias || authUser.displayName,
                mentorType: regType,
                rankBackground: regRank,
                targetRoleFamily: regRoleFamily || "General Transition Guidance",
                businessFocus: regFocus,
                languages: regLangs,
                topicText: regTopic,
              });
              if (!res.ok) {
                setRegErr(res.error || "Could not register");
                return;
              }
              setRegMsg("Thank you! Your Veteran Mentor profile is now live in the directory above.");
              setShowRegisterForm(false);
              setRegTopic("");
              setRegFocus("");
            }}
            className="rounded-2xl border border-zinc-300 bg-white p-5 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="space-y-1">
                <span className="font-bold text-zinc-800 block">Display Alias (No unit or service number)</span>
                <input
                  type="text"
                  required
                  value={regAlias}
                  onChange={(e) => setRegAlias(e.target.value)}
                  placeholder={authUser.displayName}
                  className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-bold text-zinc-800 block">Rank Background</span>
                <select
                  value={regRank}
                  onChange={(e) => setRegRank(e.target.value as RankGroup)}
                  className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
                >
                  <option value="nco">NCO</option>
                  <option value="jco">JCO</option>
                  <option value="officer">Officer</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-bold text-zinc-800 block">Contribution Field</span>
                <select
                  value={regType}
                  onChange={(e) => setRegType(e.target.value as MentorProfile["mentorType"])}
                  className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
                >
                  <option value="finance_mentor">Finance & Pension Guidance</option>
                  <option value="mental_health_mentor">Mental Health & Peer Listening</option>
                  <option value="course_mentor">Courses, Reskilling & NSQF</option>
                  <option value="business_mentor">Business & Udyam Entrepreneurship</option>
                  <option value="veteran_to_veteran">Career & Ops Leadership</option>
                  <option value="veteran_to_student">Student Leadership (Two-Way Seva)</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-bold text-zinc-800 block">Specialty / Role Family</span>
                <input
                  type="text"
                  required
                  value={regRoleFamily}
                  onChange={(e) => setRegRoleFamily(e.target.value)}
                  placeholder="e.g., SPARSH & Retirement Budgeting, Drone RPTO, FPO"
                  className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-bold text-zinc-800 block">Focus Highlight (Optional)</span>
                <input
                  type="text"
                  value={regFocus}
                  onChange={(e) => setRegFocus(e.target.value)}
                  placeholder="e.g., 5 yrs running EV bay / Helped 15 veterans with Mudra loans"
                  className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
                />
              </label>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-zinc-800 block">Languages You Can Mentor In</span>
              <div className="flex flex-wrap gap-1.5">
                {SUPPORTED_LOCALES.map((lang) => {
                  const active = regLangs.includes(lang.code);
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() =>
                        setRegLangs((prev) =>
                          prev.includes(lang.code) ? prev.filter((x) => x !== lang.code) : [...prev, lang.code]
                        )
                      }
                      className={`rounded-full px-3 py-1 text-xs font-bold border cursor-pointer ${
                        active ? "bg-[#0B4DA2] text-white border-[#0B4DA2]" : "bg-[#FAF9F6] text-zinc-800 border-zinc-300"
                      }`}
                    >
                      {lang.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="block space-y-1 text-xs">
              <span className="font-bold text-zinc-800">How You Can Help (Guarded by Sensitive-Content Check)</span>
              <textarea
                rows={3}
                required
                value={regTopic}
                onChange={(e) => setRegTopic(e.target.value)}
                placeholder="Describe non-sensitive topics you can guide peers or students on..."
                className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
              />
            </label>

            {regErr && (
              <div className="rounded-xl border border-red-400 bg-red-50 p-3 text-xs text-red-900">
                {regErr}
              </div>
            )}

            <button
              type="submit"
              className="rounded-xl bg-[#0B4DA2] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
            >
              Publish Mentor Profile
            </button>
          </form>
        )}
      </section>

      {/* Safeguarding, Moderation & Reporting Rules */}
      <section className="paper-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <HeartHandshake className="w-5 h-5 text-[#1F5C66]" />
          <h2 className="font-geo text-2xl text-black">Moderation, Reporting & Safeguarding Charter</h2>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-zinc-800">
          <li className="rounded-xl bg-white border border-zinc-200 p-3">
            • <strong>Zero Operational Sharing:</strong> Mentors and students must never ask for unit names, postings, service numbers, or classified stories.
          </li>
          <li className="rounded-xl bg-white border border-zinc-200 p-3">
            • <strong>Zero Solicitation:</strong> No paid coaching pitches, MLM schemes, or commission-based job offers allowed in Seva Circle.
          </li>
          <li className="rounded-xl bg-white border border-zinc-200 p-3">
            • <strong>Youth Safeguarding:</strong> Veteran-to-student sessions follow campus/NSS public or moderated group guidelines.
          </li>
          <li className="rounded-xl bg-white border border-zinc-200 p-3">
            • <strong>Dignity & Respect:</strong> All interactions honour rank-neutral mutual respect during two-way reverse mentoring.
          </li>
        </ul>

        <form onSubmit={handleReportConcern} className="flex flex-col sm:flex-row gap-2 pt-2">
          <input
            type="text"
            value={concernText}
            onChange={(e) => setConcernText(e.target.value)}
            placeholder="Report a safeguarding concern, spam, or outdated mentor info..."
            aria-label="Report safeguarding concern"
            className="flex-1 rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-600 bg-white px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-50 cursor-pointer"
          >
            <Flag className="w-3.5 h-3.5" /> Report Concern
          </button>
        </form>
        {concernSubmitted && <p className="text-xs font-bold text-[#1F5C66]">{concernSubmitted}</p>}
      </section>
    </div>
  );
}
