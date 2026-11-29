"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  MessageCircle,
  MessageSquare,
  RefreshCw,
  Send,
  ShieldAlert,
  ShieldCheck,
  ThumbsUp,
  Users,
} from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { COMMUNITY_CIRCLES } from "@/data/community";
import { pickText } from "@/lib/i18n";

export default function VeteranCommunityPage() {
  const {
    authUser,
    profile,
    communityPosts,
    createCommunityPost,
    replyToCommunityPost,
    saluteCommunityPost,
    refreshCommunity,
    locale,
  } = useVeer();

  const [joinedCircles, setJoinedCircles] = useState<string[]>(["cir-ops", "cir-udyam"]);
  const [selectedCircle, setSelectedCircle] = useState<string>("all");
  const [salutedIds, setSalutedIds] = useState<string[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Twitter-style top composer
  const [newCircleId, setNewCircleId] = useState("cir-udyam");
  const [guestAlias, setGuestAlias] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [guardError, setGuardError] = useState<string | null>(null);
  const [postSuccess, setPostSuccess] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);

  // Reply thread state per post
  const [openThreadIds, setOpenThreadIds] = useState<string[]>(["post-1"]);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyErrors, setReplyErrors] = useState<Record<string, string>>({});
  const [replyingId, setReplyingId] = useState<string | null>(null);

  // Auto-refresh open feed every 20s
  useEffect(() => {
    const timer = setInterval(() => {
      void refreshCommunity();
    }, 20000);
    return () => clearInterval(timer);
  }, [refreshCommunity]);

  const toggleJoinCircle = (id: string) => {
    setJoinedCircles((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSalute = async (id: string) => {
    if (salutedIds.includes(id)) return;
    setSalutedIds((prev) => [...prev, id]);
    await saluteCommunityPost(id);
  };

  const toggleThread = (id: string) => {
    setOpenThreadIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshCommunity();
    setRefreshing(false);
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuardError(null);
    setPostSuccess(null);

    const bodyText = newBody.trim();
    if (!bodyText) return;

    const headline = newTitle.trim() || bodyText.slice(0, 72);
    setPosting(true);
    const res = await createCommunityPost({
      circleId: newCircleId,
      title: headline,
      body: bodyText,
      authorAlias: guestAlias.trim() || undefined,
    });
    setPosting(false);

    if (!res.ok) {
      setGuardError(res.error || "Could not publish post.");
      return;
    }

    setNewTitle("");
    setNewBody("");
    setPostSuccess("Posted live to the VeerSeva Open Community!");
  };

  const handleReplySubmit = async (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    const draft = (replyDrafts[postId] || "").trim();
    if (!draft) return;

    setReplyErrors((prev) => ({ ...prev, [postId]: "" }));
    setReplyingId(postId);
    const res = await replyToCommunityPost(postId, draft, guestAlias.trim() || undefined);
    setReplyingId(null);

    if (!res.ok) {
      setReplyErrors((prev) => ({ ...prev, [postId]: res.error || "Blocked by privacy guard" }));
      return;
    }

    setReplyDrafts((prev) => ({ ...prev, [postId]: "" }));
    if (!openThreadIds.includes(postId)) {
      setOpenThreadIds((prev) => [...prev, postId]);
    }
  };

  const visiblePosts =
    selectedCircle === "all"
      ? communityPosts
      : communityPosts.filter((p) => p.circleId === selectedCircle);

  const currentAuthorLabel =
    profile?.displayName || authUser?.displayName || guestAlias.trim() || "Veteran Guest";

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
          <Users className="w-4 h-4 text-[#1F5C66]" />
          <span>VeerSeva Open Community • Live Public Feed</span>
        </div>
        <h1 className="font-geo text-4xl text-black">
          Open Veteran & Family Community Feed
        </h1>
        <p className="text-sm sm:text-base text-zinc-700 max-w-3xl">
          An open, Twitter-style discussion space where veterans, families, students, and mentors share career tips, Udyam advice, finance questions, and encouragement—protected by Sensitive-Content Guard.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Link
            href="/mentors"
            className="rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-bold text-white hover:bg-[#093d82]"
          >
            Browse Mentors & Register as Mentor →
          </Link>
          <Link
            href="/mental-health"
            className="rounded-xl border border-[#1F5C66] bg-white px-4 py-2 text-xs font-bold text-[#1F5C66] hover:bg-[#A8E0F0]/30"
          >
            Mental Health & Wellbeing →
          </Link>
        </div>
      </section>

      {/* Main Twitter-like Open Feed + Circles Sidebar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left / Center: Open Feed & Top Composer */}
        <div className="lg:col-span-8 space-y-5">
          {/* Twitter-style Quick Composer */}
          <form onSubmit={handleCreatePost} className="paper-card rounded-3xl p-5 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-[#0B4DA2] text-white font-bold text-sm flex items-center justify-center">
                  {currentAuthorLabel.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-900">Posting as: {currentAuthorLabel}</p>
                  <p className="text-[11px] text-zinc-500">Open to all • Saved in Supabase</p>
                </div>
              </div>
              <select
                value={newCircleId}
                onChange={(e) => setNewCircleId(e.target.value)}
                aria-label="Select topic circle"
                className="rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold"
              >
                {COMMUNITY_CIRCLES.map((c) => (
                  <option key={c.id} value={c.id}>
                    #{pickText(c.name, locale)}
                  </option>
                ))}
              </select>
            </div>

            {!authUser && !profile && (
              <input
                type="text"
                value={guestAlias}
                onChange={(e) => setGuestAlias(e.target.value)}
                placeholder="Your display name / alias (optional, e.g., Sub. Rajesh P. or Supporter)"
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs"
              />
            )}

            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Topic / Headline (optional)..."
              className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm font-semibold"
            />

            <textarea
              rows={3}
              required
              maxLength={600}
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              placeholder="What's happening in your transition? Share advice, ask a question, or cheer a fellow veteran..."
              className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm"
            />

            {guardError && (
              <div role="alert" className="rounded-xl border border-red-400 bg-red-50 p-3 text-xs text-red-900 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
                <span>{guardError}</span>
              </div>
            )}

            {postSuccess && (
              <div className="rounded-xl bg-[#A6D60B]/30 p-3 text-xs font-semibold text-zinc-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1F5C66]" />
                <span>{postSuccess}</span>
              </div>
            )}

            <div className="flex items-center justify-between flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-600">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1F5C66]" />
                <span>Privacy Guard active • {newBody.length}/600</span>
              </span>
              <button
                type="submit"
                disabled={posting || !newBody.trim()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0B4DA2] px-5 py-2 text-xs font-bold text-white hover:bg-[#093d82] disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{posting ? "Posting..." : "Post to Feed"}</span>
              </button>
            </div>
          </form>

          {/* Feed Filter & Live Refresh Bar */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#0B4DA2]" />
              <h2 className="font-geo text-2xl text-black">
                Live Discussions ({visiblePosts.length})
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selectedCircle}
                onChange={(e) => setSelectedCircle(e.target.value)}
                aria-label="Filter discussions by circle"
                className="rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold"
              >
                <option value="all">All Topics</option>
                {COMMUNITY_CIRCLES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {pickText(c.name, locale)}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleRefresh}
                className="inline-flex items-center gap-1 rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          {/* Posts Feed */}
          <div className="space-y-4">
            {visiblePosts.map((post) => {
              const circle = COMMUNITY_CIRCLES.find((c) => c.id === post.circleId);
              const saluted = salutedIds.includes(post.id);
              const threadOpen = openThreadIds.includes(post.id);
              const replies = post.replies || [];

              return (
                <article key={post.id} className="paper-card rounded-2xl p-5 space-y-3">
                  {/* Author Header */}
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#1F5C66] text-white text-xs font-bold flex items-center justify-center">
                        {post.authorAlias.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-sm font-bold text-zinc-950">{post.authorAlias}</span>
                          <span className="rounded-md bg-[#A8E0F0] px-1.5 py-0.5 text-[10px] font-bold text-zinc-900">
                            {post.rankGroup.toUpperCase()}
                          </span>
                          <span className="text-[11px] text-zinc-500">• {post.createdAt}</span>
                        </div>
                        {circle && (
                          <span className="text-[11px] font-semibold text-[#1F5C66]">
                            #{pickText(circle.name, locale)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  {post.title && post.title !== post.body.slice(0, 72) && (
                    <h3 className="font-bold text-base text-zinc-950">{post.title}</h3>
                  )}
                  <p className="text-sm text-zinc-800 leading-relaxed whitespace-pre-wrap">
                    {post.body}
                  </p>

                  {/* Action Bar (Salute & Reply) */}
                  <div className="flex items-center gap-3 pt-1 border-t border-zinc-200/80">
                    <button
                      type="button"
                      onClick={() => toggleSalute(post.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                        saluted
                          ? "bg-[#A6D60B]/40 border-zinc-900 text-black"
                          : "bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-100"
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Salute ({post.salutes})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleThread(post.id)}
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border border-zinc-300 bg-white text-zinc-800 hover:bg-[#A8E0F0]/30 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#0B4DA2]" />
                      <span>
                        {threadOpen ? "Hide Replies" : "Reply"} ({Math.max(post.repliesCount || 0, replies.length)})
                      </span>
                    </button>
                  </div>

                  {/* Expandable Twitter-like Reply Thread */}
                  {threadOpen && (
                    <div className="pt-2 space-y-3 pl-3 border-l-2 border-[#A8E0F0]">
                      {replies.length > 0 ? (
                        <div className="space-y-2">
                          {replies.map((rep) => (
                            <div key={rep.id} className="rounded-xl bg-white border border-zinc-200 p-3 space-y-1">
                              <div className="flex items-center gap-1.5 text-xs">
                                <span className="font-bold text-zinc-900">{rep.authorAlias}</span>
                                <span className="rounded bg-[#EDEDED] px-1.5 py-0.5 text-[10px] font-bold text-zinc-700">
                                  {rep.rankGroup.toUpperCase()}
                                </span>
                                <span className="text-[11px] text-zinc-500">• {rep.createdAt}</span>
                              </div>
                              <p className="text-xs sm:text-sm text-zinc-800">{rep.body}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-zinc-500 italic">
                          No replies yet — start the conversation below.
                        </p>
                      )}

                      <form
                        onSubmit={(e) => handleReplySubmit(e, post.id)}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="text"
                          value={replyDrafts[post.id] || ""}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                          }
                          placeholder="Write a supportive reply..."
                          aria-label="Write a reply"
                          className="flex-1 rounded-full border border-zinc-300 bg-white px-3.5 py-2 text-xs"
                        />
                        <button
                          type="submit"
                          disabled={replyingId === post.id || !(replyDrafts[post.id] || "").trim()}
                          className="rounded-full bg-[#0B4DA2] px-4 py-2 text-xs font-bold text-white hover:bg-[#093d82] disabled:opacity-50 cursor-pointer"
                        >
                          {replyingId === post.id ? "..." : "Reply"}
                        </button>
                      </form>
                      {replyErrors[post.id] && (
                        <p className="text-xs font-semibold text-red-700">{replyErrors[post.id]}</p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar: Peer Interest Circles */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-geo text-2xl text-black">Interest Circles</h2>
            <span className="text-xs font-semibold text-zinc-600">
              {joinedCircles.length} joined
            </span>
          </div>
          <div className="space-y-3">
            {COMMUNITY_CIRCLES.map((cir) => {
              const joined = joinedCircles.includes(cir.id);
              const active = selectedCircle === cir.id;
              return (
                <div
                  key={cir.id}
                  className={`paper-card rounded-2xl p-4 space-y-2.5 ${
                    active ? "border-2 border-[#0B4DA2]" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EDEDED] px-2 py-0.5 text-[10px] font-bold text-zinc-700">
                      {cir.memberCount + (joined ? 1 : 0)} members
                    </span>
                    <span className="text-[10px] font-semibold text-[#1F5C66]">
                      {cir.rankFriendly.map((r) => r.toUpperCase()).join(" / ")}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-zinc-900">{pickText(cir.name, locale)}</h3>
                  <p className="text-xs text-zinc-700">{pickText(cir.focus, locale)}</p>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleJoinCircle(cir.id)}
                      className={`flex-1 rounded-xl py-1.5 text-xs font-bold cursor-pointer ${
                        joined
                          ? "bg-[#A6D60B] text-black border border-zinc-900"
                          : "bg-[#0B4DA2] text-white hover:bg-[#093d82]"
                      }`}
                    >
                      {joined ? "✓ Joined" : "+ Join"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedCircle(active ? "all" : cir.id)}
                      className="rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 cursor-pointer"
                    >
                      {active ? "Show All" : "Filter"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </section>
    </div>
  );
}
