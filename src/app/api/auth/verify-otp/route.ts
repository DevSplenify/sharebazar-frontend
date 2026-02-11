import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateToken, verifyOtp, normalizePhone } from "@/lib/auth-utils";
import { signIn } from "@/auth";

const RESET_TOKEN_EXPIRY_MS = 15 * 60 * 1000; // 15 min to use the reset token after OTP
const MAX_ATTEMPTS = 5;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phone, email, otp, purpose } = body as {
      phone?: string;
      email?: string;
      otp?: string;
      purpose?: string;
    };

    if (!otp) {
      return NextResponse.json(
        { error: "OTP is required" },
        { status: 400 }
      );
    }

    if (!phone && !email) {
      return NextResponse.json(
        { error: "Phone or email is required" },
        { status: 400 }
      );
    }

    const identifier = phone ? normalizePhone(phone) : email!.trim().toLowerCase();
    const actualPurpose = purpose || "login";

    // Determine the expected OTP type based on purpose
    const expectedType = actualPurpose === "password_reset" ? "phone_login" : "phone_login";

    // Find the OTP record
    const record = await prisma.verificationOTP.findFirst({
      where: {
        identifier,
        type: expectedType,
        expiresAt: { gt: new Date() },
      },
      include: { user: true },
    });

    if (!record) {
      return NextResponse.json(
        { error: "Invalid or expired OTP" },
        { status: 400 }
      );
    }

    // Check attempts limit (brute-force protection)
    if (record.attempts >= MAX_ATTEMPTS) {
      return NextResponse.json(
        { error: "Too many failed attempts. Please request a new OTP." },
        { status: 429 }
      );
    }

    // Verify OTP against hash
    const isValid = await verifyOtp(otp, record.otpHash);

    if (!isValid) {
      // Increment failed attempts
      await prisma.verificationOTP.update({
        where: { id: record.id },
        data: { attempts: { increment: 1 } },
      });

      return NextResponse.json(
        { error: `Invalid OTP. ${MAX_ATTEMPTS - record.attempts - 1} attempts remaining.` },
        { status: 400 }
      );
    }

    // OTP is valid! Handle based on purpose
    if (actualPurpose === "password_reset") {
      // Password reset flow: Generate reset token
      const resetToken = generateToken();

      // Delete used OTP
      await prisma.verificationOTP.delete({ where: { id: record.id } });

      // Create password reset token
      await prisma.passwordResetToken.create({
        data: {
          token: resetToken,
          userId: record.userId!,
          expiresAt: new Date(Date.now() + RESET_TOKEN_EXPIRY_MS),
          type: "email", // reuse same flow: token in URL for reset
        },
      });

      return NextResponse.json({
        success: true,
        token: resetToken,
        message: "OTP verified. You can now reset your password.",
      });
    } else {
      // Login/signup verification flow
      if (!record.user) {
        return NextResponse.json(
          { error: "User not found" },
          { status: 404 }
        );
      }

      // Mark phone as verified if it was a phone OTP
      if (phone && !record.user.phoneVerified) {
        await prisma.user.update({
          where: { id: record.user.id },
          data: { phoneVerified: new Date() },
        });
      }

      // Delete used OTP
      await prisma.verificationOTP.delete({ where: { id: record.id } });

      return NextResponse.json({
        success: true,
        message: "Phone number verified successfully!",
        userId: record.user.id,
      });
    }
  } catch (e) {
    console.error("Verify OTP error:", e);
    return NextResponse.json(
      { error: "Verification failed" },
      { status: 500 }
    );
  }
}
