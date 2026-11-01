import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(120),
  subject: z.string().max(140).optional(),
  message: z.string().min(10).max(4000),
  budget: z.string().max(80).optional(),
  intent: z.enum(["general", "hire", "collaborate", "research"]).default("general"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid input", issues: parsed.error.issues },
        { status: 400 },
      );
    }

    // Light spam throttle: max 5 messages per email per hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recent = await db.contactMessage.count({
      where: { email: parsed.data.email, createdAt: { gte: oneHourAgo } },
    });
    if (recent >= 5) {
      return NextResponse.json(
        { ok: false, error: "Too many messages. Please try again later." },
        { status: 429 },
      );
    }

    const record = await db.contactMessage.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject ?? null,
        message: parsed.data.message,
        budget: parsed.data.budget ?? null,
        intent: parsed.data.intent,
      },
    });

    return NextResponse.json({
      ok: true,
      id: record.id,
      receivedAt: record.createdAt,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Failed to save message", detail: String(err) },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const messages = await db.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        id: true,
        name: true,
        subject: true,
        intent: true,
        read: true,
        createdAt: true,
      },
    });
    return NextResponse.json({ messages });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to load messages", detail: String(err) },
      { status: 500 },
    );
  }
}
