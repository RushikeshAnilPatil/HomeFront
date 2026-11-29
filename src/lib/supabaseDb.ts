import { createClient, SupabaseClient } from "@supabase/supabase-js";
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

export function getSupabaseServer(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function seedIfEmpty(sb: SupabaseClient) {
  const [{ count: empCount }, { count: postCount }, { count: mentorCount }] =
    await Promise.all([
      sb.from("hf_employer_pledges").select("id", { count: "exact", head: true }),
      sb.from("hf_community_posts").select("id", { count: "exact", head: true }),
      sb.from("hf_mentors").select("id", { count: "exact", head: true }),
    ]);

  if ((empCount ?? 0) === 0) {
    await sb
      .from("hf_employer_pledges")
      .upsert(DIGNITY_PLEDGE_EMPLOYERS.map((e) => ({ id: e.id, data: e })));
  }
  if ((postCount ?? 0) === 0) {
    await sb
      .from("hf_community_posts")
      .upsert(SEED_COMMUNITY_POSTS.map((p) => ({ id: p.id, data: p, salutes: p.salutes })));
  }
  if ((mentorCount ?? 0) === 0) {
    await sb
      .from("hf_mentors")
      .upsert(SEED_MENTORS.map((m) => ({ id: m.id, data: m })));
  }
}

export async function sbGetAllState() {
  const sb = getSupabaseServer();
  if (!sb) return null;

  await seedIfEmpty(sb);

  const [reportsRes, requestsRes, pledgesRes, mentorsRes, postsRes] = await Promise.all([
    sb.from("hf_outdated_reports").select("data").order("created_at", { ascending: false }).limit(100),
    sb.from("hf_mentor_requests").select("data").order("created_at", { ascending: false }).limit(100),
    sb.from("hf_employer_pledges").select("data").order("created_at", { ascending: false }).limit(100),
    sb.from("hf_mentors").select("data").order("created_at", { ascending: false }).limit(200),
    sb.from("hf_community_posts").select("data, salutes").order("created_at", { ascending: false }).limit(100),
  ]);

  return {
    outdatedReports: (reportsRes.data || []).map((r) => r.data as OutdatedReport),
    mentorRequests: (requestsRes.data || []).map((r) => r.data as MentorRequest),
    employerPledges: (pledgesRes.data || []).map((r) => r.data as EmployerPledge),
    mentors: (mentorsRes.data || []).map((r) => r.data as MentorProfile),
    communityPosts: (postsRes.data || []).map((r) => ({
      ...(r.data as CommunityPost),
      salutes: r.salutes as number,
    })),
  };
}

export async function sbUpsertUser(user: AuthUser) {
  const sb = getSupabaseServer();
  if (!sb) return false;
  await sb.from("hf_users").upsert({
    id: user.id,
    display_name: user.displayName,
    provider: user.provider,
    identifier: user.identifier,
    signed_in_at: user.signedInAt,
  });
  return true;
}

export async function sbUpsertProfile(profile: VeteranProfile) {
  const sb = getSupabaseServer();
  if (!sb) return false;
  await sb.from("hf_profiles").upsert({
    id: profile.id,
    data: profile,
    updated_at: new Date().toISOString(),
  });
  return true;
}

export async function sbDeleteProfile(profileId: string) {
  const sb = getSupabaseServer();
  if (!sb) return false;
  await sb.from("hf_profiles").delete().eq("id", profileId);
  return true;
}

export async function sbInsertMentor(mentor: MentorProfile) {
  const sb = getSupabaseServer();
  if (!sb) return null;
  await sb.from("hf_mentors").upsert({ id: mentor.id, data: mentor });
  const { data } = await sb
    .from("hf_mentors")
    .select("data")
    .order("created_at", { ascending: false })
    .limit(200);
  return (data || []).map((r) => r.data as MentorProfile);
}

export async function sbInsertCommunityPost(post: CommunityPost) {
  const sb = getSupabaseServer();
  if (!sb) return null;
  await sb.from("hf_community_posts").insert({ id: post.id, data: post, salutes: post.salutes });
  const { data } = await sb
    .from("hf_community_posts")
    .select("data, salutes")
    .order("created_at", { ascending: false })
    .limit(100);
  return (data || []).map((r) => ({
    ...(r.data as CommunityPost),
    salutes: r.salutes as number,
  }));
}

export async function sbSalutePost(postId: string) {
  const sb = getSupabaseServer();
  if (!sb) return null;
  const { data: existing } = await sb
    .from("hf_community_posts")
    .select("salutes")
    .eq("id", postId)
    .single();
  const nextSalutes = ((existing?.salutes as number) ?? 0) + 1;
  await sb.from("hf_community_posts").update({ salutes: nextSalutes }).eq("id", postId);
  const { data } = await sb
    .from("hf_community_posts")
    .select("data, salutes")
    .order("created_at", { ascending: false })
    .limit(100);
  return (data || []).map((r) => ({
    ...(r.data as CommunityPost),
    salutes: r.salutes as number,
  }));
}

export async function sbReplyToPost(postId: string, reply: CommunityReply) {
  const sb = getSupabaseServer();
  if (!sb) return null;
  const { data: existing } = await sb
    .from("hf_community_posts")
    .select("data")
    .eq("id", postId)
    .single();
  if (existing?.data) {
    const postData = existing.data as CommunityPost;
    const prevReplies = Array.isArray(postData.replies) ? postData.replies : [];
    const updatedPost: CommunityPost = {
      ...postData,
      replies: [...prevReplies, reply],
      repliesCount: (postData.repliesCount || 0) + 1,
    };
    await sb.from("hf_community_posts").update({ data: updatedPost }).eq("id", postId);
  }
  const { data } = await sb
    .from("hf_community_posts")
    .select("data, salutes")
    .order("created_at", { ascending: false })
    .limit(100);
  return (data || []).map((r) => ({
    ...(r.data as CommunityPost),
    salutes: r.salutes as number,
  }));
}

export async function sbInsertOutdatedReport(report: OutdatedReport) {
  const sb = getSupabaseServer();
  if (!sb) return null;
  await sb.from("hf_outdated_reports").insert({ id: report.id, data: report });
  const { data } = await sb
    .from("hf_outdated_reports")
    .select("data")
    .order("created_at", { ascending: false })
    .limit(100);
  return (data || []).map((r) => r.data as OutdatedReport);
}

export async function sbInsertMentorRequest(requestItem: MentorRequest) {
  const sb = getSupabaseServer();
  if (!sb) return null;
  await sb.from("hf_mentor_requests").insert({ id: requestItem.id, data: requestItem });
  const { data } = await sb
    .from("hf_mentor_requests")
    .select("data")
    .order("created_at", { ascending: false })
    .limit(100);
  return (data || []).map((r) => r.data as MentorRequest);
}

export async function sbInsertEmployerPledge(pledge: EmployerPledge) {
  const sb = getSupabaseServer();
  if (!sb) return null;
  await sb.from("hf_employer_pledges").insert({ id: pledge.id, data: pledge });
  const { data } = await sb
    .from("hf_employer_pledges")
    .select("data")
    .order("created_at", { ascending: false })
    .limit(100);
  return (data || []).map((r) => r.data as EmployerPledge);
}
