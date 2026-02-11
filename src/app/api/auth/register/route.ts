import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, normalizePhone, generateToken, generateOtp, hashOtp } from "@/lib/auth-utils";
import { sendEmailVerification } from "@/lib/email";
import { sendSmsOtp } from "@/lib/sms";
import { checkOtpRequestRateLimit } from "@/lib/rate-limit";

const MIN_PASSWORD_LENGTH = 8;
const EMAIL_VERIFICATION_EXPIRY_MS = 24 * 60 * 60 * 1000; // 24 hours
const PHONE_OTP_EXPIRY_MS = 5 * 60 * 1000; // 5 minutes

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, phone, password, name } = body as {
      email?: string;
      phone?: string;
      password?: string;
      name?: string;
    };

    const emailVal = email ? String(email).trim().toLowerCase() : null;
    const phoneVal = phone ? normalizePhone(String(phone)) : null;

    if (!emailVal && !phoneVal) {
      return NextResponse.json(
        { error: "Email or phone number is required" },
        { status: 400 }
      );
    }
    if (!password || typeof password !== "string") {
      return NextResponse.json(
        { error: "Password is required" },
        { status: 400 }
      );
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      return NextResponse.json(
        { error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` },
        { status: 400 }
      );
    }

    if (emailVal) {
      const existing = await prisma.user.findUnique({ where: { email: emailVal } });
      if (existing) {
        return NextResponse.json(
          { error: "An account with this email already exists" },
          { status: 409 }
        );
      }
    }
    if (phoneVal) {
      const existing = await prisma.user.findUnique({ where: { phone: phoneVal } });
      if (existing) {
        return NextResponse.json(
          { error: "An account with this phone number already exists" },
          { status: 409 }
        );
      }
    }

    const hashed = await hashPassword(password);

    // Create user with unverified status
    const user = await prisma.user.create({
      data: {
        email: emailVal ?? undefined,
        phone: phoneVal ?? undefined,
        password: hashed,
        name: name ? String(name).trim() || undefined : undefined,
        // Verification status will be null until verified
        emailVerified: null,
        phoneVerified: null,
      },
    });

    // Handle email verification
    if (emailVal) {
      const token = generateToken();

      // Store verification token
      await prisma.verificationOTP.create({
        data: {
          identifier: emailVal,
          otpHash: token, // For email, we store the full token
          userId: user.id,
          expiresAt: new Date(Date.now() + EMAIL_VERIFICATION_EXPIRY_MS),
          type: "email_verification",
        },
      });

      // Send verification email
      const emailResult = await sendEmailVerification(emailVal, token);
      if (!emailResult.success) {
        // Clean up if email fails
        await prisma.user.delete({ where: { id: user.id } });
        await prisma.verificationOTP.deleteMany({
          where: { identifier: emailVal, type: "email_verification" },
        });
        return NextResponse.json(
          { error: emailResult.error || "Failed to send verification email" },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Account created! Please check your email to verify your account.",
        verificationType: "email",
        email: emailVal,
      });
    }

    // Handle phone verification
    if (phoneVal) {
      // Check rate limit
      const rateLimit = await checkOtpRequestRateLimit(phoneVal, "phone_login");
      if (!rateLimit.allowed) {
        await prisma.user.delete({ where: { id: user.id } });
        return NextResponse.json(
          { error: "Too many verification attempts. Please try again later." },
          { status: 429 }
        );
      }

      const otp = generateOtp(); // 4-digit cryptographically secure
      const otpHash = await hashOtp(otp);

      // Store OTP
      await prisma.verificationOTP.create({
        data: {
          identifier: phoneVal,
          otpHash,
          userId: user.id,
          expiresAt: new Date(Date.now() + PHONE_OTP_EXPIRY_MS),
          type: "phone_login",
        },
      });

      // Send OTP via SMS
      const smsResult = await sendSmsOtp(phoneVal, otp, "verification");
      if (!smsResult.success) {
        // Clean up if SMS fails
        await prisma.user.delete({ where: { id: user.id } });
        await prisma.verificationOTP.deleteMany({
          where: { identifier: phoneVal, type: "phone_login" },
        });
        return NextResponse.json(
          { error: smsResult.error || "Failed to send verification SMS" },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Account created! Please verify your phone number.",
        verificationType: "phone",
        phone: phoneVal,
      });
    }

    return NextResponse.json({
      id: user.id,
      email: user.email,
      phone: user.phone,
      name: user.name,
    });
  } catch (e) {
    console.error("Register error:", e);
    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 }
    );
  }
}
