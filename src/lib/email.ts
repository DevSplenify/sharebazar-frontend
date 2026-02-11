import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const from = process.env.EMAIL_FROM || "onboarding@resend.dev";
const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

function passwordResetTemplate(resetUrl: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Reset your password</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5;padding:40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.08);">

          <!-- Header with brand color -->
          <tr>
            <td style="background-color:#069B7E;padding:32px 40px;text-align:center;">
              <h1 style="margin:0;font-size:24px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">
                ShareBazaar
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:40px;">
              <h2 style="margin:0 0 8px;font-size:20px;font-weight:600;color:#18181b;">
                Reset your password
              </h2>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#52525b;">
                We received a request to reset the password for your ShareBazaar account. Click the button below to choose a new password.
              </p>

              <!-- CTA Button -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding:8px 0 32px;">
                    <a href="${resetUrl}"
                       target="_blank"
                       style="display:inline-block;background-color:#069B7E;color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;padding:14px 36px;border-radius:50px;letter-spacing:0.2px;">
                      Reset Password
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#71717a;">
                This link will expire in <strong style="color:#18181b;">1 hour</strong>. If you didn't request a password reset, you can safely ignore this email — your password will remain unchanged.
              </p>

              <!-- Divider -->
              <hr style="border:none;border-top:1px solid #e4e4e7;margin:24px 0;" />

              <p style="margin:0;font-size:13px;line-height:1.5;color:#a1a1aa;">
                If the button doesn't work, copy and paste this link into your browser:
              </p>
              <p style="margin:4px 0 0;font-size:13px;line-height:1.5;word-break:break-all;">
                <a href="${resetUrl}" style="color:#069B7E;text-decoration:underline;">${resetUrl}</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#fafafa;padding:24px 40px;border-top:1px solid #f0f0f0;text-align:center;">
              <p style="margin:0 0 4px;font-size:13px;color:#a1a1aa;">
                &copy; ${new Date().getFullYear()} ShareBazaar. All rights reserved.
              </p>
              <p style="margin:0;font-size:12px;color:#d4d4d8;">
                You're receiving this because a password reset was requested for your account.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function emailVerificationTemplate(verifyUrl: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verify your email</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5;padding:40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.08);">

          <tr>
            <td style="background-color:#069B7E;padding:32px 40px;text-align:center;">
              <h1 style="margin:0;font-size:24px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">
                ShareBazaar
              </h1>
            </td>
          </tr>

          <tr>
            <td style="padding:40px;">
              <h2 style="margin:0 0 8px;font-size:20px;font-weight:600;color:#18181b;">
                Welcome to ShareBazaar!
              </h2>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#52525b;">
                Thank you for signing up. Please verify your email address to complete your registration and access all features.
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding:8px 0 32px;">
                    <a href="${verifyUrl}"
                       target="_blank"
                       style="display:inline-block;background-color:#069B7E;color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;padding:14px 36px;border-radius:50px;letter-spacing:0.2px;">
                      Verify Email Address
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#71717a;">
                This link will expire in <strong style="color:#18181b;">24 hours</strong>. If you didn't create an account, you can safely ignore this email.
              </p>

              <hr style="border:none;border-top:1px solid #e4e4e7;margin:24px 0;" />

              <p style="margin:0;font-size:13px;line-height:1.5;color:#a1a1aa;">
                If the button doesn't work, copy and paste this link into your browser:
              </p>
              <p style="margin:4px 0 0;font-size:13px;line-height:1.5;word-break:break-all;">
                <a href="${verifyUrl}" style="color:#069B7E;text-decoration:underline;">${verifyUrl}</a>
              </p>
            </td>
          </tr>

          <tr>
            <td style="background-color:#fafafa;padding:24px 40px;border-top:1px solid #f0f0f0;text-align:center;">
              <p style="margin:0 0 4px;font-size:13px;color:#a1a1aa;">
                &copy; ${new Date().getFullYear()} ShareBazaar. All rights reserved.
              </p>
              <p style="margin:0;font-size:12px;color:#d4d4d8;">
                You're receiving this because you created an account on ShareBazaar.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendEmailVerification(email: string, token: string): Promise<{ success: boolean; error?: string }> {
  const verifyUrl = `${appUrl}/api/auth/verify-email?token=${encodeURIComponent(token)}`;
  try {
    console.log("[Resend] Sending email verification:", { from, to: email });
    const { data, error } = await resend.emails.send({
      from,
      to: email,
      subject: "Verify your ShareBazaar email address",
      html: emailVerificationTemplate(verifyUrl),
    });
    if (error) {
      console.error("[Resend] API error:", error);
      return { success: false, error: error.message };
    }
    console.log("[Resend] Email sent successfully:", data);
    return { success: true };
  } catch (e) {
    console.error("[Resend] Exception:", e);
    return { success: false, error: e instanceof Error ? e.message : "Failed to send email" };
  }
}

export async function sendPasswordResetEmail(email: string, token: string): Promise<{ success: boolean; error?: string }> {
  const resetUrl = `${appUrl}/sign-in/reset-password?token=${encodeURIComponent(token)}`;
  try {
    console.log("[Resend] Sending password reset email:", { from, to: email, RESEND_API_KEY_SET: !!process.env.RESEND_API_KEY });
    const { data, error } = await resend.emails.send({
      from,
      to: email,
      subject: "Reset your ShareBazaar password",
      html: passwordResetTemplate(resetUrl),
    });
    if (error) {
      console.error("[Resend] API error:", error);
      return { success: false, error: error.message };
    }
    console.log("[Resend] Email sent successfully:", data);
    return { success: true };
  } catch (e) {
    console.error("[Resend] Exception:", e);
    return { success: false, error: e instanceof Error ? e.message : "Failed to send email" };
  }
}
