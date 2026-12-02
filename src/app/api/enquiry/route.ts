import { NextResponse } from "next/server";
import { z } from "zod";

const payloadSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  serviceInterest: z.enum([
    "free-community",
    "vip-trading",
    "copy-trading",
    "forex-education",
    "general-support",
  ]),
  capitalBracket: z.string().min(1),
  accountId: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = payloadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check all required fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `WT-${Date.now().toString(36).toUpperCase()}`;

    // Optional Resend email integration when RESEND_API_KEY is configured in environment
    const resendKey = process.env.RESEND_API_KEY;
    const notifyTo = process.env.ENQUIRY_NOTIFY_EMAIL;
    if (resendKey && notifyTo) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Wallstreet Telugu Desk <onboarding@resend.dev>",
          to: [notifyTo],
          subject: `[${referenceId}] New ${parsed.data.serviceInterest} Enquiry — ${parsed.data.fullName}`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${parsed.data.fullName}`,
            `Email: ${parsed.data.email}`,
            `Phone/WhatsApp: ${parsed.data.phone}`,
            `Service: ${parsed.data.serviceInterest}`,
            `Capital Bracket: ${parsed.data.capitalBracket}`,
            `Account ID: ${parsed.data.accountId || "N/A"}`,
            `Message: ${parsed.data.message}`,
          ].join("\n"),
        }),
      });
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          "Your request has been logged with the Wallstreet Telugu support desk. For faster account verification, you may also message us directly on WhatsApp with your reference ID.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
