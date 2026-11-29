import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

function getSigningSecret() {
  return (
    process.env.TWILIO_AUTH_TOKEN ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "veerseva-dev-otp-secret"
  );
}

function signChallenge(phoneDigits: string, otp: string, expiresAt: number): string {
  const payload = `${phoneDigits}.${otp}.${expiresAt}`;
  const sig = crypto.createHmac("sha256", getSigningSecret()).update(payload).digest("hex");
  return `${expiresAt}.${sig}`;
}

function verifyChallenge(phoneDigits: string, otp: string, challengeToken: string): boolean {
  const parts = challengeToken.split(".");
  if (parts.length !== 2) return false;
  const expiresAt = Number(parts[0]);
  const providedSig = parts[1];
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false;

  const expectedPayload = `${phoneDigits}.${otp}.${expiresAt}`;
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(expectedPayload)
    .digest("hex");

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body?.action || "");
    const rawPhone = String(body?.phone || "");
    const digits = rawPhone.replace(/\D/g, "").slice(-10);

    if (digits.length !== 10) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    if (action === "send") {
      const accountSid = process.env.TWILIO_ACCOUNT_SID;
      const authToken = process.env.TWILIO_AUTH_TOKEN;
      const fromNumber = process.env.TWILIO_PHONE_NUMBER;

      const otp = String(crypto.randomInt(100000, 999999));
      const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
      const challengeToken = signChallenge(digits, otp, expiresAt);

      if (!accountSid || !authToken || !fromNumber) {
        return NextResponse.json(
          {
            ok: false,
            error: "Twilio SMS environment variables are not configured on the server.",
          },
          { status: 500 }
        );
      }

      const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
      const authHeader = Buffer.from(`${accountSid}:${authToken}`).toString("base64");
      const form = new URLSearchParams({
        To: `+91${digits}`,
        From: fromNumber,
        Body: `Your VeerSeva verification OTP is ${otp}. Valid for 5 minutes.`,
      });

      const twRes = await fetch(twilioUrl, {
        method: "POST",
        headers: {
          Authorization: `Basic ${authHeader}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: form.toString(),
      });

      const twData = (await twRes.json()) as { sid?: string; message?: string; code?: number };
      if (!twRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              twData?.message ||
              "Twilio could not send SMS. On a free Twilio trial, verify this number in Twilio Verified Caller IDs.",
          },
          { status: 400 }
        );
      }

      return NextResponse.json({
        ok: true,
        smsSent: true,
        challengeToken,
      });
    }

    if (action === "verify") {
      const otp = String(body?.otp || "").trim();
      const challengeToken = String(body?.challengeToken || "");
      if (!otp || !challengeToken) {
        return NextResponse.json({ ok: false, error: "OTP is required." }, { status: 400 });
      }
      const valid = verifyChallenge(digits, otp, challengeToken);
      if (!valid) {
        return NextResponse.json(
          { ok: false, error: "Invalid or expired OTP. Please check your SMS and try again." },
          { status: 400 }
        );
      }
      return NextResponse.json({ ok: true, verified: true });
    }

    return NextResponse.json({ ok: false, error: "Unknown action." }, { status: 400 });
  } catch {
    return NextResponse.json({ ok: false, error: "Server error processing OTP." }, { status: 500 });
  }
}
