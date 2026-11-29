// VeerSetu — Veer AI types and retrieval helpers
// All data is grounded in the app's verified seed data.

export type VeerAiMode =
  | "general"
  | "skill_translator"
  | "bridge_planner"
  | "course_recommender"
  | "business_coach"
  | "resume_writer"
  | "knowledge_refresh";

export interface TranslatedSkillDraft {
  militaryDuty: string;
  competency: string;
  roleFamily: string;
  confidence: number; // 50–100
}

export interface AiCitation {
  source: string;
  lastVerified: string;
  url?: string;
}

export interface VeerAiStructuredResponse {
  reply: string;
  providerUsed: "gemini" | "claude" | "offline-demo";
  mode: VeerAiMode;
  translatedSkills?: TranslatedSkillDraft[];
  recommendedCourseIds?: string[];
  resumeDraft?: string;
  citations: AiCitation[];
  suggestHumanMentor?: boolean;
  refusedOperational?: boolean;
}
