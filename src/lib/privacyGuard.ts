export interface SensitiveCheckResult {
  blocked: boolean;
  reasons: string[];
  matchedTerms: string[];
}

const SENSITIVE_PATTERNS: { pattern: RegExp; reason: string }[] = [
  {
    pattern: /\b(service\s*(no|number)|army\s*no|air\s*force\s*no|navy\s*no|ic[-\s]?\d{4,}|jc[-\s]?\d{4,}|ss[-\s]?\d{4,})\b/i,
    reason: "Service or personal ID number detected",
  },
  {
    pattern: /\b(regiment|battalion|brigade|corps|division|squadron|wing|flotilla|command\s*hq|rashtriya\s*rifles|assam\s*rifles|para\s*sf|marcos|garud|gorkha|maratha\s*li|rajputana|jat\s*regiment|dogra|sikh\s*li|madras\s*regiment|grenadiers|artillery\s*regiment|armoured\s*corps)\b/i,
    reason: "Unit or formation name detected",
  },
  {
    pattern: /\b(\d+\s*(apo|fpo)|c\/o\s*(56|99)\s*apo|ins\s+[a-z]{3,}|afs\s+[a-z]{3,})\b/i,
    reason: "Military postal address, ship, or air station detected",
  },
  {
    pattern: /\b(operation\s+[a-z]+|op\s+[a-z]{3,}|siachen|kargil|galwan|doklam|loc\b|lac\b|line\s*of\s*control|kupwara|pulwama|uri\b|baramulla|tawang|chushul|akshai|poonch|rajouri|dras)\b/i,
    reason: "Operational or deployment location/name detected",
  },
  {
    pattern: /\b(classified|top\s*secret|confidential\s*order|restricted\s*intel|coordinates|grid\s*ref|lat\s*long|bunker|patrol\s*route|convoy\s*schedule|ammo\s*depot|ordnance\s*dump|deployment\s*location|posted\s*at)\b/i,
    reason: "Operational, posting, or classified terminology detected",
  },
];

export function checkSensitiveContent(input: string): SensitiveCheckResult {
  if (!input || !input.trim()) {
    return { blocked: false, reasons: [], matchedTerms: [] };
  }

  const reasons = new Set<string>();
  const matchedTerms = new Set<string>();

  for (const rule of SENSITIVE_PATTERNS) {
    const match = input.match(rule.pattern);
    if (match) {
      reasons.add(rule.reason);
      matchedTerms.add(match[0]);
    }
  }

  return {
    blocked: reasons.size > 0,
    reasons: Array.from(reasons),
    matchedTerms: Array.from(matchedTerms),
  };
}

export function isOperationalQuery(input: string): boolean {
  const check = checkSensitiveContent(input);
  if (check.blocked) return true;
  return /\b(weapon\s*system|radar\s*frequency|cipher|troop\s*movement|tactical\s*plan|counter[-\s]?insurgency|intelligence\s*report|border\s*post)\b/i.test(
    input
  );
}
