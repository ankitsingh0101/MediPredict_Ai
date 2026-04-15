"use client";

import { useState, useEffect } from "react";
import ResultCard from "./ResultCard";
import SymptomSearch from "@/components/SymptomSearch";
import { predictDisease, getSymptoms } from "@/libs/api";

export default function SymptomForm() {
  const [allSymptoms, setAllSymptoms] = useState<string[]>([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadSymptoms = async () => {
      const data = await getSymptoms();
      setAllSymptoms(data);
    };
    loadSymptoms();
  }, []);

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const res = await predictDisease(selectedSymptoms);
      setResult(res.predictions);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  // 🔥 LOADING
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // 🔥 RESULT
  if (result) {
    return <ResultCard predictions={result} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">

      <div className="w-full max-w-2xl">

        {/* 🔥 HEADER (Same as landing style) */}
        <div className="mb-10 text-center">
          <h1 className="text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Symptom Checker
          </h1>

          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            Enter your symptoms and get accurate AI-powered disease predictions instantly.
          </p>
        </div>

        {/* 🔥 MAIN CARD */}
        <div className="bg-white/70 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-gray-200">

          {/* 🔍 Search */}
          <SymptomSearch
            symptoms={allSymptoms}
            onSelect={(symptom) => {
              if (!selectedSymptoms.includes(symptom)) {
                setSelectedSymptoms([...selectedSymptoms, symptom]);
              }
            }}
          />

          {/* ✅ Selected Symptoms */}
          <div className="flex flex-wrap gap-2 mt-4">
            {selectedSymptoms.map((s) => (
              <div
                key={s}
                className="flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
              >
                <span>{s}</span>

                {/* ❌ Remove button */}
                <button
                  onClick={() =>
                    setSelectedSymptoms(selectedSymptoms.filter((item) => item !== s))
                  }
                  className="text-blue-500 hover:text-red-500 font-bold"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* 🔥 Button */}
          <button
            onClick={handleSubmit}
            className="mt-8 w-full bg-blue-600 text-white py-4 rounded-2xl font-semibold text-lg shadow-lg hover:bg-blue-700 hover:scale-105 transition"
          >
            Predict Disease →
          </button>

        </div>

      </div>
    </div>
  );
}