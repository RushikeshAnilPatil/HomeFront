"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  PhoneCall,
  ShieldCheck,
  Type,
  X,
} from "lucide-react";
import { useVeer } from "@/context/VeerContext";
import { SAMPLE_HELPLINES } from "@/data/community";
import { pickText, SUPPORTED_LOCALES, UI_STRINGS } from "@/lib/i18n";
import { Locale } from "@/types/veersetu";
import { PageTranslator } from "./PageTranslator";
import { VeerAiWidget } from "./VeerAiWidget";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    locale,
    setLocale,
    largeText,
    setLargeText,
    profile,
    authUser,
    signOut,
    talkToHumanOpen,
    setTalkToHumanOpen,
  } = useVeer();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: pickText(UI_STRINGS.navHome, locale) },
    { href: "/pre-retirement", label: pickText(UI_STRINGS.navPreRetire, locale) },
    { href: "/onboarding", label: pickText(UI_STRINGS.navOnboarding, locale) },
    { href: "/my-bridge", label: pickText(UI_STRINGS.navMyBridge, locale) },
    { href: "/pathways", label: pickText(UI_STRINGS.navPathways, locale) },
    { href: "/courses", label: pickText(UI_STRINGS.navCourses, locale) },
    { href: "/business-guide", label: pickText(UI_STRINGS.navBusiness, locale) },
    { href: "/finance", label: pickText(UI_STRINGS.navFinance, locale) },
    { href: "/mentors", label: pickText(UI_STRINGS.navMentors, locale) },
    { href: "/community", label: pickText(UI_STRINGS.navCommunity, locale) },
    { href: "/mental-health", label: pickText(UI_STRINGS.navMentalHealth, locale) },
    { href: "/profile", label: pickText(UI_STRINGS.navProfile, locale) },
    { href: "/partner", label: pickText(UI_STRINGS.navPartner, locale) },
  ];

  return (
    <div className="min-h-screen flex flex-col text-zinc-900">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#0B4DA2] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      {/* Header: small VeerSetu wordmark on left, language switcher EN/हिं/मरा on right */}
      <header className="sticky top-0 z-30 border-b border-zinc-300 bg-[#F3F3F3]/95 backdrop-blur-xs">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B4DA2] rounded-md"
            >
              <span className="inline-block w-3 h-3 rounded-xs bg-[#0B4DA2]" aria-hidden="true" />
              <span className="font-geo text-2xl tracking-wide text-black">
                {pickText(UI_STRINGS.brandName, locale)}
              </span>
            </Link>
            {profile && (
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#A8E0F0] px-2.5 py-0.5 text-xs font-bold text-zinc-900">
                {profile.rankGroup.toUpperCase()}
                {profile.isDemoUser ? " Demo" : ""}
              </span>
            )}
          </div>

          {/* Desktop compact nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 flex-wrap">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                    active
                      ? "bg-[#0B4DA2] text-white"
                      : "text-zinc-800 hover:bg-[#A8E0F0]/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right controls: Large text, Talk to human, EN/हिं/मरा */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLargeText(!largeText)}
              aria-pressed={largeText}
              title={pickText(UI_STRINGS.largeText, locale)}
              className={`hidden sm:inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                largeText
                  ? "bg-[#A6D60B] border-zinc-900 text-black"
                  : "bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-100"
              }`}
            >
              <Type className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">{pickText(UI_STRINGS.largeText, locale)}</span>
            </button>

            <button
              type="button"
              onClick={() => setTalkToHumanOpen(true)}
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[#1F5C66] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1F5C66] hover:bg-[#A8E0F0]/40 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden md:inline">{pickText(UI_STRINGS.talkToHuman, locale)}</span>
            </button>

            {/* 8-Language Switcher */}
            <label className="sr-only" htmlFor="header-lang-select">
              Select language
            </label>
            <select
              id="header-lang-select"
              aria-label="Language switcher"
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="rounded-lg border border-zinc-400 bg-white px-2 py-1.5 text-xs font-bold text-zinc-900 cursor-pointer"
            >
              {SUPPORTED_LOCALES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.shortLabel} • {lang.nativeName}
                </option>
              ))}
            </select>

            {authUser ? (
              <button
                type="button"
                onClick={signOut}
                title={`Signed in as ${authUser.displayName} (${authUser.identifier})`}
                className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-zinc-400 bg-white px-2.5 py-1.5 text-xs font-bold text-zinc-900 hover:bg-zinc-100 cursor-pointer"
              >
                <span>{authUser.displayName.split(" ")[0]} • Sign Out</span>
              </button>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1 rounded-lg bg-[#0B4DA2] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#093d82]"
              >
                Sign In
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-zinc-300 bg-[#FAF9F6] px-4 py-3 space-y-2"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-semibold text-center border ${
                      active
                        ? "bg-[#0B4DA2] text-white border-[#0B4DA2]"
                        : "bg-white text-zinc-900 border-zinc-300"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setLargeText(!largeText)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-300 bg-white py-2 text-xs font-semibold cursor-pointer"
              >
                <Type className="w-4 h-4" />
                {pickText(UI_STRINGS.largeText, locale)}: {largeText ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTalkToHumanOpen(true);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1F5C66] bg-white py-2 text-xs font-semibold text-[#1F5C66] cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                {pickText(UI_STRINGS.talkToHuman, locale)}
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Subtle safety & verification strip */}
      <div className="border-b border-zinc-300/80 bg-[#FAF9F6]/80 px-4 py-1.5 text-[11px] sm:text-xs text-zinc-700">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1F5C66]" aria-hidden="true" />
            {pickText(UI_STRINGS.freeForeverBadge, locale)}
          </span>
          <button
            type="button"
            onClick={() => setTalkToHumanOpen(true)}
            className="text-[#0B4DA2] font-semibold underline cursor-pointer"
          >
            {pickText(UI_STRINGS.talkToHuman, locale)}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main id="main-content" className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 sm:py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-300 bg-[#FAF9F6] mt-12">
        <div className="mx-auto max-w-6xl px-4 py-6 space-y-3 text-xs text-zinc-700">
          <div className="rounded-xl border border-zinc-300 bg-[#EDEDED]/70 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <strong className="text-zinc-900">{pickText(UI_STRINGS.howWeProtectYou, locale)}:</strong>{" "}
              No service number, unit name, posting, or deployment location is ever collected. Sensitive inputs are automatically blocked. All sharing is opt-in and exportable/deletable anytime.
            </div>
            <button
              type="button"
              onClick={() => setTalkToHumanOpen(true)}
              className="shrink-0 rounded-lg bg-[#1F5C66] px-3 py-1.5 text-white font-semibold hover:opacity-90 cursor-pointer"
            >
              {pickText(UI_STRINGS.talkToHuman, locale)}
            </button>
          </div>
          <p className="text-[11px] text-zinc-600">
            {pickText(UI_STRINGS.sampleVerifyBanner, locale)}
          </p>
          <div className="pt-2 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-2 font-semibold text-zinc-900">
            <span data-no-translate="true">{pickText(UI_STRINGS.footerLine, locale)}</span>
            <span className="text-zinc-700">
              Creator Contact:{" "}
              <a href="mailto:rapa3574@gmail.com" className="text-[#0B4DA2] underline">
                rapa3574@gmail.com
              </a>{" "}
              • PS-08 SecondMission
            </span>
          </div>
        </div>
      </footer>

      {/* Talk to a Human Modal */}
      {talkToHumanOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="human-help-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-lg rounded-2xl border-2 border-zinc-900 bg-[#FAF9F6] p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 id="human-help-title" className="font-geo text-2xl text-black">
                {pickText(UI_STRINGS.talkToHuman, locale)}
              </h2>
              <button
                type="button"
                onClick={() => setTalkToHumanOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg hover:bg-zinc-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-zinc-700">
              VeerSeva never replaces human judgement. Below are creator contact details, Tele-MANAS mental health support, and official government portals (verify numbers directly on official sites):
            </p>
            <div className="space-y-2.5">
              {SAMPLE_HELPLINES.map((h) => (
                <div key={h.name} className="rounded-xl border border-zinc-300 bg-white p-3">
                  <p className="font-bold text-sm text-zinc-900">{h.name}</p>
                  <p className="text-xs font-semibold text-[#0B4DA2] mt-0.5">{h.contact}</p>
                  <p className="text-xs text-zinc-600 mt-1">{h.note}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Link
                href="/mentors"
                onClick={() => setTalkToHumanOpen(false)}
                className="rounded-xl bg-[#0B4DA2] px-4 py-2 text-sm font-semibold text-white"
              >
                Browse Peer Mentors
              </Link>
              <button
                type="button"
                onClick={() => setTalkToHumanOpen(false)}
                className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Automatic full-page translator for all 8 languages */}
      <PageTranslator />

      {/* Floating Veer AI Chat */}
      <VeerAiWidget />
    </div>
  );
}
