"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  ThumbsUp,
  Users,
} from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { COMMUNITY_CIRCLES, SEED_COMMUNITY_POSTS } from "@/data/community";
import { pickText } from "@/lib/i18n";
import { checkSensitiveContent } from "@/lib/privacyGuard";
import { CommunityPost } from "@/types/veersetu";

export default function VeteranCommunityPage() {
  const { profile, authUser, locale } = useVeer();
  const [joinedCircles, setJoinedCircles] = useState<string[]>(["cir-ops", "cir-udyam"]);
  const [selectedCircle, setSelectedCircle] = useState<string>("all");
  const [posts, setPosts] = useState<CommunityPost[]>(SEED_COMMUNITY_POSTS);
  const [salutedIds, setSalutedIds] = useState<string[]>([]);

  // New post form
  const [newCircleId, setNewCircleId] = useState("cir-udyam");
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [guardError, setGuardError] = useState<string | null>(null);
  const [postSuccess, setPostSuccess] = useState<string | null>(null);

  const toggleJoinCircle = (id: string) => {
    setJoinedCircles((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSalute = (id: string) => {
    if (salutedIds.includes(id)) return;
    setSalutedIds((prev) => [...prev, id]);
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, salutes: p.salutes + 1 } : p)));
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardError(null);
    setPostSuccess(null);

    if (!newTitle.trim() || !newBody.trim()) return;

    const guardTitle = checkSensitiveContent(newTitle);
    const guardBody = checkSensitiveContent(newBody);
    if (guardTitle.blocked || guardBody.blocked) {
      const reasons = [...guardTitle.reasons, ...guardBody.reasons];
      setGuardError(
        `Privacy Guard blocked posting: ${reasons.join("; ")}. Never mention unit names, postings, service numbers, or deployment locations.`
      );
      return;
    }

    const created: CommunityPost = {
      id: `post-${Date.now()}`,
      circleId: newCircleId,
      authorAlias: profile?.displayName || "Veteran Member",
      rankGroup: profile?.rankGroup || "nco",
      title: newTitle.trim(),
      body: newBody.trim(),
      salutes: 1,
      repliesCount: 0,
      createdAt: "Just now",
    };

    setPosts((prev) => [created, ...prev]);
    setNewTitle("");
    setNewBody("");
    setPostSuccess("Post published safely to your HomeFront Veteran Circle!");
  };

  const visiblePosts =
    selectedCircle === "all" ? posts : posts.filter((p) => p.circleId === selectedCircle);

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
          <Users className="w-4 h-4 text-[#1F5C66]" />
          <span>HomeFront Veteran Community • Craft & Transition Circles</span>
        </div>
        <h1 className="font-geo text-4xl text-black">
          Veteran Community & Peer Circles
        </h1>
        <p className="text-sm sm:text-base text-zinc-700 max-w-3xl">
          Connect with fellow NCOs, JCOs, and Officers by career goal, business craft, or transition stage — never by unit, posting, or service number.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Link
            href="/mentors"
            className="rounded-xl bg-[#0B4DA2] px-4 py-2 text-xs font-bold text-white hover:bg-[#093d82]"
          >
            Browse Mentors & Business Mentors →
          </Link>
          <Link
            href="/mental-health"
            className="rounded-xl border border-[#1F5C66] bg-white px-4 py-2 text-xs font-bold text-[#1F5C66] hover:bg-[#A8E0F0]/30"
          >
            Mental Health & Wellbeing →
          </Link>
        </div>
      </section>

      {/* Joinable Veteran Circles */}
      <section className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-geo text-2xl text-black">Peer Interest Circles</h2>
          <span className="text-xs font-semibold text-zinc-600">
            Joined: {joinedCircles.length} circles
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {COMMUNITY_CIRCLES.map((cir) => {
            const joined = joinedCircles.includes(cir.id);
            return (
              <div key={cir.id} className="paper-card rounded-2xl p-5 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EDEDED] px-2.5 py-0.5 text-[11px] font-bold text-zinc-700">
                      {cir.memberCount + (joined ? 1 : 0)} veterans
                    </span>
                    <span className="text-[11px] font-semibold text-[#1F5C66]">
                      {cir.rankFriendly.map((r) => r.toUpperCase()).join(" / ")}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-zinc-900">{pickText(cir.name, locale)}</h3>
                  <p className="text-xs text-zinc-700 leading-relaxed">{pickText(cir.focus, locale)}</p>
                  <p className="text-[11px] font-medium text-zinc-500">{cir.meetingCadence}</p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => toggleJoinCircle(cir.id)}
                    className={`flex-1 rounded-xl py-2 text-xs font-bold cursor-pointer ${
                      joined
                        ? "bg-[#A6D60B] text-black border border-zinc-900"
                        : "bg-[#0B4DA2] text-white hover:bg-[#093d82]"
                    }`}
                  >
                    {joined ? "✓ Joined Circle" : "+ Join Circle"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCircle(selectedCircle === cir.id ? "all" : cir.id)}
                    className="rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 cursor-pointer"
                  >
                    Filter
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Community Discussion Board + New Post */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Posts Feed */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#0B4DA2]" />
              <h2 className="font-geo text-2xl text-black">Community Discussions</h2>
            </div>
            <select
              value={selectedCircle}
              onChange={(e) => setSelectedCircle(e.target.value)}
              aria-label="Filter discussions by circle"
              className="rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold"
            >
              <option value="all">All Circles</option>
              {COMMUNITY_CIRCLES.map((c) => (
                <option key={c.id} value={c.id}>
                  {pickText(c.name, locale)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            {visiblePosts.map((post) => {
              const circle = COMMUNITY_CIRCLES.find((c) => c.id === post.circleId);
              const saluted = salutedIds.includes(post.id);
              return (
                <article key={post.id} className="paper-card rounded-2xl p-5 space-y-2.5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#A8E0F0] px-2 py-0.5 text-[11px] font-bold text-zinc-900">
                        {post.rankGroup.toUpperCase()}
                      </span>
                      <span className="text-xs font-bold text-zinc-900">{post.authorAlias}</span>
                      <span className="text-[11px] text-zinc-500">• {post.createdAt}</span>
                    </div>
                    {circle && (
                      <span className="text-[11px] font-semibold text-[#1F5C66]">
                        {pickText(circle.name, locale)}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-base text-zinc-950">{post.title}</h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">{post.body}</p>
                  <div className="flex items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleSalute(post.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold border cursor-pointer ${
                        saluted
                          ? "bg-[#A6D60B]/40 border-zinc-900 text-black"
                          : "bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-100"
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Helpful / Salute ({post.salutes})</span>
                    </button>
                    <span className="text-xs text-zinc-500">{post.repliesCount} peer replies</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Share Non-Sensitive Advice / Ask Question */}
        <div className="lg:col-span-5">
          <form onSubmit={handleCreatePost} className="paper-card rounded-2xl p-5 space-y-4 sticky top-20">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#1F5C66]" />
              <h2 className="font-geo text-2xl text-black">Share Advice or Ask Peers</h2>
            </div>

            <div className="rounded-xl bg-[#EDEDED] p-3 text-[11px] text-zinc-700 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[#1F5C66] mt-0.5" />
              <span>
                <strong>Sensitive-Content Guard Active:</strong> Never include unit names, regiment numbers, service numbers, postings, or operational locations.
              </span>
            </div>

            <label className="block space-y-1 text-xs">
              <span className="font-bold text-zinc-800">Select Circle</span>
              <select
                value={newCircleId}
                onChange={(e) => setNewCircleId(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm"
              >
                {COMMUNITY_CIRCLES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {pickText(c.name, locale)}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-bold text-zinc-800">Headline</span>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Tips for first logistics supervisor interview..."
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-bold text-zinc-800">Your Experience or Question</span>
              <textarea
                rows={4}
                required
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                placeholder="Share non-sensitive transition lessons, course reviews, or business questions..."
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm"
              />
            </label>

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

            {authUser ? (
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B4DA2] py-2.5 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
              >
                Publish to Veteran Circle
              </button>
            ) : (
              <Link
                href="/login?next=/community"
                className="block w-full text-center rounded-xl bg-[#0B4DA2] py-2.5 text-sm font-bold text-white hover:bg-[#093d82]"
              >
                Sign In (Mobile OTP / Google) to Post
              </Link>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
