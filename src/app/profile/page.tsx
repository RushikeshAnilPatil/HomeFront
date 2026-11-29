"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Download, ExternalLink, Eye, Heart, Lock, Mail, ShieldCheck, Trash2 } from "lucide-react";
import { SainikLocatorCard } from "@/components/SainikLocatorCard";
import { useVeer } from "@/context/VeerContext";
import { TRUSTED_PORTALS } from "@/data/community";
import { BRIDGE_COURSES } from "@/data/courses";
import { RANK_PATHWAYS } from "@/data/pathways";
import { pickText } from "@/lib/i18n";
import { VisibilityMode } from "@/types/veersetu";

export default function ProfilePage() {
  const {
    profile,
    locale,
    saveProfile,
    exportAllData,
    deleteAllData,
    switchDemoUser,
  } = useVeer();

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!profile) {
    return (
      <div className="paper-card rounded-3xl p-8 max-w-xl mx-auto text-center space-y-4">
        <h1 className="font-geo text-3xl text-black">Profile & Privacy Controls</h1>
        <p className="text-sm text-zinc-700">
          No active profile stored on this device. Start onboarding or load a demo track to test privacy controls and Family View.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/onboarding" className="rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-sm font-bold text-white">
            Start Onboarding
          </Link>
          <button
            type="button"
            onClick={() => switchDemoUser("nco")}
            className="rounded-xl border border-zinc-900 bg-white px-4 py-2.5 text-sm font-bold cursor-pointer"
          >
            Load NCO Demo
          </button>
        </div>
      </div>
    );
  }

  const savedCourses = BRIDGE_COURSES.filter((c) => profile.savedCourseIds.includes(c.id));
  const pathway = RANK_PATHWAYS[profile.rankGroup];

  const handleVisibilityChange = async (vis: VisibilityMode) => {
    const res = await saveProfile({ ...profile, visibility: vis });
    setStatusMsg(res.ok ? `Visibility updated to "${vis}".` : res.error || "Error");
  };

  const handleToggleFamilyView = async () => {
    const next = !profile.familyViewEnabled;
    await saveProfile({ ...profile, familyViewEnabled: next });
    setStatusMsg(next ? "Family View enabled." : "Standard View restored.");
  };

  const handleDeleteAll = async () => {
    await deleteAllData();
    setConfirmDelete(false);
    setStatusMsg("All local and server-fallback profile data deleted.");
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-geo text-4xl text-black">Profile, Privacy & Family View</h1>
          <p className="text-sm text-zinc-700">
            You own 100% of your data. Control visibility, export JSON anytime, delete all records, or share a clear Family View with your spouse/children.
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleFamilyView}
          aria-pressed={profile.familyViewEnabled}
          className={`inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-sm font-bold cursor-pointer ${
            profile.familyViewEnabled
              ? "bg-[#A6D60B] border-zinc-900 text-black"
              : "bg-white border-[#1F5C66] text-[#1F5C66]"
          }`}
        >
          <Heart className="w-4 h-4" />
          Family View: {profile.familyViewEnabled ? "ON" : "OFF"}
        </button>
      </div>

      {statusMsg && (
        <div role="status" className="rounded-xl bg-[#A8E0F0]/50 border border-[#1F5C66] p-3 text-xs font-bold">
          {statusMsg}
        </div>
      )}

      {/* FAMILY VIEW MODE */}
      {profile.familyViewEnabled ? (
        <section className="paper-card rounded-3xl p-6 sm:p-8 border-2 border-[#1F5C66] space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="rounded-full bg-[#A6D60B] px-3 py-0.5 text-xs font-bold">
                Simple Family Summary
              </span>
              <h2 className="font-geo text-3xl text-black mt-1">
                {profile.displayName}&apos;s Second-Mission Progress
              </h2>
            </div>
            <Eye className="w-6 h-6 text-[#1F5C66]" />
          </div>

          <p className="text-sm sm:text-base text-zinc-800 leading-relaxed">
            This view explains the transition plan in plain, jargon-free language for family members—showing dignity-matched civilian roles, saved free/subsidised courses, and community Seva Hours without sensitive service records.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4">
              <p className="text-xs font-bold text-[#1F5C66] uppercase">Track</p>
              <p className="font-geo text-2xl text-black">{pickText(pathway.tagline, locale)}</p>
              <p className="text-xs text-zinc-600 mt-1">{profile.yearsOfService} years service honoured</p>
            </div>
            <div className="rounded-2xl bg-white border border-zinc-200 p-4">
              <p className="text-xs font-bold text-[#1F5C66] uppercase">Learning Plan</p>
              <p className="font-geo text-2xl text-black">{savedCourses.length} Courses Saved</p>
              <p className="text-xs text-zinc-600 mt-1">
                {profile.completedCourseIds.length} marked completed
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-zinc-200 p-4">
              <p className="text-xs font-bold text-[#1F5C66] uppercase">Community Seva</p>
              <p className="font-geo text-2xl text-black">{profile.sevaHoursLogged} Seva Hours</p>
              <p className="text-xs text-zinc-600 mt-1">Mentoring youth & peers</p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#A8E0F0]/25 p-4 space-y-2">
            <h3 className="font-bold text-sm text-black">Top Dignity-Aligned Career Directions</h3>
            <ul className="space-y-1 text-sm text-zinc-800">
              {pathway.targetRoles
                .filter((r) => !r.isLowerLevel)
                .slice(0, 3)
                .map((r) => (
                  <li key={r.id}>• {pickText(r.title, locale)} ({r.leadershipLevel})</li>
                ))}
            </ul>
          </div>
        </section>
      ) : (
        /* STANDARD PRIVACY & DATA CONTROL VIEW */
        <div className="space-y-6">
          <section className="paper-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#0B4DA2]" />
              <h2 className="font-geo text-2xl text-black">Visibility Consent Controls</h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-700">
              Choose who can view your non-sensitive civilian profile. VeerSeva never stores service numbers, unit names, postings, or deployment locations.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(
                [
                  { id: "private", title: "Private", desc: "Visible only on your device" },
                  { id: "mentors", title: "Mentors Only", desc: "Matched by role family & stage" },
                  { id: "employers", title: "Dignity Employers", desc: "Only Dignity-Pledge partners" },
                ] as { id: VisibilityMode; title: string; desc: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleVisibilityChange(opt.id)}
                  className={`rounded-2xl border-2 p-4 text-left cursor-pointer ${
                    profile.visibility === opt.id
                      ? "border-[#0B4DA2] bg-[#A8E0F0]/35"
                      : "border-zinc-300 bg-white"
                  }`}
                >
                  <p className="font-bold text-sm text-black">{opt.title}</p>
                  <p className="text-xs text-zinc-600 mt-1">{opt.desc}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="paper-card rounded-3xl p-6 space-y-3">
            <h2 className="font-geo text-2xl text-black">Stored Profile Snapshot (Minimised)</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-white rounded-2xl border border-zinc-200 p-4">
              <div>
                <p className="text-zinc-500">Display Alias</p>
                <p className="font-bold">{profile.displayName}</p>
              </div>
              <div>
                <p className="text-zinc-500">Rank Track</p>
                <p className="font-bold uppercase">{profile.rankGroup}</p>
              </div>
              <div>
                <p className="text-zinc-500">Exit Age / Service</p>
                <p className="font-bold">
                  {profile.ageAtExit} yrs / {profile.yearsOfService} yrs
                </p>
              </div>
              <div>
                <p className="text-zinc-500">Unit / Service No.</p>
                <p className="font-bold text-[#1F5C66]">Never Collected</p>
              </div>
            </div>
            {profile.draftBio && (
              <div className="rounded-xl bg-white border border-zinc-200 p-3 text-xs">
                <p className="font-bold text-zinc-600 mb-1">Saved Civilian Bio:</p>
                <p className="text-zinc-900">{profile.draftBio}</p>
              </div>
            )}
          </section>

          <section className="paper-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#1F5C66]" />
              <h2 className="font-geo text-2xl text-black">Export or Delete All Data</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={exportAllData}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
              >
                <Download className="w-4 h-4" /> Export All Data (JSON)
              </button>

              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-600 bg-white px-5 py-2.5 text-sm font-bold text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Delete All My Data
                </button>
              ) : (
                <div className="flex items-center gap-2 rounded-xl border-2 border-red-600 bg-red-50 px-3 py-2">
                  <span className="text-xs font-bold text-red-900">Confirm permanent erase?</span>
                  <button
                    type="button"
                    onClick={handleDeleteAll}
                    className="rounded-lg bg-red-700 px-3 py-1 text-xs font-bold text-white cursor-pointer"
                  >
                    Yes, Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-lg bg-white px-3 py-1 text-xs font-semibold border cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* Zila Sainik Board & ECHS Directory */}
      <SainikLocatorCard />

      {/* Creator Contact & Trusted Government Portals */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 pb-4">
          <div>
            <h2 className="font-geo text-3xl text-black">Creator Contact & Trusted Portals</h2>
            <p className="text-xs sm:text-sm text-zinc-700 mt-1">
              Direct contact for VeerSeva (Team SentinelSolo, Pune Hacks) and verified official Indian government & veteran welfare platforms.
            </p>
          </div>
          <a
            href="mailto:rapa3574@gmail.com"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B4DA2] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#093d82] shrink-0"
          >
            <Mail className="w-4 h-4" />
            <span>rapa3574@gmail.com</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRUSTED_PORTALS.map((portal) => (
            <div key={portal.id} className="rounded-2xl border border-zinc-300 bg-white p-4 space-y-2 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#A8E0F0] px-2.5 py-0.5 text-[10px] font-bold text-zinc-900">
                    {portal.category}
                  </span>
                  <span className="text-[10px] text-zinc-500">Verified: {portal.lastVerified}</span>
                </div>
                <h3 className="font-bold text-sm text-zinc-950">{portal.name}</h3>
                <p className="text-xs text-zinc-700 leading-relaxed">
                  {pickText(portal.description, locale)}
                </p>
              </div>
              <a
                href={portal.url}
                target={portal.url.startsWith("http") ? "_blank" : undefined}
                rel={portal.url.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0B4DA2] hover:underline pt-1"
              >
                <span>{portal.contact}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
