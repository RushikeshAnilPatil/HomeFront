"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEMO_PROFILES, DIGNITY_PLEDGE_EMPLOYERS } from "@/data/community";
import { checkSensitiveContent } from "@/lib/privacyGuard";
import {
  EmployerPledge,
  KnowledgeAuditScores,
  Locale,
  MentorRequest,
  OutdatedReport,
  RankGroup,
  VeteranProfile,
} from "@/types/veersetu";

interface VeerContextValue {
  profile: VeteranProfile | null;
  locale: Locale;
  setLocale: (loc: Locale) => void;
  largeText: boolean;
  setLargeText: (v: boolean) => void;
  talkToHumanOpen: boolean;
  setTalkToHumanOpen: (v: boolean) => void;
  veerAiOpen: boolean;
  setVeerAiOpen: (v: boolean) => void;
  outdatedReports: OutdatedReport[];
  mentorRequests: MentorRequest[];
  employerPledges: EmployerPledge[];
  switchDemoUser: (rank: RankGroup) => void;
  saveProfile: (next: VeteranProfile) => Promise<{ ok: boolean; error?: string }>;
  toggleSavedCourse: (courseId: string) => void;
  toggleCompletedCourse: (courseId: string) => void;
  togglePathwayStep: (stepId: string) => void;
  updateKnowledgeAudit: (scores: KnowledgeAuditScores) => void;
  logSevaHours: (hours: number) => void;
  reportOutdated: (
    itemType: OutdatedReport["itemType"],
    itemId: string,
    reason: string
  ) => Promise<{ ok: boolean; error?: string }>;
  requestMentor: (
    mentorId: string,
    mentorAlias: string,
    goalSummary: string
  ) => Promise<{ ok: boolean; error?: string }>;
  signDignityPledge: (payload: {
    organization: string;
    sector: string;
    pledgedRoles: string[];
    minLeadershipBand: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  exportAllData: () => void;
  deleteAllData: () => Promise<void>;
  hydrated: boolean;
}

const VeerContext = createContext<VeerContextValue | undefined>(undefined);

const LS_PROFILE_KEY = "veersetu_profile_v1";
const LS_LOCALE_KEY = "veersetu_locale_v1";
const LS_LARGE_TEXT_KEY = "veersetu_large_text_v1";
const LS_OFFLINE_CACHE_KEY = "veersetu_offline_bundle_v1";

export function VeerProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<VeteranProfile | null>(null);
  const [locale, setLocaleState] = useState<Locale>("en");
  const [largeText, setLargeTextState] = useState(false);
  const [talkToHumanOpen, setTalkToHumanOpen] = useState(false);
  const [veerAiOpen, setVeerAiOpen] = useState(false);
  const [outdatedReports, setOutdatedReports] = useState<OutdatedReport[]>([]);
  const [mentorRequests, setMentorRequests] = useState<MentorRequest[]>([]);
  const [employerPledges, setEmployerPledges] = useState<EmployerPledge[]>(DIGNITY_PLEDGE_EMPLOYERS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem(LS_PROFILE_KEY);
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile) as VeteranProfile);
      }
      const savedLocale = localStorage.getItem(LS_LOCALE_KEY) as Locale | null;
      if (savedLocale && ["en", "hi", "mr"].includes(savedLocale)) {
        setLocaleState(savedLocale);
      }
      const savedLarge = localStorage.getItem(LS_LARGE_TEXT_KEY);
      if (savedLarge === "true") {
        setLargeTextState(true);
      }
    } catch {
      // ignore storage errors
    }

    fetch("/api/state")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.ok) {
          if (Array.isArray(data.outdatedReports)) setOutdatedReports(data.outdatedReports);
          if (Array.isArray(data.mentorRequests)) setMentorRequests(data.mentorRequests);
          if (Array.isArray(data.employerPledges)) setEmployerPledges(data.employerPledges);
        }
      })
      .catch(() => {
        // offline fallback gracefully keeps local defaults
      })
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("large-text-mode", largeText);
    }
  }, [largeText]);

  const persistLocalProfile = useCallback((next: VeteranProfile | null) => {
    setProfile(next);
    try {
      if (next) {
        localStorage.setItem(LS_PROFILE_KEY, JSON.stringify(next));
        localStorage.setItem(
          LS_OFFLINE_CACHE_KEY,
          JSON.stringify({
            rankGroup: next.rankGroup,
            savedCourseIds: next.savedCourseIds,
            completedPathwayStepIds: next.completedPathwayStepIds,
            cachedAt: new Date().toISOString(),
          })
        );
      } else {
        localStorage.removeItem(LS_PROFILE_KEY);
        localStorage.removeItem(LS_OFFLINE_CACHE_KEY);
      }
    } catch {
      // ignore
    }
  }, []);

  const setLocale = useCallback((loc: Locale) => {
    setLocaleState(loc);
    try {
      localStorage.setItem(LS_LOCALE_KEY, loc);
    } catch {
      // ignore
    }
  }, []);

  const setLargeText = useCallback((v: boolean) => {
    setLargeTextState(v);
    try {
      localStorage.setItem(LS_LARGE_TEXT_KEY, String(v));
    } catch {
      // ignore
    }
  }, []);

  const switchDemoUser = useCallback(
    (rank: RankGroup) => {
      const demo = { ...DEMO_PROFILES[rank], preferredLanguage: locale };
      persistLocalProfile(demo);
    },
    [locale, persistLocalProfile]
  );

  const saveProfile = useCallback(
    async (next: VeteranProfile): Promise<{ ok: boolean; error?: string }> => {
      const scanText = [
        next.displayName,
        next.draftBio || "",
        ...next.certifications,
        ...next.interests,
      ].join(" ");
      const check = checkSensitiveContent(scanText);
      if (check.blocked) {
        return {
          ok: false,
          error: `Sensitive content blocked (${check.reasons.join("; ")}). Remove unit, service number, posting, or operational terms.`,
        };
      }

      const updated = { ...next, updatedAt: new Date().toISOString() };
      persistLocalProfile(updated);

      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "save_profile", profile: updated }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          if (data?.blockedByPrivacyGuard) {
            return { ok: false, error: data.reasons?.join(", ") || "Blocked by privacy guard" };
          }
        }
      } catch {
        // Offline PWA mode still succeeds locally
      }
      return { ok: true };
    },
    [persistLocalProfile]
  );

  const toggleSavedCourse = useCallback(
    (courseId: string) => {
      const base = profile || { ...DEMO_PROFILES.nco, isDemoUser: true };
      const exists = base.savedCourseIds.includes(courseId);
      const savedCourseIds = exists
        ? base.savedCourseIds.filter((id) => id !== courseId)
        : [...base.savedCourseIds, courseId];
      void saveProfile({ ...base, savedCourseIds });
    },
    [profile, saveProfile]
  );

  const toggleCompletedCourse = useCallback(
    (courseId: string) => {
      const base = profile || { ...DEMO_PROFILES.nco, isDemoUser: true };
      const exists = base.completedCourseIds.includes(courseId);
      const completedCourseIds = exists
        ? base.completedCourseIds.filter((id) => id !== courseId)
        : [...base.completedCourseIds, courseId];
      void saveProfile({ ...base, completedCourseIds });
    },
    [profile, saveProfile]
  );

  const togglePathwayStep = useCallback(
    (stepId: string) => {
      const base = profile || { ...DEMO_PROFILES.nco, isDemoUser: true };
      const exists = base.completedPathwayStepIds.includes(stepId);
      const completedPathwayStepIds = exists
        ? base.completedPathwayStepIds.filter((id) => id !== stepId)
        : [...base.completedPathwayStepIds, stepId];
      void saveProfile({ ...base, completedPathwayStepIds });
    },
    [profile, saveProfile]
  );

  const updateKnowledgeAudit = useCallback(
    (scores: KnowledgeAuditScores) => {
      const base = profile || { ...DEMO_PROFILES.officer, isDemoUser: true };
      void saveProfile({ ...base, knowledgeAudit: scores });
    },
    [profile, saveProfile]
  );

  const logSevaHours = useCallback(
    (hours: number) => {
      const base = profile || { ...DEMO_PROFILES.nco, isDemoUser: true };
      void saveProfile({ ...base, sevaHoursLogged: Math.max(0, base.sevaHoursLogged + hours) });
    },
    [profile, saveProfile]
  );

  const reportOutdated = useCallback(
    async (itemType: OutdatedReport["itemType"], itemId: string, reason: string) => {
      const guard = checkSensitiveContent(reason);
      if (guard.blocked) {
        return { ok: false, error: guard.reasons.join("; ") };
      }
      const fallback: OutdatedReport = {
        id: `rep-${Date.now()}`,
        itemType,
        itemId,
        reason,
        createdAt: new Date().toISOString(),
      };
      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "report_outdated", itemType, itemId, reason }),
        });
        const data = await res.json();
        if (!res.ok) return { ok: false, error: data?.reasons?.join("; ") || "Failed" };
        if (Array.isArray(data.outdatedReports)) setOutdatedReports(data.outdatedReports);
        return { ok: true };
      } catch {
        setOutdatedReports((prev) => [fallback, ...prev]);
        return { ok: true };
      }
    },
    []
  );

  const requestMentor = useCallback(
    async (mentorId: string, mentorAlias: string, goalSummary: string) => {
      const guard = checkSensitiveContent(goalSummary);
      if (guard.blocked) {
        return {
          ok: false,
          error: `Sensitive content blocked (${guard.reasons.join("; ")}). Do not include unit, posting, or service number.`,
        };
      }
      const rank = profile?.rankGroup || "nco";
      const fallback: MentorRequest = {
        id: `mreq-${Date.now()}`,
        mentorId,
        mentorAlias,
        requesterRank: rank,
        goalSummary,
        createdAt: new Date().toISOString(),
        status: "Pending Review",
      };
      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "request_mentor",
            mentorId,
            mentorAlias,
            requesterRank: rank,
            goalSummary,
          }),
        });
        const data = await res.json();
        if (!res.ok) return { ok: false, error: data?.reasons?.join("; ") || "Request blocked" };
        if (Array.isArray(data.mentorRequests)) setMentorRequests(data.mentorRequests);
        return { ok: true };
      } catch {
        setMentorRequests((prev) => [fallback, ...prev]);
        return { ok: true };
      }
    },
    [profile?.rankGroup]
  );

  const signDignityPledge = useCallback(
    async (payload: {
      organization: string;
      sector: string;
      pledgedRoles: string[];
      minLeadershipBand: string;
    }) => {
      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "sign_dignity_pledge", ...payload }),
        });
        const data = await res.json();
        if (!res.ok) return { ok: false, error: data?.error || "Failed" };
        if (Array.isArray(data.employerPledges)) setEmployerPledges(data.employerPledges);
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error" };
      }
    },
    []
  );

  const exportAllData = useCallback(() => {
    const bundle = {
      exportedAt: new Date().toISOString(),
      notice: "HomeFront user-controlled export — contains no service number, unit, or deployment location.",
      profile,
      mentorRequests,
      outdatedReports,
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `homefront-data-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [mentorRequests, outdatedReports, profile]);

  const deleteAllData = useCallback(async () => {
    if (profile?.id) {
      await fetch(`/api/state?profileId=${encodeURIComponent(profile.id)}`, {
        method: "DELETE",
      }).catch(() => {});
    }
    persistLocalProfile(null);
    setMentorRequests([]);
  }, [persistLocalProfile, profile?.id]);

  return (
    <VeerContext.Provider
      value={{
        profile,
        locale,
        setLocale,
        largeText,
        setLargeText,
        talkToHumanOpen,
        setTalkToHumanOpen,
        veerAiOpen,
        setVeerAiOpen,
        outdatedReports,
        mentorRequests,
        employerPledges,
        switchDemoUser,
        saveProfile,
        toggleSavedCourse,
        toggleCompletedCourse,
        togglePathwayStep,
        updateKnowledgeAudit,
        logSevaHours,
        reportOutdated,
        requestMentor,
        signDignityPledge,
        exportAllData,
        deleteAllData,
        hydrated,
      }}
    >
      {children}
    </VeerContext.Provider>
  );
}

export function useVeer() {
  const ctx = useContext(VeerContext);
  if (!ctx) throw new Error("useVeer must be used inside VeerProvider");
  return ctx;
}
