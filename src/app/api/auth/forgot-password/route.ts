import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizePhone, generateToken, generateOtp } from "@/lib/auth-utils";
import { sendPasswordResetEmail } from "@/lib/email";
import { sendSmsOtp } from "@/lib/sms";

const EMAIL_TOKEN_EXPIRY_MS = 60 * 60 * 1000;       // 1 hour
const PHONE_OTP_EXPIRY_MS = 10 * 60 * 1000;         // 10 minutes

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, phone, type } = body as {
      email?: string;
      phone?: string;
      type?: "email" | "phone";
    };

    const useEmail = type === "email" || (!!email && !phone);
    const usePhone = type === "phone" || (!!phone && !email);

    if (useEmail && email) {
      const emailVal = String(email).trim().toLowerCase();
      console.log("[forgot-password] Looking up user by email:", emailVal);
      const user = await prisma.user.findUnique({ where: { email: emailVal } });
      if (!user) {
        console.log("[forgot-password] No user found for email:", emailVal);
        return NextResponse.json(
          { error: "No account found with this email address." },
          { status: 404 }
        );
      }
      console.log("[forgot-password] User found:", user.id, "- sending email to:", user.email);

      // Delete any existing email reset tokens for this user
      await prisma.passwordResetToken.deleteMany({
        where: { userId: user.id, type: "email" },
      });

      const token = generateToken();
      await prisma.passwordResetToken.create({
        data: {
          token,
          userId: user.id,
          expiresAt: new Date(Date.now() + EMAIL_TOKEN_EXPIRY_MS),
          type: "email",
        },
      });

      const result = await sendPasswordResetEmail(user.email!, token);
      if (!result.success) {
        await prisma.passwordResetToken.deleteMany({
          where: { token, userId: user.id },
        });
        return NextResponse.json(
          { error: result.error || "Failed to send email" },
          { status: 502 }
        );
      }

      return NextResponse.json({
        message: "If an account exists with this email, you will receive a reset link.",
        channel: "email",
      });
    }

    if (usePhone && phone) {
      const phoneVal = normalizePhone(String(phone));
      const user = await prisma.user.findUnique({ where: { phone: phoneVal } });
      if (!user) {
        return NextResponse.json(
          { error: "No account found with this phone number." },
          { status: 404 }
        );
      }

      const otp = generateOtp();
      await prisma.passwordResetToken.deleteMany({
        where: { userId: user.id, type: "phone" },
      });
      await prisma.passwordResetToken.create({
        data: {
          token: otp,
          userId: user.id,
          expiresAt: new Date(Date.now() + PHONE_OTP_EXPIRY_MS),
          type: "phone",
        },
      });

      const result = await sendSmsOtp(user.phone!, otp, "password_reset");
      if (!result.success) {
        await prisma.passwordResetToken.deleteMany({
          where: { token: otp, userId: user.id },
        });
        return NextResponse.json(
          { error: result.error || "Failed to send SMS" },
          { status: 502 }
        );
      }

      return NextResponse.json({
        message: "If an account exists with this number, you will receive an OTP.",
        channel: "phone",
      });
    }

    return NextResponse.json(
      { error: "Provide email or phone and type (email | phone)" },
      { status: 400 }
    );
  } catch (e) {
    console.error("Forgot password error:", e);
    return NextResponse.json(
      { error: "Request failed" },
      { status: 500 }
    );
  }
}
