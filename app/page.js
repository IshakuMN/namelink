"use client";

import { useEffect, useState } from "react";
import WordGrid from "@/components/WordGrid";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function Home() {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTrendingWords() {
      try {
        const response = await fetch("/api/trending");
        const data = await response.json();
        setWords(data.words || []);
      } catch (error) {
        console.error("Error fetching trending words:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchTrendingWords();
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-0 py-0">
        {/* Trending Words */}
        <div>
          {loading ? (
            <div className="flex items-center justify-center min-h-screen">
              <LoadingSpinner text="Loading trending words..." />
            </div>
          ) : (
            <WordGrid words={words} />
          )}
        </div>
      </div>
    </div>
  );
}
