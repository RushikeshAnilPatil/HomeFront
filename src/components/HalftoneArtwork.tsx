"use client";

import React from "react";

/**
 * Pure SVG black-and-white halftone dotted cut-out collage style artwork:
 * A hand holding a marker sketching a bridge arc, accented sparingly with
 * pale sky blue (#A8E0F0) blobs, lime green (#A6D60B) highlight,
 * deep blue (#0B4DA2) marker tip, and dark teal (#1F5C66) hand-drawn doodle lines.
 */
export function HeroCollageSvg() {
  return (
    <svg
      viewBox="0 0 420 310"
      className="w-full max-w-[420px] h-auto select-none"
      role="img"
      aria-label="Halftone collage illustration of a hand sketching a bridge with a marker"
    >
      <defs>
        <pattern id="halftoneDots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.7" fill="#18181b" />
        </pattern>
        <pattern id="halftoneLight" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.2" fill="#3f3f46" />
        </pattern>
      </defs>

      {/* Pale sky blue organic cut-out shapes (#A8E0F0) */}
      <path
        d="M42,88 C20,44 74,18 128,32 C176,44 185,95 142,126 C95,158 58,125 42,88 Z"
        fill="#A8E0F0"
        opacity="0.72"
      />
      <path
        d="M270,192 C292,155 362,158 386,196 C408,232 372,276 318,270 C272,265 250,226 270,192 Z"
        fill="#A8E0F0"
        opacity="0.65"
      />

      {/* Lime green highlight badge shape (#A6D60B) */}
      <rect x="34" y="198" width="92" height="24" rx="12" fill="#A6D60B" />
      <text
        x="80"
        y="214"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#111111"
        fontFamily="sans-serif"
      >
        RANK-AWARE
      </text>

      {/* Dark teal hand-drawn bridge & doodle squiggles (#1F5C66) */}
      <path
        d="M36,245 Q150,150 278,225"
        fill="none"
        stroke="#1F5C66"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      <path
        d="M52,256 L264,256"
        fill="none"
        stroke="#1F5C66"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Bridge pillars */}
      <path
        d="M95,256 L95,216 M158,256 L158,196 M221,256 L221,210"
        stroke="#1F5C66"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Teal hand-drawn squiggle accent */}
      <path
        d="M44,54 Q58,40 72,54 T100,54 T128,54"
        fill="none"
        stroke="#1F5C66"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Halftone cut-out paper card behind hand */}
      <g transform="rotate(-4 235 135)">
        <rect
          x="130"
          y="42"
          width="175"
          height="132"
          rx="8"
          fill="#fafafa"
          stroke="#18181b"
          strokeWidth="2"
        />
        <rect x="142" y="54" width="150" height="58" rx="4" fill="url(#halftoneLight)" opacity="0.25" />
        <line x1="146" y1="128" x2="275" y2="128" stroke="#18181b" strokeWidth="2.5" />
        <line x1="146" y1="144" x2="238" y2="144" stroke="#1F5C66" strokeWidth="2.5" />
      </g>

      {/* B&W Halftone cut-out Hand holding a Marker */}
      <g transform="translate(195, 62)">
        {/* Cut-out white paper sticker border */}
        <path
          d="M55,148 L112,86 L154,114 L106,184 L62,188 Z"
          fill="#ffffff"
          stroke="#111111"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Halftone sleeve & forearm */}
        <path
          d="M108,118 L184,158 L162,210 L82,172 Z"
          fill="url(#halftoneDots)"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Halftone hand & fingers gripping marker */}
        <path
          d="M48,136 C42,120 62,102 82,108 L114,118 C126,124 128,144 114,158 L84,172 C64,174 52,154 48,136 Z"
          fill="url(#halftoneDots)"
          stroke="#111111"
          strokeWidth="2.2"
        />
        {/* Thumb */}
        <path
          d="M44,126 C34,114 48,96 66,104 L82,114 C72,126 56,134 44,126 Z"
          fill="#e4e4e7"
          stroke="#111111"
          strokeWidth="2"
        />
        {/* Marker barrel */}
        <g transform="rotate(-38 56 128)">
          <rect
            x="8"
            y="108"
            width="98"
            height="22"
            rx="4"
            fill="#ffffff"
            stroke="#111111"
            strokeWidth="2.4"
          />
          <rect x="26" y="108" width="54" height="22" fill="#0B4DA2" />
          {/* Marker nib */}
          <polygon points="8,113 -6,119 8,125" fill="#111111" />
        </g>
      </g>

      {/* Small decorative halftone star/spark */}
      <circle cx="348" cy="68" r="18" fill="url(#halftoneDots)" opacity="0.7" />
      <path
        d="M348,40 L348,50 M348,86 L348,96 M320,68 L330,68 M366,68 L376,68"
        stroke="#1F5C66"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TealDoodleUnderline({ className = "w-36 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 18" className={className} aria-hidden="true">
      <path
        d="M3,12 Q35,3 65,11 T125,10 T177,8"
        fill="none"
        stroke="#1F5C66"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
