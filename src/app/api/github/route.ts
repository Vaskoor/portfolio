import { NextResponse } from "next/server";
import { getGitHubData } from "@/lib/portfolio/github";

export const dynamic = "force-dynamic";
export const revalidate = 900; // 15 minutes

export async function GET() {
  try {
    const data = await getGitHubData();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to load GitHub data", detail: String(err) },
      { status: 500 },
    );
  }
}
