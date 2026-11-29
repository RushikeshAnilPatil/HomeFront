export type RankGroup = "nco" | "jco" | "officer";
export type Locale = "en" | "hi" | "mr" | "ta" | "te" | "kn" | "bn" | "pa";
export type VisibilityMode = "private" | "mentors" | "employers";

export interface LocalizedText {
  en: string;
  hi: string;
  mr: string;
  ta?: string;
  te?: string;
  kn?: string;
  bn?: string;
  pa?: string;
}

export type ServiceFunction =
  | "logistics"
  | "communications"
  | "technical"
  | "medical"
  | "admin"
  | "training"
  | "command";

export interface KnowledgeAuditScores {
  digitalTools: number; // 1-5
  aiBasics: number;
  financeCompliance: number;
  modernManagement: number;
  governance: number;
}

export interface VeteranProfile {
  id: string;
  displayName: string;
  rankGroup: RankGroup;
  ageAtExit: number;
  yearsOfService: number;
  serviceFunction: ServiceFunction;
  certifications: string[];
  interests: string[];
  preferredLanguage: Locale;
  visibility: VisibilityMode;
  familyViewEnabled: boolean;
  includeLowerLevelOptIn: boolean;
  savedCourseIds: string[];
  completedCourseIds: string[];
  completedPathwayStepIds: string[];
  sevaHoursLogged: number;
  knowledgeAudit?: KnowledgeAuditScores;
  draftBio?: string;
  translatedSkills?: {
    competency: string;
    roleFamily: string;
    confidence: number;
  }[];
  onboardingComplete: boolean;
  isDemoUser?: boolean;
  updatedAt: string;
}

export interface PathwayStep {
  id: string;
  category:
    | "reskilling"
    | "certification"
    | "employment"
    | "entrepreneurship"
    | "community";
  timelineWindow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  actionChecklist: LocalizedText[];
  source: string;
  sourceUrl: string;
  lastVerified: string;
}

export interface RankPathway {
  rankGroup: RankGroup;
  tagline: LocalizedText;
  summary: LocalizedText;
  targetRoles: {
    id: string;
    title: LocalizedText;
    roleFamily: string;
    skillFitScore: number;
    leadershipLevel: "Supervisor" | "Manager" | "Senior Advisor" | "Entry (Opt-in)";
    isLowerLevel?: boolean;
    dignityNote: LocalizedText;
  }[];
  steps: PathwayStep[];
}

export type CourseDomain =
  | "logistics"
  | "safety_fire"
  | "security_mgmt"
  | "drone_gis"
  | "ev_technical"
  | "trainer_assessor"
  | "agri_fpo"
  | "digital_literacy"
  | "ai_basics"
  | "gst_compliance"
  | "project_mgmt"
  | "cyber_hygiene"
  | "entrepreneurship";

export interface CourseItem {
  id: string;
  title: LocalizedText;
  provider: string;
  domain: CourseDomain;
  rankGroups: RankGroup[];
  duration: LocalizedText;
  durationWeeks: number;
  mode: "Online" | "Hybrid" | "Part-time Regional" | "In-person";
  languages: Locale[];
  costType: "Free" | "Subsidised" | "Paid";
  costLabel: LocalizedText;
  nsqfLevel: number;
  description: LocalizedText;
  officialUrl: string;
  source: string;
  lastVerified: string;
  isSampleData: true;
}

export interface BusinessIdea {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  bestForRanks: RankGroup[];
  typicalCapitalRange: string;
  validationQuestions: LocalizedText[];
  suggestedStructure: string;
  first90Days: LocalizedText[];
  defaultUnitPrice: number;
  defaultVariableCost: number;
  defaultMonthlyFixed: number;
  defaultStartupCapex: number;
}

export interface FundingScheme {
  id: string;
  name: LocalizedText;
  agency: string;
  maxSupport: string;
  eligibilitySummary: LocalizedText;
  officialUrl: string;
  source: string;
  lastVerified: string;
}

export interface AuthUser {
  id: string;
  displayName: string;
  provider: "mobile_otp" | "google";
  identifier: string;
  signedInAt: string;
}

export interface MentorProfile {
  id: string;
  alias: string;
  mentorType:
    | "veteran_to_veteran"
    | "business_mentor"
    | "finance_mentor"
    | "mental_health_mentor"
    | "course_mentor"
    | "veteran_to_student"
    | "student_to_veteran";
  rankBackground?: RankGroup;
  targetRoleFamily: string;
  businessFocus?: string;
  yearsInBusiness?: number;
  transitionStage: "Pre-exit / 0-6m" | "6-18m Transition" | "Established 2+ yrs" | "Reverse Tech Mentor";
  languages: Locale[];
  topics: LocalizedText[];
  sevaHoursContributed: number;
  verifiedBridgeMember: boolean;
  isUserRegistered?: boolean;
}

export interface CommunityCircle {
  id: string;
  name: LocalizedText;
  focus: LocalizedText;
  memberCount: number;
  meetingCadence: string;
  rankFriendly: RankGroup[];
}

export interface CommunityReply {
  id: string;
  authorAlias: string;
  rankGroup: RankGroup;
  body: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  circleId: string;
  authorAlias: string;
  rankGroup: RankGroup;
  title: string;
  body: string;
  salutes: number;
  repliesCount: number;
  replies?: CommunityReply[];
  createdAt: string;
}

export interface TrustedPortal {
  id: string;
  name: string;
  category: "Defence & Welfare" | "Reskilling & Jobs" | "Business & Finance" | "Mental Health" | "Creator & Support";
  url: string;
  contact: string;
  description: LocalizedText;
  lastVerified: string;
}

export interface EmployerPledge {
  id: string;
  organization: string;
  sector: string;
  pledgedRoles: string[];
  minLeadershipBand: string;
  signedDate: string;
  dignityPledgeVerified: boolean;
}

export interface OutdatedReport {
  id: string;
  itemType: "pathway" | "course" | "scheme" | "mentor_concern";
  itemId: string;
  reason: string;
  createdAt: string;
}

export interface MentorRequest {
  id: string;
  mentorId: string;
  mentorAlias: string;
  requesterRank: RankGroup;
  goalSummary: string;
  createdAt: string;
  status: "Pending Review" | "Matched";
}

export interface PartnerCohortMetric {
  cohortLabel: string;
  rankGroup: RankGroup;
  cohortSize: number;
  coursesCompleted: number;
  mentorSessions: number;
  avgPathwayProgressPct: number;
  voluntaryMatchedPlacements: number;
}
