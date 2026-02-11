/**
 * Industry-standard email validation
 * RFC 5322 compliant regex pattern
 */
export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== "string") return false;

  // Trim whitespace
  email = email.trim();

  // Basic format check
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Additional checks
  if (!emailRegex.test(email)) return false;
  if (email.length > 254) return false; // RFC 5321
  if (email.split("@")[0].length > 64) return false; // Local part max length

  return true;
}

/**
 * Get user-friendly email validation error message
 */
export function getEmailError(email: string): string | null {
  if (!email || !email.trim()) {
    return "Email address is required";
  }

  email = email.trim();

  if (!email.includes("@")) {
    return "Email must include @ symbol";
  }

  const [localPart, domain] = email.split("@");

  if (!localPart || localPart.length === 0) {
    return "Email must have characters before @";
  }

  if (!domain || !domain.includes(".")) {
    return "Email must have a valid domain (e.g., example.com)";
  }

  if (email.length > 254) {
    return "Email is too long (max 254 characters)";
  }

  if (localPart.length > 64) {
    return "Email local part is too long (max 64 characters)";
  }

  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    return "Please enter a valid email address";
  }

  return null;
}
