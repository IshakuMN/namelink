import { NextResponse } from "next/server";
import { getWordDefinition, getImageSearchTerms } from "@/lib/gemini";

export async function GET(request, { params }) {
  try {
    // Await params in Next.js 15+
    const { word } = await params;

    if (!word) {
      return NextResponse.json(
        { error: "Word parameter is required" },
        { status: 400 }
      );
    }

    const [definition, imageTerms] = await Promise.all([
      getWordDefinition(word),
      getImageSearchTerms(word),
    ]);

    return NextResponse.json({
      word,
      definition,
      imageTerms,
    });
  } catch (error) {
    console.error("Error in word detail API:", error);
    return NextResponse.json(
      { error: "Failed to fetch word details", details: error.message },
      { status: 500 }
    );
  }
}
