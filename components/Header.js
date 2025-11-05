"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-gray-800">
      <div className="container mx-auto px-4 py-3 flex items-center gap-4">
        <button
          onClick={() => router.push("/")}
          className="text-2xl font-bold text-white hover:opacity-80 transition-opacity shrink-0"
        >
          NL
        </button>

        <form onSubmit={handleSearch} className="flex-1 max-w-2xl">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-full px-4 py-2 pr-10 bg-gray-800 text-white placeholder-gray-400 rounded-full focus:outline-none focus:bg-gray-700 transition-colors"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <Search className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </form>
      </div>
    </header>
  );
}
