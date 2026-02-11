import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizePhone, generateOtp, hashOtp } from "@/lib/auth-utils";
import { sendSmsOtp } from "@/lib/sms";
import { checkOtpRequestRateLimit, cleanupExpiredOTPs } from "@/lib/rate-limit";

const OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phone } = body as { phone?: string };

    if (!phone) {
      return NextResponse.json(
        { error: "Phone number is required" },
        { status: 400 }
      );
    }

    const phoneVal = normalizePhone(String(phone));

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { phone: phoneVal },
    });

    if (!user) {
      return NextResponse.json(
        { error: "No account found with this phone number" },
        { status: 404 }
      );
    }

    // Check rate limit
    const rateLimit = await checkOtpRequestRateLimit(phoneVal, "phone_login");
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error: `Too many OTP requests. Please try again after ${rateLimit.resetAt?.toLocaleTimeString()}`,
        },
        { status: 429 }
      );
    }

    // Clean up expired OTPs
    await cleanupExpiredOTPs();

    // Delete any existing OTPs for this phone
    await prisma.verificationOTP.deleteMany({
      where: {
        identifier: phoneVal,
        type: "phone_login",
      },
    });

    // Generate and hash OTP
    const otp = generateOtp(); // 4-digit cryptographically secure
    const otpHash = await hashOtp(otp);

    // Create OTP record
    await prisma.verificationOTP.create({
      data: {
        identifier: phoneVal,
        otpHash,
        userId: user.id,
        expiresAt: new Date(Date.now() + OTP_EXPIRY_MS),
        type: "phone_login",
      },
    });

    // Send SMS
    const result = await sendSmsOtp(phoneVal, otp, "verification");
    if (!result.success) {
      // Clean up OTP if SMS fails
      await prisma.verificationOTP.deleteMany({
        where: {
          identifier: phoneVal,
          type: "phone_login",
        },
      });
      return NextResponse.json(
        { error: result.error || "Failed to send SMS" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      expiresIn: 300, // seconds
      message: "OTP sent successfully",
    });
  } catch (e) {
    console.error("Send login OTP error:", e);
    return NextResponse.json(
      { error: "Failed to send OTP" },
      { status: 500 }
    );
  }
}
