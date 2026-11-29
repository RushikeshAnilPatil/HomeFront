import { neon } from "@neondatabase/serverless";
import {
  DIGNITY_PLEDGE_EMPLOYERS,
  SEED_COMMUNITY_POSTS,
  SEED_MENTORS,
} from "@/data/community";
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

let schemaPromise: Promise<void> | null = null;

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return neon(url);
}

export async function ensureNeonSchema() {
  const sql = getSql();
  if (!sql) return null;

  if (!schemaPromise) {
    schemaPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS hf_users (
          id TEXT PRIMARY KEY,
          display_name TEXT NOT NULL,
          provider TEXT NOT NULL,
          identifier TEXT NOT NULL,
          signed_in_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS hf_profiles (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS hf_mentors (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS hf_community_posts (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          salutes INTEGER NOT NULL DEFAULT 1,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS hf_mentor_requests (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS hf_outdated_reports (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS hf_employer_pledges (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      // Seed initial employers if empty
      const empCount = await sql`SELECT COUNT(*)::int AS c FROM hf_employer_pledges`;
      if ((empCount[0]?.c ?? 0) === 0) {
        for (const emp of DIGNITY_PLEDGE_EMPLOYERS) {
          await sql`
            INSERT INTO hf_employer_pledges (id, data)
            VALUES (${emp.id}, ${JSON.stringify(emp)}::jsonb)
            ON CONFLICT (id) DO NOTHING
          `;
        }
      }

      // Seed initial community posts if empty
      const postCount = await sql`SELECT COUNT(*)::int AS c FROM hf_community_posts`;
      if ((postCount[0]?.c ?? 0) === 0) {
        for (const post of SEED_COMMUNITY_POSTS) {
          await sql`
            INSERT INTO hf_community_posts (id, data, salutes)
            VALUES (${post.id}, ${JSON.stringify(post)}::jsonb, ${post.salutes})
            ON CONFLICT (id) DO NOTHING
          `;
        }
      }

      // Seed initial mentors if empty
      const mentorCount = await sql`SELECT COUNT(*)::int AS c FROM hf_mentors`;
      if ((mentorCount[0]?.c ?? 0) === 0) {
        for (const m of SEED_MENTORS) {
          await sql`
            INSERT INTO hf_mentors (id, data)
            VALUES (${m.id}, ${JSON.stringify(m)}::jsonb)
            ON CONFLICT (id) DO NOTHING
          `;
        }
      }
    })();
  }

  await schemaPromise;
  return sql;
}

export async function dbGetAllState() {
  const sql = await ensureNeonSchema();
  if (!sql) return null;

  const [reports, requests, pledges, mentors, posts] = await Promise.all([
    sql`SELECT data FROM hf_outdated_reports ORDER BY created_at DESC LIMIT 100`,
    sql`SELECT data FROM hf_mentor_requests ORDER BY created_at DESC LIMIT 100`,
    sql`SELECT data FROM hf_employer_pledges ORDER BY created_at DESC LIMIT 100`,
    sql`SELECT data FROM hf_mentors ORDER BY created_at DESC LIMIT 200`,
    sql`SELECT data, salutes FROM hf_community_posts ORDER BY created_at DESC LIMIT 100`,
  ]);

  return {
    outdatedReports: reports.map((r) => r.data as OutdatedReport),
    mentorRequests: requests.map((r) => r.data as MentorRequest),
    employerPledges: pledges.map((r) => r.data as EmployerPledge),
    mentors: mentors.map((r) => r.data as MentorProfile),
    communityPosts: posts.map((r) => ({
      ...(r.data as CommunityPost),
      salutes: r.salutes as number,
    })),
  };
}

export async function dbUpsertUser(user: AuthUser) {
  const sql = await ensureNeonSchema();
  if (!sql) return false;
  await sql`
    INSERT INTO hf_users (id, display_name, provider, identifier, signed_in_at)
    VALUES (${user.id}, ${user.displayName}, ${user.provider}, ${user.identifier}, ${user.signedInAt})
    ON CONFLICT (id) DO UPDATE SET
      display_name = EXCLUDED.display_name,
      signed_in_at = EXCLUDED.signed_in_at
  `;
  return true;
}

export async function dbUpsertProfile(profile: VeteranProfile) {
  const sql = await ensureNeonSchema();
  if (!sql) return false;
  await sql`
    INSERT INTO hf_profiles (id, data, updated_at)
    VALUES (${profile.id}, ${JSON.stringify(profile)}::jsonb, NOW())
    ON CONFLICT (id) DO UPDATE SET
      data = EXCLUDED.data,
      updated_at = NOW()
  `;
  return true;
}

export async function dbDeleteProfile(profileId: string) {
  const sql = await ensureNeonSchema();
  if (!sql) return false;
  await sql`DELETE FROM hf_profiles WHERE id = ${profileId}`;
  return true;
}

export async function dbInsertMentor(mentor: MentorProfile) {
  const sql = await ensureNeonSchema();
  if (!sql) return null;
  await sql`
    INSERT INTO hf_mentors (id, data)
    VALUES (${mentor.id}, ${JSON.stringify(mentor)}::jsonb)
    ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
  `;
  const rows = await sql`SELECT data FROM hf_mentors ORDER BY created_at DESC LIMIT 200`;
  return rows.map((r) => r.data as MentorProfile);
}

export async function dbInsertCommunityPost(post: CommunityPost) {
  const sql = await ensureNeonSchema();
  if (!sql) return null;
  await sql`
    INSERT INTO hf_community_posts (id, data, salutes)
    VALUES (${post.id}, ${JSON.stringify(post)}::jsonb, ${post.salutes})
  `;
  const rows = await sql`SELECT data, salutes FROM hf_community_posts ORDER BY created_at DESC LIMIT 100`;
  return rows.map((r) => ({ ...(r.data as CommunityPost), salutes: r.salutes as number }));
}

export async function dbSalutePost(postId: string) {
  const sql = await ensureNeonSchema();
  if (!sql) return null;
  await sql`
    UPDATE hf_community_posts
    SET salutes = salutes + 1
    WHERE id = ${postId}
  `;
  const rows = await sql`SELECT data, salutes FROM hf_community_posts ORDER BY created_at DESC LIMIT 100`;
  return rows.map((r) => ({ ...(r.data as CommunityPost), salutes: r.salutes as number }));
}

export async function dbReplyToPost(postId: string, reply: CommunityReply) {
  const sql = await ensureNeonSchema();
  if (!sql) return null;
  const existing = await sql`SELECT data FROM hf_community_posts WHERE id = ${postId}`;
  if (existing[0]?.data) {
    const postData = existing[0].data as CommunityPost;
    const prevReplies = Array.isArray(postData.replies) ? postData.replies : [];
    const updatedPost: CommunityPost = {
      ...postData,
      replies: [...prevReplies, reply],
      repliesCount: (postData.repliesCount || 0) + 1,
    };
    await sql`
      UPDATE hf_community_posts
      SET data = ${JSON.stringify(updatedPost)}::jsonb
      WHERE id = ${postId}
    `;
  }
  const rows = await sql`SELECT data, salutes FROM hf_community_posts ORDER BY created_at DESC LIMIT 100`;
  return rows.map((r) => ({ ...(r.data as CommunityPost), salutes: r.salutes as number }));
}

export async function dbInsertOutdatedReport(report: OutdatedReport) {
  const sql = await ensureNeonSchema();
  if (!sql) return null;
  await sql`
    INSERT INTO hf_outdated_reports (id, data)
    VALUES (${report.id}, ${JSON.stringify(report)}::jsonb)
  `;
  const rows = await sql`SELECT data FROM hf_outdated_reports ORDER BY created_at DESC LIMIT 100`;
  return rows.map((r) => r.data as OutdatedReport);
}

export async function dbInsertMentorRequest(requestItem: MentorRequest) {
  const sql = await ensureNeonSchema();
  if (!sql) return null;
  await sql`
    INSERT INTO hf_mentor_requests (id, data)
    VALUES (${requestItem.id}, ${JSON.stringify(requestItem)}::jsonb)
  `;
  const rows = await sql`SELECT data FROM hf_mentor_requests ORDER BY created_at DESC LIMIT 100`;
  return rows.map((r) => r.data as MentorRequest);
}

export async function dbInsertEmployerPledge(pledge: EmployerPledge) {
  const sql = await ensureNeonSchema();
  if (!sql) return null;
  await sql`
    INSERT INTO hf_employer_pledges (id, data)
    VALUES (${pledge.id}, ${JSON.stringify(pledge)}::jsonb)
  `;
  const rows = await sql`SELECT data FROM hf_employer_pledges ORDER BY created_at DESC LIMIT 100`;
  return rows.map((r) => r.data as EmployerPledge);
}
