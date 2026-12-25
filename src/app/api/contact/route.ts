import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Contact form API route.
 *
 * Validates input and emails the submission through Gmail SMTP.
 * Requires SMTP_USER and SMTP_PASSWORD (a Gmail app password).
 */

interface ContactBody {
  name: string;
  email: string;
  message: string;
}

function validateBody(body: unknown): ContactBody | null {
  if (!body || typeof body !== "object") return null;
  const { name, email, message } = body as Record<string, unknown>;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return null;
  }
  if (!name.trim() || !email.trim() || !message.trim()) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  if (message.length > 5000) return null;
  return { name: name.trim(), email: email.trim(), message: message.trim() };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = validateBody(body);

    if (!data) {
      return NextResponse.json(
        { error: "Invalid form data. Please check all fields." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL || "maliksaddique139@gmail.com",
      replyTo: { name: data.name, address: data.email },
      subject: `Portfolio contact from ${data.name}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your message has been received.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[Contact] Failed to send email:", err);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
