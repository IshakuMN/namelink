"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import WordGrid from "@/components/WordGrid";
import LoadingSpinner from "@/components/LoadingSpinner";
import { getWordImages } from "@/lib/unsplash";

export default function WordPage() {
  const params = useParams();
  const router = useRouter();
  const word = decodeURIComponent(params.word);

  const [wordData, setWordData] = useState(null);
  const [relatedWords, setRelatedWords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWordData() {
      setLoading(true);
      try {
        // Fetch word definition and images
        const wordResponse = await fetch(
          `/api/word/${encodeURIComponent(word)}`
        );

        if (!wordResponse.ok) {
          throw new Error(`Failed to fetch word data: ${wordResponse.status}`);
        }

        const wordData = await wordResponse.json();

        // Generate images from the search terms
        const images = getWordImages(word, wordData.imageTerms);
        setWordData({ ...wordData, images });

        // Fetch related words
        const relatedResponse = await fetch(
          `/api/search?word=${encodeURIComponent(word)}`
        );
        const relatedData = await relatedResponse.json();
        setRelatedWords(relatedData.words || []);
      } catch (error) {
        console.error("Error fetching word data:", error);
        // Set fallback data
        setWordData({
          definition: "A fascinating word to explore and discover.",
          images: [
            { url: `https://picsum.photos/seed/${word}0/400/300`, alt: word },
            { url: `https://picsum.photos/seed/${word}1/400/300`, alt: word },
            { url: `https://picsum.photos/seed/${word}2/400/300`, alt: word },
          ],
        });
        setRelatedWords([]);
      } finally {
        setLoading(false);
      }
    }

    fetchWordData();
  }, [word]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <LoadingSpinner text={`Loading details for "${word}"...`} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-4">
        {/* Images Grid - Masonry Layout */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {/* Left column - two smaller images */}
          <div className="space-y-2">
            <div className="relative w-full aspect-4/3">
              <Image
                src={
                  wordData?.images?.[0]?.url ||
                  `https://picsum.photos/seed/${word}0/400/300`
                }
                alt={wordData?.images?.[0]?.alt || word}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="relative w-full aspect-4/3">
              <Image
                src={
                  wordData?.images?.[1]?.url ||
                  `https://picsum.photos/seed/${word}1/400/300`
                }
                alt={wordData?.images?.[1]?.alt || word}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right column - one tall image */}
          <div className="relative w-full aspect-2/3">
            <Image
              src={
                wordData?.images?.[2]?.url ||
                `https://picsum.photos/seed/${word}2/400/300`
              }
              alt={wordData?.images?.[2]?.alt || word}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Definition */}
        <div className="mb-6 px-2">
          <p className="text-sm text-gray-300 leading-relaxed">
            {wordData?.definition ||
              "A fascinating word to explore and discover."}
          </p>
        </div>

        {/* Related Words */}
        <div className="mt-8">
          <WordGrid words={relatedWords} />
        </div>
      </div>
    </div>
  );
}
