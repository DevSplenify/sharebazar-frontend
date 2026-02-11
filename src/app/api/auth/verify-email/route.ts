import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token");

    console.log("📧 [VERIFY-EMAIL] Starting email verification");
    console.log("📧 [VERIFY-EMAIL] Token received:", token?.substring(0, 20) + "...");

    if (!token) {
      console.log("❌ [VERIFY-EMAIL] No token provided");
      return NextResponse.json(
        { error: "Verification token is required" },
        { status: 400 }
      );
    }

    // Find the verification token
    console.log("📧 [VERIFY-EMAIL] Searching for verification record...");
    const verificationRecord = await prisma.verificationOTP.findFirst({
      where: {
        otpHash: token, // For email verification, we store the full token as hash
        type: "email_verification",
        expiresAt: { gt: new Date() },
      },
      include: { user: true },
    });

    console.log("📧 [VERIFY-EMAIL] Verification record found:", !!verificationRecord);
    if (verificationRecord) {
      console.log("📧 [VERIFY-EMAIL] User ID:", verificationRecord.userId);
      console.log("📧 [VERIFY-EMAIL] User email:", verificationRecord.user?.email);
      console.log("📧 [VERIFY-EMAIL] Current emailVerified:", verificationRecord.user?.emailVerified);
    }

    if (!verificationRecord) {
      console.log("❌ [VERIFY-EMAIL] Verification record not found or expired");
      return NextResponse.json(
        { error: "Invalid or expired verification link" },
        { status: 400 }
      );
    }

    // Mark email as verified
    console.log("📧 [VERIFY-EMAIL] Updating user emailVerified field...");
    const updatedUser = await prisma.user.update({
      where: { id: verificationRecord.userId! },
      data: { emailVerified: new Date() },
    });
    console.log("✅ [VERIFY-EMAIL] User updated successfully!");
    console.log("✅ [VERIFY-EMAIL] New emailVerified value:", updatedUser.emailVerified);

    // Delete the verification token (one-time use)
    console.log("📧 [VERIFY-EMAIL] Deleting verification token...");
    await prisma.verificationOTP.delete({
      where: { id: verificationRecord.id },
    });
    console.log("✅ [VERIFY-EMAIL] Token deleted");

    // Redirect to success page
    console.log("📧 [VERIFY-EMAIL] Redirecting to success page");
    return NextResponse.redirect(
      new URL("/sign-in/verify-email?success=true", request.url)
    );
  } catch (e) {
    console.error("❌ [VERIFY-EMAIL] Error:", e);
    return NextResponse.json(
      { error: "Verification failed" },
      { status: 500 }
    );
  }
}
