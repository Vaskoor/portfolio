import { NextResponse } from "next/server";
import { profile } from "@/lib/portfolio/data";

export async function GET() {
  return NextResponse.json({
    name: profile.name,
    email: profile.email,
    location: profile.location,
    availability: profile.availability,
    domain: profile.domain,
    github: profile.githubUrl,
  });
}
