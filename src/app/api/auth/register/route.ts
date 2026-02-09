import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, normalizePhone } from "@/lib/auth-utils";

const MIN_PASSWORD_LENGTH = 8;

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
    const user = await prisma.user.create({
      data: {
        email: emailVal ?? undefined,
        phone: phoneVal ?? undefined,
        password: hashed,
        name: name ? String(name).trim() || undefined : undefined,
      },
    });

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
