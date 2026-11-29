import { NextRequest, NextResponse } from "next/server";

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

    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const verifySid = process.env.TWILIO_VERIFY_SERVICE_SID;

    if (!accountSid || !authToken || !verifySid) {
      return NextResponse.json(
        { ok: false, error: "Twilio Verify environment variables are not configured." },
        { status: 500 }
      );
    }

    const authHeader = Buffer.from(`${accountSid}:${authToken}`).toString("base64");

    if (action === "send") {
      const form = new URLSearchParams({
        To: `+91${digits}`,
        Channel: "sms",
      });

      const twRes = await fetch(
        `https://verify.twilio.com/v2/Services/${verifySid}/Verifications`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${authHeader}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: form.toString(),
        }
      );

      const twData = (await twRes.json()) as { status?: string; message?: string };
      if (!twRes.ok || twData.status !== "pending") {
        return NextResponse.json(
          {
            ok: false,
            error:
              twData?.message ||
              "Could not send SMS OTP. On a free Twilio trial, verify this number in Twilio Verified Caller IDs.",
          },
          { status: 400 }
        );
      }

      return NextResponse.json({
        ok: true,
        smsSent: true,
        challengeToken: "twilio-verify",
      });
    }

    if (action === "verify") {
      const otp = String(body?.otp || "").trim();
      if (!otp) {
        return NextResponse.json({ ok: false, error: "OTP is required." }, { status: 400 });
      }

      const form = new URLSearchParams({
        To: `+91${digits}`,
        Code: otp,
      });

      const twRes = await fetch(
        `https://verify.twilio.com/v2/Services/${verifySid}/VerificationCheck`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${authHeader}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: form.toString(),
        }
      );

      const twData = (await twRes.json()) as { status?: string; valid?: boolean; message?: string };
      if (!twRes.ok || twData.status !== "approved") {
        return NextResponse.json(
          {
            ok: false,
            error: twData?.message || "Invalid or expired OTP. Please check your SMS and try again.",
          },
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
