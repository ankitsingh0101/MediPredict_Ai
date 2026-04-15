"use client";
import PredictionChart from "./PredictionChart";

type Prediction = {
  disease: string;
  confidence: number;
};

export default function ResultCard({ predictions }: { predictions: Prediction[] }) {
  return (
    <div className="h-screen w-screen bg-gradient-to-br from-gray-50 to-blue-50 flex flex-col">

      {/* 🔝 Header */}
      <div className="sticky top-0 z-30 bg-white/70 backdrop-blur-md border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold text-gray-800">
          AI Disease Prediction
        </h1>

        <span className="text-sm text-gray-500">
          Results Dashboard
        </span>
      </div>

      {/* 📊 Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">

        <div className="max-w-6xl mx-auto">

          {/* Title */}
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Prediction Results
          </h2>

          {/* 🔥 CHART */}
          <div className="mb-8">
            <PredictionChart predictions={predictions.slice(0, 8)} />
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

            {/* Header */}
            <div className="grid grid-cols-2 px-6 py-4 text-sm font-semibold text-gray-500 uppercase tracking-wide border-b">
              <span>Disease</span>
              <span className="text-right">Confidence</span>
            </div>

            {/* Rows */}
            {predictions.map((p, index) => (
              <div
                key={index}
                className="grid grid-cols-2 px-6 py-4 items-center border-b last:border-none hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-3">

                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-sm font-semibold">
                    {index + 1}
                  </div>

                  <span className="text-gray-800 font-medium">
                    {p.disease}
                  </span>
                </div>

                <div className="flex justify-end items-center gap-3">

                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${p.confidence}%` }}
                    />
                  </div>

                  <span className="text-blue-600 font-semibold w-12 text-right">
                    {p.confidence}%
                  </span>
                </div>

              </div>
            ))}

          </div>

        </div>
      </div>
    </div>
  );
}