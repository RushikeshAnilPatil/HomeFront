"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  DEMO_PROFILES,
  DIGNITY_PLEDGE_EMPLOYERS,
  SEED_COMMUNITY_POSTS,
  SEED_MENTORS,
} from "@/data/community";
import { checkSensitiveContent } from "@/lib/privacyGuard";
import {
  AuthUser,
  CommunityPost,
  CommunityReply,
  EmployerPledge,
  KnowledgeAuditScores,
  Locale,
  MentorProfile,
  MentorRequest,
  OutdatedReport,
  RankGroup,
  VeteranProfile,
} from "@/types/veersetu";

interface VeerContextValue {
  profile: VeteranProfile | null;
  authUser: AuthUser | null;
  customMentors: MentorProfile[];
  allMentorsFromDb: MentorProfile[];
  communityPosts: CommunityPost[];
  dbBackend: string;
  createCommunityPost: (payload: {
    circleId: string;
    title: string;
    body: string;
    authorAlias?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  replyToCommunityPost: (
    postId: string,
    body: string,
    authorAlias?: string
  ) => Promise<{ ok: boolean; error?: string }>;
  refreshCommunity: () => Promise<void>;
  saluteCommunityPost: (postId: string) => Promise<void>;
  signInWithMobile: (phone: string, displayName?: string) => void;
  signInWithGoogle: (email: string, displayName?: string) => void;
  signOut: () => void;
  registerMentor: (payload: {
    alias: string;
    mentorType: MentorProfile["mentorType"];
    rankBackground: RankGroup;
    targetRoleFamily: string;
    businessFocus?: string;
    languages: Locale[];
    topicText: string;
  }) => Promise<{ ok: boolean; error?: string }>;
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
const LS_AUTH_USER_KEY = "homefront_auth_user_v1";
const LS_CUSTOM_MENTORS_KEY = "homefront_custom_mentors_v1";

export function VeerProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<VeteranProfile | null>(null);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [customMentors, setCustomMentors] = useState<MentorProfile[]>([]);
  const [allMentorsFromDb, setAllMentorsFromDb] = useState<MentorProfile[]>(SEED_MENTORS);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(SEED_COMMUNITY_POSTS);
  const [dbBackend, setDbBackend] = useState<string>("loading");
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
      if (savedLocale && ["en", "hi", "mr", "ta", "te", "kn", "bn", "pa"].includes(savedLocale)) {
        setLocaleState(savedLocale);
      }
      const savedAuth = localStorage.getItem(LS_AUTH_USER_KEY);
      if (savedAuth) {
        setAuthUser(JSON.parse(savedAuth) as AuthUser);
      }
      const savedMentors = localStorage.getItem(LS_CUSTOM_MENTORS_KEY);
      if (savedMentors) {
        setCustomMentors(JSON.parse(savedMentors) as MentorProfile[]);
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
          if (data.backend) setDbBackend(String(data.backend));
          if (Array.isArray(data.outdatedReports)) setOutdatedReports(data.outdatedReports);
          if (Array.isArray(data.mentorRequests)) setMentorRequests(data.mentorRequests);
          if (Array.isArray(data.employerPledges)) setEmployerPledges(data.employerPledges);
          if (Array.isArray(data.mentors) && data.mentors.length > 0) setAllMentorsFromDb(data.mentors);
          if (Array.isArray(data.communityPosts) && data.communityPosts.length > 0) {
            setCommunityPosts(data.communityPosts);
          }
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
      notice: "VeerSeva user-controlled export — contains no service number, unit, or deployment location.",
      profile,
      mentorRequests,
      outdatedReports,
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `veerseva-data-export-${new Date().toISOString().slice(0, 10)}.json`;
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

  const signInWithMobile = useCallback((phone: string, displayName?: string) => {
    const clean = phone.replace(/\D/g, "").slice(-10);
    const masked = clean.length === 10 ? `+91 ${clean.slice(0, 2)}XXXXXX${clean.slice(-2)}` : phone;
    const user: AuthUser = {
      id: `auth-mob-${clean || Date.now()}`,
      displayName: displayName?.trim() || "Veteran Member",
      provider: "mobile_otp",
      identifier: masked,
      signedInAt: new Date().toISOString(),
    };
    setAuthUser(user);
    try {
      localStorage.setItem(LS_AUTH_USER_KEY, JSON.stringify(user));
    } catch {
      // ignore
    }
    fetch("/api/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "save_user", user }),
    }).catch(() => {});
  }, []);

  const signInWithGoogle = useCallback((email: string, displayName?: string) => {
    const user: AuthUser = {
      id: `auth-goog-${email.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
      displayName: displayName?.trim() || email.split("@")[0] || "Veteran Member",
      provider: "google",
      identifier: email,
      signedInAt: new Date().toISOString(),
    };
    setAuthUser(user);
    try {
      localStorage.setItem(LS_AUTH_USER_KEY, JSON.stringify(user));
    } catch {
      // ignore
    }
    fetch("/api/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "save_user", user }),
    }).catch(() => {});
  }, []);

  const signOut = useCallback(() => {
    setAuthUser(null);
    try {
      localStorage.removeItem(LS_AUTH_USER_KEY);
    } catch {
      // ignore
    }
  }, []);

  const registerMentor = useCallback(
    async (payload: {
      alias: string;
      mentorType: MentorProfile["mentorType"];
      rankBackground: RankGroup;
      targetRoleFamily: string;
      businessFocus?: string;
      languages: Locale[];
      topicText: string;
    }) => {
      if (!authUser) {
        return { ok: false, error: "Please sign in with Mobile OTP or Google first to register as a mentor." };
      }
      const guardAlias = checkSensitiveContent(payload.alias);
      const guardTopic = checkSensitiveContent(payload.topicText);
      const guardFocus = payload.businessFocus ? checkSensitiveContent(payload.businessFocus) : { blocked: false, reasons: [] };
      if (guardAlias.blocked || guardTopic.blocked || guardFocus.blocked) {
        const reasons = [...guardAlias.reasons, ...guardTopic.reasons, ...guardFocus.reasons];
        return {
          ok: false,
          error: `Privacy Guard blocked registration: ${reasons.join("; ")}. Never mention unit names, postings, or service numbers.`,
        };
      }

      const newMentor: MentorProfile = {
        id: `mtr-user-${Date.now()}`,
        alias: payload.alias.trim(),
        mentorType: payload.mentorType,
        rankBackground: payload.rankBackground,
        targetRoleFamily: payload.targetRoleFamily.trim(),
        businessFocus: payload.businessFocus?.trim() || undefined,
        transitionStage: "Established 2+ yrs",
        languages: payload.languages.length > 0 ? payload.languages : ["en"],
        topics: [
          {
            en: payload.topicText.trim(),
            hi: payload.topicText.trim(),
            mr: payload.topicText.trim(),
          },
        ],
        sevaHoursContributed: 0,
        verifiedBridgeMember: true,
        isUserRegistered: true,
      };

      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "register_mentor", mentor: newMentor }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data?.reasons?.join("; ") || "Blocked by privacy guard" };
        }
        if (Array.isArray(data.mentors)) {
          setAllMentorsFromDb(data.mentors);
        } else {
          setAllMentorsFromDb((prev) => [newMentor, ...prev]);
        }
      } catch {
        setAllMentorsFromDb((prev) => [newMentor, ...prev]);
      }

      setCustomMentors((prev) => {
        const next = [newMentor, ...prev];
        try {
          localStorage.setItem(LS_CUSTOM_MENTORS_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      return { ok: true };
    },
    [authUser]
  );

  const createCommunityPost = useCallback(
    async (payload: { circleId: string; title: string; body: string; authorAlias?: string }) => {
      const alias =
        payload.authorAlias?.trim() ||
        profile?.displayName ||
        authUser?.displayName ||
        "Veteran Member";
      const guard = checkSensitiveContent(`${alias} ${payload.title} ${payload.body}`);
      if (guard.blocked) {
        return {
          ok: false,
          error: `Privacy Guard blocked posting: ${guard.reasons.join("; ")}. Never mention unit names, postings, or service numbers.`,
        };
      }
      const post: CommunityPost = {
        id: `post-${Date.now()}`,
        circleId: payload.circleId,
        authorAlias: alias,
        rankGroup: profile?.rankGroup || "nco",
        title: payload.title.trim(),
        body: payload.body.trim(),
        salutes: 1,
        repliesCount: 0,
        replies: [],
        createdAt: "Just now",
      };
      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "create_community_post", post }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data?.reasons?.join("; ") || "Blocked by privacy guard" };
        }
        if (Array.isArray(data.communityPosts)) {
          setCommunityPosts(data.communityPosts);
        } else {
          setCommunityPosts((prev) => [post, ...prev]);
        }
      } catch {
        setCommunityPosts((prev) => [post, ...prev]);
      }
      return { ok: true };
    },
    [authUser?.displayName, profile?.displayName, profile?.rankGroup]
  );

  const replyToCommunityPost = useCallback(
    async (postId: string, body: string, authorAlias?: string) => {
      const alias =
        authorAlias?.trim() ||
        profile?.displayName ||
        authUser?.displayName ||
        "Veteran Member";
      const guard = checkSensitiveContent(`${alias} ${body}`);
      if (guard.blocked) {
        return {
          ok: false,
          error: `Privacy Guard blocked reply: ${guard.reasons.join("; ")}. Never mention unit names, postings, or service numbers.`,
        };
      }
      const reply: CommunityReply = {
        id: `rep-${Date.now()}`,
        authorAlias: alias,
        rankGroup: profile?.rankGroup || "nco",
        body: body.trim(),
        createdAt: "Just now",
      };
      try {
        const res = await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "reply_to_post", postId, reply }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data?.reasons?.join("; ") || "Blocked by privacy guard" };
        }
        if (Array.isArray(data.communityPosts)) {
          setCommunityPosts(data.communityPosts);
        } else {
          setCommunityPosts((prev) =>
            prev.map((p) =>
              p.id === postId
                ? {
                    ...p,
                    replies: [...(p.replies || []), reply],
                    repliesCount: (p.repliesCount || 0) + 1,
                  }
                : p
            )
          );
        }
      } catch {
        setCommunityPosts((prev) =>
          prev.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  replies: [...(p.replies || []), reply],
                  repliesCount: (p.repliesCount || 0) + 1,
                }
              : p
          )
        );
      }
      return { ok: true };
    },
    [authUser?.displayName, profile?.displayName, profile?.rankGroup]
  );

  const refreshCommunity = useCallback(async () => {
    try {
      const res = await fetch("/api/state");
      if (!res.ok) return;
      const data = await res.json();
      if (data?.ok && Array.isArray(data.communityPosts)) {
        setCommunityPosts(data.communityPosts);
      }
    } catch {
      // ignore
    }
  }, []);

  const saluteCommunityPost = useCallback(async (postId: string) => {
    setCommunityPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, salutes: p.salutes + 1 } : p))
    );
    try {
      const res = await fetch("/api/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "salute_post", postId }),
      });
      const data = await res.json();
      if (res.ok && Array.isArray(data.communityPosts)) {
        setCommunityPosts(data.communityPosts);
      }
    } catch {
      // keep optimistic update
    }
  }, []);

  return (
    <VeerContext.Provider
      value={{
        profile,
        authUser,
        customMentors,
        allMentorsFromDb,
        communityPosts,
        dbBackend,
        createCommunityPost,
        replyToCommunityPost,
        refreshCommunity,
        saluteCommunityPost,
        signInWithMobile,
        signInWithGoogle,
        signOut,
        registerMentor,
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
