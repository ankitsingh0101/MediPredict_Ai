"use client";

import { useState } from "react";

type Props = {
  symptoms: string[];
  onSelect: (symptom: string) => void;
};

export default function SymptomSearch({ symptoms, onSelect }: Props) {
  const [query, setQuery] = useState("");

  const filtered = symptoms.filter((s) =>
    s.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mb-4">
      
      {/* 🔍 Input */}
      <input
        type="text"
        placeholder="Search symptoms (e.g. fever, headache)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* 📋 Suggestions */}
      {query && (
        <div className="bg-white border border-gray-200 mt-2 rounded-lg max-h-40 overflow-y-auto shadow text-gray-800">
          {filtered.slice(0, 10).map((symptom) => (
            <div
              key={symptom}
              onClick={() => {
                onSelect(symptom);
                setQuery("");
              }}
              className="p-2 hover:bg-blue-100 cursor-pointer text-gray-800"
            >
              {symptom}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}