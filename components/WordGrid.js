"use client";

import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";

export default function WordGrid({ words, title }) {
  const router = useRouter();

  return (
    <div className="w-full">
      {title && (
        <h2 className="text-xl font-normal mb-4 text-white">{title}</h2>
      )}
      <div className="flex flex-col">
        {words.map((word, index) => (
          <button
            key={`${word}-${index}`}
            onClick={() => router.push(`/word/${encodeURIComponent(word)}`)}
            className="flex items-center justify-between px-4 py-3 text-left text-white hover:bg-gray-900 transition-colors border-b border-gray-800"
          >
            <span className="text-base font-normal">{word}</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );
}
