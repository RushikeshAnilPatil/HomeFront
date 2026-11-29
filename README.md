# VeerSetu — *"A bridge for those who bridged us"*

> **Pune Hacks by Nerds Room | Problem Statement PS-08: SecondMission**  
> **Team:** SentinelSolo | **Author:** Rushikesh Anil Patil

VeerSetu is a free, mobile-first, rank-aware second-career, entrepreneurship, and community-service (*Seva*) platform for retired Indian defence personnel (**NCOs, JCOs, and Officers**).

> **Important Verification Notice:** All seeded courses, funding schemes, pathways, employer pledges, and helpline contacts in this prototype are **sample reference data**. Always verify eligibility, fees, and policy dates directly on official government portals (DGR, Skill India Digital, NSDC, SWAYAM, MSME/Udyam, KVIC, KSB) before enrolling or applying.

---

## Key Features Implemented

1. **Rank-Aware Tracks & Dignity Guard**
   - **NCO Track ("Leader, Not Guard"):** Maps section, storekeeping, and fleet leadership to Warehouse Supervisors, Safety & Fire Officers, Security Ops Management, Drone/GIS, EV Trades, and Skill Trainers.
   - **JCO Track ("Experience Is the Asset"):** Focuses on roles where seniority is the qualification (NSDC Trainer/Assessor, NCC & School Instructor, Disaster/Civil-Defence Trainer, FPO/Cooperative Manager) + short part-time regional-language bridge courses.
   - **Officer Track ("Refresh & Return"):** Includes an interactive **5-Pillar Knowledge-Gap Audit** (Digital Tools, AI Basics, Finance & Compliance, Modern Management, Governance) generating a dynamic Refresher Plan + Reverse Mentoring match.
   - **Dignity Guard:** Ranks suggestions by skill fit and leadership level; lower-level roles are hidden by default and require explicit opt-in with a clear label.

2. **Privacy-by-Design & Sensitive-Content Guard**
   - Never asks for service number, unit name, posting, or deployment location.
   - Real-time client + server-side **Sensitive-Content Guard** (`src/lib/privacyGuard.ts`) blocks saving/sending unit names, APO/FPO addresses, operations, or classified terms.
   - User-controlled visibility (`private`, `mentors`, `employers`), JSON **Export**, **Delete All Data**, and a plain-language **Family View**.
   - Persistent **"Talk to a human"** modal with sample DGR / KSB / Peer Volunteer references.

3. **Pathways Guide, 25 Bridge Courses & Udyam Business Guide**
   - **Pathways (`/pathways`):** Rank-specific timelines with official sources, `lastVerified` dates, checklist toggles, and a working **"Report outdated"** flow.
   - **Bridge Courses (`/courses`):** 25 sample courses across 13 domains, filterable by rank, domain, duration, mode, language (`EN/HI/MR`), cost, and NSQF level, with a saved **Learning Plan** view.
   - **Udyam Business Guide (`/business-guide`):** 10 veteran-friendly ideas, validation checklist, structure selector, Udyam/GST steps, 5 funding schemes (MUDRA, PMEGP, DGR, CGTMSE, Stand-Up India), interactive **Cash-Flow & Break-Even Calculator**, First-90-Days plan, and an explicit *"No guarantee of income"* disclaimer.

4. **Two-Way Bridge & Partner Dashboard**
   - **Mentors & Seva Circle (`/mentors`):** Opt-in mentor matching (by role family & stage, never unit/location), student leadership <-> reverse tech mentoring, non-monetary **Seva Hours**, badges, certificate view, and safeguarding/reporting rules.
   - **Partner Dashboard (`/partner`):** Anonymised aggregate metrics enforcing a strict **k-anonymity threshold (cohorts `< 10` are hidden)** + Dignity Pledge employer verification.

5. **Veer AI (Server-Side Route + Grounded Offline Demo Mode)**
   - Floating chat on every page in **English, Hindi (`हिं`), and Marathi (`मरा`)** with Web Speech API voice input & TTS where supported.
   - Modes: Skill Translator (editable confidence %), Bridge Planner, Course Finder, Udyam Coach, Bio/Resume Writer (review before saving), and Officer Knowledge-Refresh Coach.
   - Grounded retrieval over VeerSetu's verified datasets (`src/lib/veerAiRetrieval.ts`), refusing operational/classified queries and recommending human mentors for out-of-scope legal/financial/medical questions.

6. **Accessibility & PWA**
   - Light grey paper texture (`#EDEDED`–`#F3F3F3`), **Geo** display headings, **Open Sans** body, B&W halftone collage SVG, WCAG AA focus outlines, **Large Text** toggle, and PWA offline caching (`public/sw.js`).

---

## Local Setup

```bash
npm install
cp .env.example .env.local   # optional: runs cleanly without keys in Offline Demo Mode
npm run dev
```

Open `http://localhost:3000`.

### Environment Variables (`.env.local`)

| Variable | Required? | Purpose |
| --- | --- | --- |
| `VEER_AI_PROVIDER` | Optional | `gemini` or `claude` (falls back to Offline Demo Mode if unset) |
| `GEMINI_API_KEY` | Optional | Google Gemini API key (read server-side only in `/api/veer-ai`) |
| `ANTHROPIC_API_KEY` | Optional | Anthropic Claude API key (read server-side only in `/api/veer-ai`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL (falls back to `.data/veersetu-db.json` + localStorage) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional | Supabase anonymous key (`supabase/schema.sql` contains RLS tables) |

### Demo Accounts (One-Click on Landing Page)
- **NCO Demo:** Hav. Rajveer Deshmukh (Retd.) — Logistics, age 38, 17 yrs service
- **JCO Demo:** Sub. Maj. Harpreet Singh (Retd.) — Training, age 48, 28 yrs service
- **Officer Demo:** Col. Ananya Sharma (Retd.) — Command, age 52, 24 yrs service
