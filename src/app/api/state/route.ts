import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/localDb";
import { checkSensitiveContent } from "@/lib/privacyGuard";
import { EmployerPledge, MentorRequest, OutdatedReport, VeteranProfile } from "@/types/veersetu";

export async function GET() {
  try {
    const db = await readDb();
    return NextResponse.json({
      ok: true,
      backend: process.env.NEXT_PUBLIC_SUPABASE_URL ? "supabase-configured+local" : "local-json-fallback",
      outdatedReports: db.outdatedReports,
      mentorRequests: db.mentorRequests,
      employerPledges: db.employerPledges,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to load state" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const db = await readDb();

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
      db.profiles[profile.id] = { ...profile, updatedAt: new Date().toISOString() };
      await writeDb(db);
      return NextResponse.json({ ok: true, profile: db.profiles[profile.id] });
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
      db.employerPledges.unshift(pledge);
      await writeDb(db);
      return NextResponse.json({ ok: true, pledge, employerPledges: db.employerPledges });
    }

    return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const profileId = req.nextUrl.searchParams.get("profileId");
    const db = await readDb();
    if (profileId && db.profiles[profileId] && !db.profiles[profileId].isDemoUser) {
      delete db.profiles[profileId];
      await writeDb(db);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to delete" }, { status: 500 });
  }
}
