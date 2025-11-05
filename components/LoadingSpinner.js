"use client";

import { Loader2 } from "lucide-react";

export default function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
      <p className="mt-4 text-gray-600">{text}</p>
    </div>
  );
}
