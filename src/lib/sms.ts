import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_PHONE_NUMBER;

type OtpPurpose = "verification" | "password_reset";

function getOtpMessage(otp: string, purpose: OtpPurpose): string {
  if (purpose === "password_reset") {
    return `Your ShareBazaar password reset code is: ${otp}. It expires in 5 minutes.`;
  }
  // For first-time verification or login
  return `Your ShareBazaar verification code is: ${otp}. It expires in 5 minutes.`;
}

export async function sendSmsOtp(
  phone: string,
  otp: string,
  purpose: OtpPurpose = "verification"
): Promise<{ success: boolean; error?: string }> {
  if (!accountSid || !authToken || !fromNumber) {
    return { success: false, error: "SMS not configured" };
  }
  const client = twilio(accountSid, authToken);
  try {
    await client.messages.create({
      body: getOtpMessage(otp, purpose),
      from: fromNumber,
      to: phone,
    });
    return { success: true };
  } catch (e) {
    const err = e as { message?: string };
    return { success: false, error: err.message || "Failed to send SMS" };
  }
}
