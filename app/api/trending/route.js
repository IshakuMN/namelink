import { NextResponse } from "next/server";
import { getTrendingWords } from "@/lib/gemini";

export async function GET() {
  try {
    const words = await getTrendingWords(30);
    return NextResponse.json({ words });
  } catch (error) {
    console.error("Error in trending API:", error);
    return NextResponse.json(
      { error: "Failed to fetch trending words" },
      { status: 500 }
    );
  }
}
