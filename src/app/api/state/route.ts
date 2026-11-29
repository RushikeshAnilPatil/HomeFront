import { NextRequest, NextResponse } from "next/server";
import { SEED_COMMUNITY_POSTS, SEED_MENTORS } from "@/data/community";
import { readDb, writeDb } from "@/lib/localDb";
import {
  dbDeleteProfile,
  dbGetAllState,
  dbInsertCommunityPost,
  dbInsertEmployerPledge,
  dbInsertMentor,
  dbInsertMentorRequest,
  dbInsertOutdatedReport,
  dbReplyToPost,
  dbSalutePost,
  dbUpsertProfile,
  dbUpsertUser,
} from "@/lib/neonDb";
import { checkSensitiveContent } from "@/lib/privacyGuard";
import {
  sbDeleteProfile,
  sbGetAllState,
  sbInsertCommunityPost,
  sbInsertEmployerPledge,
  sbInsertMentor,
  sbInsertMentorRequest,
  sbInsertOutdatedReport,
  sbReplyToPost,
  sbSalutePost,
  sbUpsertProfile,
  sbUpsertUser,
} from "@/lib/supabaseDb";
import {
  AuthUser,
  CommunityPost,
  CommunityReply,
  EmployerPledge,
  MentorProfile,
  MentorRequest,
  OutdatedReport,
  VeteranProfile,
} from "@/types/veersetu";

function hasSupabaseConfig() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}

export async function GET() {
  try {
    if (hasSupabaseConfig()) {
      const sbState = await sbGetAllState();
      if (sbState) {
        return NextResponse.json({
          ok: true,
          backend: "supabase",
          ...sbState,
        });
      }
    }

    const neonState = await dbGetAllState();
    if (neonState) {
      return NextResponse.json({
        ok: true,
        backend: "neon-postgres",
        ...neonState,
      });
    }

    const db = await readDb();
    return NextResponse.json({
      ok: true,
      backend: "local-json-fallback",
      outdatedReports: db.outdatedReports,
      mentorRequests: db.mentorRequests,
      employerPledges: db.employerPledges,
      mentors: SEED_MENTORS,
      communityPosts: SEED_COMMUNITY_POSTS,
    });
  } catch (err) {
    console.error("GET /api/state error:", err);
    return NextResponse.json({ ok: false, error: "Failed to load state" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const useSupabase = hasSupabaseConfig();
    const hasNeon = Boolean(process.env.DATABASE_URL);

    if (body.action === "save_user") {
      const user = body.user as AuthUser;
      const guard = checkSensitiveContent(`${user.displayName} ${user.identifier}`);
      if (guard.blocked) {
        return NextResponse.json(
          { ok: false, blockedByPrivacyGuard: true, reasons: guard.reasons },
          { status: 400 }
        );
      }
      if (useSupabase) {
        await sbUpsertUser(user);
      } else if (hasNeon) {
        await dbUpsertUser(user);
      }
      return NextResponse.json({ ok: true, user });
    }

    if (body.action === "save_profile") {
      const profile = body.profile as VeteranProfile;
      const textToScan = [
        profile.displayName,
        profile.draftBio || "",
        ...(profile.certifications || []),
        ...(profile.interests || []),
      ].join(" ");
      const guard = checkSensitiveContent(textToScan);
      if (guard.blocked) {
        return NextResponse.json(
          {
            ok: false,
            blockedByPrivacyGuard: true,
            reasons: guard.reasons,
            matchedTerms: guard.matchedTerms,
          },
          { status: 400 }
        );
      }

      const updated = { ...profile, updatedAt: new Date().toISOString() };
      if (useSupabase) {
        await sbUpsertProfile(updated);
      } else if (hasNeon) {
        await dbUpsertProfile(updated);
      } else {
        const db = await readDb();
        db.profiles[profile.id] = updated;
        await writeDb(db);
      }
      return NextResponse.json({ ok: true, profile: updated });
    }

    if (body.action === "register_mentor") {
      const mentor = body.mentor as MentorProfile;
      const textToScan = [
        mentor.alias,
        mentor.targetRoleFamily,
        mentor.businessFocus || "",
        ...(mentor.topics || []).map((t) => t.en),
      ].join(" ");
      const guard = checkSensitiveContent(textToScan);
      if (guard.blocked) {
        return NextResponse.json(
          { ok: false, blockedByPrivacyGuard: true, reasons: guard.reasons },
          { status: 400 }
        );
      }

      if (useSupabase) {
        const mentors = await sbInsertMentor(mentor);
        return NextResponse.json({ ok: true, mentor, mentors });
      }
      if (hasNeon) {
        const mentors = await dbInsertMentor(mentor);
        return NextResponse.json({ ok: true, mentor, mentors });
      }
      return NextResponse.json({ ok: true, mentor });
    }

    if (body.action === "create_community_post") {
      const post = body.post as CommunityPost;
      const guard = checkSensitiveContent(`${post.authorAlias} ${post.title} ${post.body}`);
      if (guard.blocked) {
        return NextResponse.json(
          { ok: false, blockedByPrivacyGuard: true, reasons: guard.reasons },
          { status: 400 }
        );
      }

      if (useSupabase) {
        const communityPosts = await sbInsertCommunityPost(post);
        return NextResponse.json({ ok: true, post, communityPosts });
      }
      if (hasNeon) {
        const communityPosts = await dbInsertCommunityPost(post);
        return NextResponse.json({ ok: true, post, communityPosts });
      }
      return NextResponse.json({ ok: true, post });
    }

    if (body.action === "salute_post") {
      const postId = String(body.postId || "");
      if (useSupabase && postId) {
        const communityPosts = await sbSalutePost(postId);
        return NextResponse.json({ ok: true, communityPosts });
      }
      if (hasNeon && postId) {
        const communityPosts = await dbSalutePost(postId);
        return NextResponse.json({ ok: true, communityPosts });
      }
      return NextResponse.json({ ok: true });
    }

    if (body.action === "reply_to_post") {
      const postId = String(body.postId || "");
      const reply = body.reply as CommunityReply;
      const guard = checkSensitiveContent(`${reply.authorAlias} ${reply.body}`);
      if (guard.blocked) {
        return NextResponse.json(
          { ok: false, blockedByPrivacyGuard: true, reasons: guard.reasons },
          { status: 400 }
        );
      }
      if (useSupabase && postId) {
        const communityPosts = await sbReplyToPost(postId, reply);
        return NextResponse.json({ ok: true, communityPosts });
      }
      if (hasNeon && postId) {
        const communityPosts = await dbReplyToPost(postId, reply);
        return NextResponse.json({ ok: true, communityPosts });
      }
      return NextResponse.json({ ok: true, reply });
    }

    if (body.action === "report_outdated") {
      const guard = checkSensitiveContent(String(body.reason || ""));
      if (guard.blocked) {
        return NextResponse.json(
          { ok: false, blockedByPrivacyGuard: true, reasons: guard.reasons },
          { status: 400 }
        );
      }
      const report: OutdatedReport = {
        id: `rep-${Date.now()}`,
        itemType: body.itemType,
        itemId: body.itemId,
        reason: String(body.reason || "Marked outdated by user"),
        createdAt: new Date().toISOString(),
      };
      if (useSupabase) {
        const outdatedReports = await sbInsertOutdatedReport(report);
        return NextResponse.json({ ok: true, report, outdatedReports });
      }
      if (hasNeon) {
        const outdatedReports = await dbInsertOutdatedReport(report);
        return NextResponse.json({ ok: true, report, outdatedReports });
      }
      const db = await readDb();
      db.outdatedReports.unshift(report);
      await writeDb(db);
      return NextResponse.json({ ok: true, report, outdatedReports: db.outdatedReports });
    }

    if (body.action === "request_mentor") {
      const guard = checkSensitiveContent(String(body.goalSummary || ""));
      if (guard.blocked) {
        return NextResponse.json(
          { ok: false, blockedByPrivacyGuard: true, reasons: guard.reasons },
          { status: 400 }
        );
      }
      const requestItem: MentorRequest = {
        id: `mreq-${Date.now()}`,
        mentorId: String(body.mentorId),
        mentorAlias: String(body.mentorAlias),
        requesterRank: body.requesterRank,
        goalSummary: String(body.goalSummary),
        createdAt: new Date().toISOString(),
        status: "Pending Review",
      };
      if (useSupabase) {
        const mentorRequests = await sbInsertMentorRequest(requestItem);
        return NextResponse.json({ ok: true, request: requestItem, mentorRequests });
      }
      if (hasNeon) {
        const mentorRequests = await dbInsertMentorRequest(requestItem);
        return NextResponse.json({ ok: true, request: requestItem, mentorRequests });
      }
      const db = await readDb();
      db.mentorRequests.unshift(requestItem);
      await writeDb(db);
      return NextResponse.json({ ok: true, request: requestItem, mentorRequests: db.mentorRequests });
    }

    if (body.action === "sign_dignity_pledge") {
      const pledge: EmployerPledge = {
        id: `emp-${Date.now()}`,
        organization: String(body.organization || "").trim(),
        sector: String(body.sector || "").trim(),
        pledgedRoles: Array.isArray(body.pledgedRoles) ? body.pledgedRoles : [],
        minLeadershipBand: String(body.minLeadershipBand || "Supervisor"),
        signedDate: new Date().toISOString().slice(0, 10),
        dignityPledgeVerified: true,
      };
      if (!pledge.organization || !pledge.sector) {
        return NextResponse.json({ ok: false, error: "Organization and sector required" }, { status: 400 });
      }
      if (useSupabase) {
        const employerPledges = await sbInsertEmployerPledge(pledge);
        return NextResponse.json({ ok: true, pledge, employerPledges });
      }
      if (hasNeon) {
        const employerPledges = await dbInsertEmployerPledge(pledge);
        return NextResponse.json({ ok: true, pledge, employerPledges });
      }
      const db = await readDb();
      db.employerPledges.unshift(pledge);
      await writeDb(db);
      return NextResponse.json({ ok: true, pledge, employerPledges: db.employerPledges });
    }

    return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
  } catch (err) {
    console.error("POST /api/state error:", err);
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const profileId = req.nextUrl.searchParams.get("profileId");
    if (profileId) {
      if (hasSupabaseConfig()) {
        await sbDeleteProfile(profileId);
      } else if (process.env.DATABASE_URL) {
        await dbDeleteProfile(profileId);
      } else {
        const db = await readDb();
        if (db.profiles[profileId] && !db.profiles[profileId].isDemoUser) {
          delete db.profiles[profileId];
          await writeDb(db);
        }
      }
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to delete" }, { status: 500 });
  }
}
