import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { compare } from "bcryptjs";
import { normalizePhone } from "@/lib/auth-utils";

/** Only these paths are allowed without a session. All other routes require auth. */
export const PUBLIC_PATHS = [
  "/",
  "/sign-in",
  "/sign-in/forgot-password",
  "/sign-in/reset-link",
  "/sign-in/reset-password",
  "/sign-in/sign-up",
] as const;

export function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  basePath: "/api/auth",
  trustHost: true,
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/sign-in",
  },
  providers: [
    Credentials({
      id: "credentials",
      name: "Email or Phone",
      credentials: {
        email: { label: "Email", type: "email" },
        phone: { label: "Phone", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.password) return null;
        const password = String(credentials.password);

        const rawEmail = credentials.email != null ? String(credentials.email).trim().toLowerCase() : "";
        const rawPhone = credentials.phone != null ? String(credentials.phone).trim() : "";
        const email = rawEmail && rawEmail !== "undefined" ? rawEmail : null;
        const phone = rawPhone && rawPhone !== "undefined" ? normalizePhone(rawPhone) : null;

        if (!email && !phone) return null;

        const user = await prisma.user.findFirst({
          where: email ? { email } : { phone },
        });
        if (!user || !user.password) return null;

        // SECURITY: Check verification status before allowing login
        if (email && !user.emailVerified) {
          throw new Error("Email not verified. Please check your inbox for the verification link.");
        }

        if (phone && !user.phoneVerified) {
          throw new Error("Phone not verified. Please verify your phone number first.");
        }

        const valid = await compare(password, user.password);
        if (!valid) return null;

        return {
          id: user.id,
          name: user.name ?? undefined,
          email: user.email ?? undefined,
          image: user.image ?? undefined,
        };
      },
    }),
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
      allowDangerousEmailAccountLinking: true,
      authorization: {
        params: {
          prompt: "select_account",
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account, trigger }) {
      console.log("🔑 [JWT] Callback triggered", { trigger, hasUser: !!user, hasAccount: !!account });
      if (user) {
        console.log("🔑 [JWT] User object received:", { id: user.id, email: user.email, name: user.name });
        token.id = user.id;
        token.email = user.email ?? undefined;
        token.name = user.name ?? undefined;
        token.picture = user.image ?? undefined;
        console.log("🔑 [JWT] Token updated with user data");
      }
      console.log("🔑 [JWT] Returning token:", { id: token.id, email: token.email });
      return token;
    },
    async session({ session, token }) {
      console.log("👤 [SESSION] Callback triggered");
      console.log("👤 [SESSION] Token data:", { id: token.id, email: token.email });
      if (session.user) {
        session.user.id = token.id as string;
        session.user.email = (token.email ?? undefined) as string;
        console.log("👤 [SESSION] Session updated:", { id: session.user.id, email: session.user.email });
      }
      console.log("👤 [SESSION] Returning session");
      return session;
    },
  },
});

