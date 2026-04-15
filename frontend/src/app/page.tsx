"use client";

import { useState } from "react";
import SymptomForm from "@/components/SymptomForm";

export default function Home() {
  const [start, setStart] = useState(false);

  if (start) return <SymptomForm />;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center px-6">

      <div className="max-w-3xl w-full text-center">

        {/* Title */}
        <h1 className="text-6xl font-bold text-gray-900 tracking-tight mb-6">
          MediPredict AI
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto">
          Intelligent disease prediction powered by machine learning.
          Get accurate insights based on your symptoms instantly.
        </p>

        {/* CTA */}
        <button
          onClick={() => setStart(true)}
          className="bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:bg-blue-700 hover:scale-105 transition"
        >
          Start Diagnosis →
        </button>

      </div>
    </div>
  );
}