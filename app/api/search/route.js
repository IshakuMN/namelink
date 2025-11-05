import { NextResponse } from "next/server";
import { getRelatedWords } from "@/lib/gemini";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const word = searchParams.get("word");

    if (!word) {
      return NextResponse.json(
        { error: "Word parameter is required" },
        { status: 400 }
      );
    }

    const relatedWords = await getRelatedWords(word, 20);
    return NextResponse.json({ words: relatedWords });
  } catch (error) {
    console.error("Error in search API:", error);
    return NextResponse.json(
      { error: "Failed to search for related words" },
      { status: 500 }
    );
  }
}
