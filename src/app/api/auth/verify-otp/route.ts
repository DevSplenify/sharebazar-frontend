import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateToken } from "@/lib/auth-utils";

const RESET_TOKEN_EXPIRY_MS = 15 * 60 * 1000; // 15 min to use the reset token after OTP

// After user enters OTP from SMS, verify and return a one-time token for the reset-password page
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phone, otp } = body as { phone?: string; otp?: string };

    if (!phone || !otp) {
      return NextResponse.json(
        { error: "Phone and OTP are required" },
        { status: 400 }
      );
    }

    const normalized = phone.replace(/\D/g, "");
    const phoneVal = normalized.startsWith("0") ? `+92${normalized.slice(1)}` : `+${normalized}`;

    const record = await prisma.passwordResetToken.findFirst({
      where: {
        token: String(otp).trim(),
        type: "phone",
        expiresAt: { gt: new Date() },
      },
      include: { user: true },
    });

    if (!record || record.user.phone !== phoneVal) {
      return NextResponse.json(
        { error: "Invalid or expired OTP" },
        { status: 400 }
      );
    }

    const resetToken = generateToken();
    await prisma.passwordResetToken.delete({ where: { id: record.id } });
    await prisma.passwordResetToken.create({
      data: {
        token: resetToken,
        userId: record.userId,
        expiresAt: new Date(Date.now() + RESET_TOKEN_EXPIRY_MS),
        type: "email", // reuse same flow: token in URL for reset
      },
    });

    return NextResponse.json({ token: resetToken });
  } catch (e) {
    console.error("Verify OTP error:", e);
    return NextResponse.json(
      { error: "Verification failed" },
      { status: 500 }
    );
  }
}
