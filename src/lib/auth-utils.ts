import { hash, compare } from "bcryptjs";

const SALT_ROUNDS = 12;

export async function hashPassword(password: string): Promise<string> {
  return hash(password, SALT_ROUNDS);
}

export async function verifyPassword(password: string, hashed: string): Promise<boolean> {
  return compare(password, hashed);
}

export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length >= 10) {
    return digits.startsWith("0") ? `+92${digits.slice(1)}` : `+${digits}`;
  }
  return phone.trim();
}

export function generateToken(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(32)))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function generateOtp(): string {
  // Generate cryptographically secure 4-digit OTP (matching UI)
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  const otp = (array[0] % 9000) + 1000;
  return otp.toString();
}

// Hash OTP for secure storage
export async function hashOtp(otp: string): Promise<string> {
  return hash(otp, 10); // Lower rounds for OTP (short-lived)
}

// Verify OTP against hash
export async function verifyOtp(otp: string, otpHash: string): Promise<boolean> {
  return compare(otp, otpHash);
}
