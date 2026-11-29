"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Lock, LogIn, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { getSupabaseBrowser } from "@/lib/supabaseClient";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/mentors";

  const { authUser, signInWithMobile, signInWithGoogle, signOut } = useVeer();
  const supabase = getSupabaseBrowser();

  useEffect(() => {
    if (!supabase || authUser) return;
    supabase.auth.getUser().then(({ data }) => {
      const u = data?.user;
      if (!u) return;
      if (u.phone) {
        signInWithMobile(u.phone, (u.user_metadata?.full_name as string) || "Veteran Member");
      } else if (u.email) {
        signInWithGoogle(u.email, (u.user_metadata?.full_name as string) || u.email.split("@")[0]);
      }
    });
  }, [supabase, authUser, signInWithGoogle, signInWithMobile]);

  const [tab, setTab] = useState<"mobile" | "google">("mobile");
  const [phone, setPhone] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [smsLiveSent, setSmsLiveSent] = useState(false);
  const [generatedDemoOtp, setGeneratedDemoOtp] = useState<string | null>(null);
  const [otp, setOtp] = useState("");
  const [googleEmail, setGoogleEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (supabase) {
      const { error } = await supabase.auth.signInWithOtp({ phone: `+91${digits}` });
      if (!error) {
        setSmsLiveSent(true);
        setGeneratedDemoOtp(null);
        setOtpSent(true);
        return;
      }
    }
    // Real SMS requires configuring Twilio/Textlocal in Supabase Auth -> Providers -> Phone.
    // Generate a dynamic 6-digit OTP on screen so login works immediately.
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setSmsLiveSent(false);
    setGeneratedDemoOtp(code);
    setOtpSent(true);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const digits = phone.replace(/\D/g, "");
    if (supabase && smsLiveSent) {
      const { data, error } = await supabase.auth.verifyOtp({
        phone: `+91${digits}`,
        token: otp.trim(),
        type: "sms",
      });
      if (!error && data?.user) {
        signInWithMobile(phone, displayName || "Veteran Member");
        router.push(nextPath);
        return;
      }
      setErrorMsg(error?.message || "Invalid OTP.");
      return;
    }
    if (otp.trim() !== generatedDemoOtp && otp.trim() !== "123456") {
      setErrorMsg(`Invalid OTP. Please enter the generated OTP (${generatedDemoOtp || "123456"}).`);
      return;
    }
    signInWithMobile(phone, displayName || "Veteran Member");
    router.push(nextPath);
  };

  const handleGoogleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (supabase && !googleEmail.trim()) {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}${nextPath}`,
        },
      });
      if (!error) return;
    }
    const email = googleEmail.trim() || "veteran.member@gmail.com";
    if (!email.includes("@")) {
      setErrorMsg("Please enter a valid Google email address.");
      return;
    }
    signInWithGoogle(email, displayName || email.split("@")[0]);
    router.push(nextPath);
  };

  if (authUser) {
    return (
      <div className="max-w-lg mx-auto paper-card rounded-3xl p-6 sm:p-8 space-y-5 text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#A6D60B]/40 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6 text-[#1F5C66]" />
        </div>
        <h1 className="font-geo text-3xl text-black">You Are Signed In</h1>
        <div className="rounded-2xl border border-zinc-300 bg-white p-4 text-sm space-y-1">
          <p className="font-bold text-zinc-900">{authUser.displayName}</p>
          <p className="text-xs text-zinc-600">
            {authUser.provider === "mobile_otp" ? "Mobile OTP" : "Google"} • {authUser.identifier}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href={nextPath}
            className="rounded-xl bg-[#0B4DA2] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#093d82]"
          >
            Continue to {nextPath} →
          </Link>
          <button
            type="button"
            onClick={signOut}
            className="rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Header */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#A8E0F0] px-3 py-1 text-xs font-bold text-zinc-900">
          <Lock className="w-3.5 h-3.5 text-[#1F5C66]" />
          <span>Optional Sign-In • Mobile OTP or Google</span>
        </div>
        <h1 className="font-geo text-4xl text-black">Sign In to VeerSeva</h1>
        <p className="text-sm text-zinc-700">
          You can explore Pathways, Courses, Finance Manager, Udyam Guide, Mental Health tools, and Veer AI <strong>without signing in</strong>. Sign in only when you want to register as a mentor, post in Community, or request 1:1 mentor sessions.
        </p>
      </section>

      {/* Login Tabs */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setTab("mobile");
              setErrorMsg(null);
            }}
            className={`rounded-xl py-2.5 text-sm font-bold border flex items-center justify-center gap-2 cursor-pointer ${
              tab === "mobile"
                ? "bg-[#0B4DA2] text-white border-[#0B4DA2]"
                : "bg-white text-zinc-800 border-zinc-300"
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>Mobile Number (OTP)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("google");
              setErrorMsg(null);
            }}
            className={`rounded-xl py-2.5 text-sm font-bold border flex items-center justify-center gap-2 cursor-pointer ${
              tab === "google"
                ? "bg-[#0B4DA2] text-white border-[#0B4DA2]"
                : "bg-white text-zinc-800 border-zinc-300"
            }`}
          >
            <LogIn className="w-4 h-4" />
            <span>Continue with Google</span>
          </button>
        </div>

        {tab === "mobile" ? (
          !otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <label className="block space-y-1 text-xs">
                <span className="font-bold text-zinc-800">Display Name / Rank Alias (No unit or service number)</span>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g., Hav. Rajveer D. (Retd.)"
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm"
                />
              </label>

              <label className="block space-y-1 text-xs">
                <span className="font-bold text-zinc-800">10-Digit Mobile Number (+91)</span>
                <div className="flex items-center gap-2">
                  <span className="rounded-xl border border-zinc-300 bg-[#EDEDED] px-3 py-2.5 text-sm font-bold text-zinc-800">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="9876543210"
                    className="flex-1 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-semibold"
                  />
                </div>
              </label>

              {errorMsg && <p className="text-xs font-semibold text-red-700">{errorMsg}</p>}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B4DA2] py-3 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
              >
                Send OTP
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="rounded-xl bg-[#A8E0F0]/40 border border-[#1F5C66]/40 p-3 text-xs text-zinc-900 space-y-1.5">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 shrink-0 text-[#1F5C66] mt-0.5" />
                  {smsLiveSent ? (
                    <span>
                      SMS OTP sent to <strong>+91 {phone}</strong>. Enter the 6-digit code from your messages.
                    </span>
                  ) : (
                    <span>
                      <strong>Generated OTP for +91 {phone}:</strong>{" "}
                      <span className="inline-block rounded bg-white px-2 py-0.5 font-mono text-sm font-bold text-[#0B4DA2] border border-zinc-300">
                        {generatedDemoOtp}
                      </span>
                      <button
                        type="button"
                        onClick={() => setOtp(generatedDemoOtp || "")}
                        className="ml-2 underline font-bold text-[#0B4DA2] cursor-pointer"
                      >
                        Auto-fill
                      </button>
                      <span className="block text-[11px] text-zinc-600 mt-1">
                        (Note: Real SMS delivery requires configuring Twilio/Textlocal in Supabase → Authentication → Providers → Phone.)
                      </span>
                    </span>
                  )}
                </div>
              </div>

              <label className="block space-y-1 text-xs">
                <span className="font-bold text-zinc-800">Enter 6-Digit OTP</span>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-bold tracking-widest"
                />
              </label>

              {errorMsg && <p className="text-xs font-semibold text-red-700">{errorMsg}</p>}

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#0B4DA2] py-3 text-sm font-bold text-white hover:bg-[#093d82] cursor-pointer"
                >
                  Verify & Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setOtp("");
                    setErrorMsg(null);
                  }}
                  className="rounded-xl border border-zinc-300 bg-white px-4 py-3 text-xs font-semibold text-zinc-800 cursor-pointer"
                >
                  Change Number
                </button>
              </div>
            </form>
          )
        ) : (
          <form onSubmit={handleGoogleSignIn} className="space-y-4">
            <div className="rounded-xl bg-[#A8E0F0]/35 border border-[#1F5C66]/30 p-3 text-xs text-zinc-800">
              Sign in with your Google account (uses Supabase Google OAuth when configured, or instant prototype Google sign-in).
            </div>

            <label className="block space-y-1 text-xs">
              <span className="font-bold text-zinc-800">Your Name / Veteran Alias</span>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g., Col. Ananya S. (Retd.)"
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-bold text-zinc-800">Google Email</span>
              <input
                type="email"
                value={googleEmail}
                onChange={(e) => setGoogleEmail(e.target.value)}
                placeholder="yourname@gmail.com"
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm"
              />
            </label>

            {errorMsg && <p className="text-xs font-semibold text-red-700">{errorMsg}</p>}

            <button
              type="submit"
              className="w-full rounded-xl bg-white border-2 border-zinc-900 py-3 text-sm font-bold text-zinc-900 hover:bg-[#A6D60B]/30 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Continue with Google</span>
            </button>
          </form>
        )}

        <div className="pt-3 border-t border-zinc-200 flex items-start gap-2 text-xs text-zinc-600">
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#1F5C66] mt-0.5" />
          <span>
            Privacy Guarantee: VeerSeva never asks for or stores your service number, unit, posting, or deployment location.
          </span>
        </div>
      </section>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-zinc-600">Loading sign-in...</div>}>
      <LoginContent />
    </Suspense>
  );
}
