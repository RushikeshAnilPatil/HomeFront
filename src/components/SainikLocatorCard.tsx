"use client";

import React, { useMemo, useState } from "react";
import { Building2, ExternalLink, MapPin, ShieldCheck } from "lucide-react";

interface DistrictOffice {
  state: string;
  district: string;
  zilaSainikBoard: string;
  echsPolyclinic: string;
  officialPortal: string;
}

const SAMPLE_DISTRICTS: DistrictOffice[] = [
  {
    state: "Maharashtra",
    district: "Pune",
    zilaSainikBoard: "Zila Sainik Welfare Office, Pune (Sample Reference — verify on mahasainik.maharashtra.gov.in / ksb.gov.in)",
    echsPolyclinic: "ECHS Polyclinic Pune (Type I / II) — check echs.gov.in Polyclinic Locator",
    officialPortal: "https://ksb.gov.in/",
  },
  {
    state: "Maharashtra",
    district: "Mumbai / Thane",
    zilaSainikBoard: "Zila Sainik Welfare Office, Mumbai City / Suburban (Sample Reference)",
    echsPolyclinic: "ECHS Polyclinic Mumbai / Powai — verify on echs.gov.in",
    officialPortal: "https://ksb.gov.in/",
  },
  {
    state: "Maharashtra",
    district: "Satara / Kolhapur / Nagpur",
    zilaSainikBoard: "District Sainik Welfare Office (Satara / Kolhapur / Nagpur) — verify on mahasainik portal",
    echsPolyclinic: "Regional ECHS Polyclinic — verify timings & empanelled hospitals on echs.gov.in",
    officialPortal: "https://echs.gov.in/",
  },
  {
    state: "Delhi NCR",
    district: "New Delhi",
    zilaSainikBoard: "Rajya Sainik Board Delhi & Kendriya Sainik Board (KSB), R.K. Puram (Official HQ)",
    echsPolyclinic: "ECHS Central Organisation & Delhi Polyclinics — verify on echs.gov.in",
    officialPortal: "https://ksb.gov.in/",
  },
  {
    state: "Punjab & Chandigarh",
    district: "Chandigarh / Amritsar / Jalandhar",
    zilaSainikBoard: "District Defence Services Welfare Office (DDSWO) — verify on punjab.gov.in / ksb.gov.in",
    echsPolyclinic: "ECHS Polyclinic Chandigarh / Amritsar / Jalandhar — verify on echs.gov.in",
    officialPortal: "https://echs.gov.in/",
  },
  {
    state: "Karnataka",
    district: "Bengaluru / Belagavi",
    zilaSainikBoard: "Department of Sainik Welfare & Resettlement, Karnataka (ksb.gov.in)",
    echsPolyclinic: "ECHS Polyclinic Bengaluru / Belagavi — verify on echs.gov.in",
    officialPortal: "https://ksb.gov.in/",
  },
  {
    state: "Tamil Nadu",
    district: "Chennai / Coimbatore",
    zilaSainikBoard: "Directorate of Ex-Servicemen's Welfare, Tamil Nadu (exwel.tn.gov.in / ksb.gov.in)",
    echsPolyclinic: "ECHS Polyclinic Chennai / Coimbatore — verify on echs.gov.in",
    officialPortal: "https://echs.gov.in/",
  },
  {
    state: "Uttar Pradesh",
    district: "Lucknow / Meerut / Prayagraj",
    zilaSainikBoard: "Zila Sainik Kalyan Evam Punarvas Karyalaya (sainikkalyan.up.gov.in)",
    echsPolyclinic: "ECHS Polyclinic Lucknow / Meerut / Prayagraj — verify on echs.gov.in",
    officialPortal: "https://ksb.gov.in/",
  },
  {
    state: "Rajasthan",
    district: "Jaipur / Jodhpur",
    zilaSainikBoard: "Sainik Kalyan Vibhag, Rajasthan (ksb.gov.in)",
    echsPolyclinic: "ECHS Polyclinic Jaipur / Jodhpur — verify on echs.gov.in",
    officialPortal: "https://echs.gov.in/",
  },
  {
    state: "Kerala",
    district: "Thiruvananthapuram / Kochi",
    zilaSainikBoard: "Sainik Welfare Department, Kerala (sainikwelfare.kerala.gov.in)",
    echsPolyclinic: "ECHS Polyclinic Trivandrum / Kochi — verify on echs.gov.in",
    officialPortal: "https://ksb.gov.in/",
  },
  {
    state: "West Bengal",
    district: "Kolkata",
    zilaSainikBoard: "Rajya / Zila Sainik Board, Kolkata (ksb.gov.in)",
    echsPolyclinic: "ECHS Polyclinic Kolkata — verify on echs.gov.in",
    officialPortal: "https://echs.gov.in/",
  },
];

export function SainikLocatorCard() {
  const states = useMemo(
    () => Array.from(new Set(SAMPLE_DISTRICTS.map((d) => d.state))),
    []
  );
  const [selectedState, setSelectedState] = useState(states[0]);
  const districtsInState = useMemo(
    () => SAMPLE_DISTRICTS.filter((d) => d.state === selectedState),
    [selectedState]
  );
  const [selectedDistrict, setSelectedDistrict] = useState(districtsInState[0].district);

  const activeEntry =
    districtsInState.find((d) => d.district === selectedDistrict) || districtsInState[0];

  const handleStateChange = (nextState: string) => {
    setSelectedState(nextState);
    const first = SAMPLE_DISTRICTS.find((d) => d.state === nextState);
    if (first) setSelectedDistrict(first.district);
  };

  return (
    <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#0B4DA2]" />
          <h2 className="font-geo text-2xl sm:text-3xl text-black">
            Zila Sainik Board & ECHS Directory
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#A8E0F0] px-3 py-1 text-[11px] font-bold text-zinc-900">
          <ShieldCheck className="w-3.5 h-3.5 text-[#1F5C66]" />
          Zero GPS • Zero Location Stored
        </span>
      </div>

      <p className="text-xs sm:text-sm text-zinc-700">
        Select a State and District below to find your Zila Sainik Welfare Office and ECHS Polyclinic reference links. Nothing you select here is saved or tracked.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="space-y-1">
          <span className="font-bold text-zinc-800 block">State / Region</span>
          <select
            value={selectedState}
            onChange={(e) => handleStateChange(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-semibold"
          >
            {states.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="font-bold text-zinc-800 block">District / City</span>
          <select
            value={activeEntry.district}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-sm font-semibold"
          >
            {districtsInState.map((d) => (
              <option key={d.district} value={d.district}>
                {d.district}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
        <div className="rounded-2xl border border-zinc-300 bg-white p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0B4DA2]">
            <Building2 className="w-4 h-4" />
            <span>Zila Sainik Welfare Office</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-800">{activeEntry.zilaSainikBoard}</p>
          <a
            href="https://ksb.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0B4DA2] hover:underline"
          >
            Official KSB Directory (ksb.gov.in) <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="rounded-2xl border border-zinc-300 bg-white p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1F5C66]">
            <Building2 className="w-4 h-4" />
            <span>ECHS Polyclinic & Healthcare</span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-800">{activeEntry.echsPolyclinic}</p>
          <a
            href="https://echs.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0B4DA2] hover:underline"
          >
            Official ECHS Locator (echs.gov.in) <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
