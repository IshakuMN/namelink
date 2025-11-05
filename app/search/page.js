"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import WordGrid from "@/components/WordGrid";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get("q");

  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) {
      router.push("/");
      return;
    }

    async function fetchRelatedWords() {
      setLoading(true);
      try {
        const response = await fetch(
          `/api/search?word=${encodeURIComponent(query)}`
        );
        const data = await response.json();
        setWords(data.words || []);
      } catch (error) {
        console.error("Error fetching related words:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchRelatedWords();
  }, [query, router]);

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-0 py-0">
        {/* Results */}
        <div>
          {loading ? (
            <div className="flex items-center justify-center min-h-screen">
              <LoadingSpinner text={`Finding words related to "${query}"...`} />
            </div>
          ) : (
            <>
              {words.length > 0 ? (
                <WordGrid words={words} />
              ) : (
                <div className="text-center py-12 px-4">
                  <p className="text-gray-400 text-base">
                    No related words found. Try a different search term.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
