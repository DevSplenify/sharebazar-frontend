import { prisma } from "@/lib/prisma";

// Rate limiting configuration
const RATE_LIMITS = {
  OTP_REQUEST: {
    maxAttempts: 5,
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
  OTP_VERIFY: {
    maxAttempts: 5,
    windowMs: 15 * 60 * 1000, // 15 minutes
  },
  PASSWORD_RESET: {
    maxAttempts: 3,
    windowMs: 60 * 60 * 1000, // 1 hour
  },
};

interface RateLimitResult {
  allowed: boolean;
  remaining?: number;
  resetAt?: Date;
}

/**
 * Check if identifier (email/phone) has exceeded rate limit for OTP requests
 */
export async function checkOtpRequestRateLimit(
  identifier: string,
  type: "phone_login" | "email_verification"
): Promise<RateLimitResult> {
  const config = RATE_LIMITS.OTP_REQUEST;
  const since = new Date(Date.now() - config.windowMs);

  // Count recent OTP requests for this identifier
  const count = await prisma.verificationOTP.count({
    where: {
      identifier,
      type,
      createdAt: { gte: since },
    },
  });

  if (count >= config.maxAttempts) {
    const oldest = await prisma.verificationOTP.findFirst({
      where: {
        identifier,
        type,
        createdAt: { gte: since },
      },
      orderBy: { createdAt: "asc" },
    });

    return {
      allowed: false,
      remaining: 0,
      resetAt: oldest ? new Date(oldest.createdAt.getTime() + config.windowMs) : new Date(),
    };
  }

  return {
    allowed: true,
    remaining: config.maxAttempts - count,
  };
}

/**
 * Check if OTP verification attempts have been exceeded
 */
export async function checkOtpVerifyRateLimit(otpId: string): Promise<RateLimitResult> {
  const config = RATE_LIMITS.OTP_VERIFY;

  const otp = await prisma.verificationOTP.findUnique({
    where: { id: otpId },
    select: { attempts: true, createdAt: true },
  });

  if (!otp) {
    return { allowed: false };
  }

  if (otp.attempts >= config.maxAttempts) {
    return {
      allowed: false,
      remaining: 0,
      resetAt: new Date(otp.createdAt.getTime() + config.windowMs),
    };
  }

  return {
    allowed: true,
    remaining: config.maxAttempts - otp.attempts,
  };
}

/**
 * Increment OTP verification attempt count
 */
export async function incrementOtpAttempts(otpId: string): Promise<void> {
  await prisma.verificationOTP.update({
    where: { id: otpId },
    data: { attempts: { increment: 1 } },
  });
}

/**
 * Clean up expired OTP records (call periodically or before queries)
 */
export async function cleanupExpiredOTPs(): Promise<void> {
  await prisma.verificationOTP.deleteMany({
    where: {
      expiresAt: { lt: new Date() },
    },
  });
}
