"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Prediction = {
  disease: string;
  confidence: number;
};

export default function PredictionChart({
  predictions,
}: {
  predictions: Prediction[];
}) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Confidence Analysis
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={predictions}>
          <XAxis dataKey="disease" tick={{ fontSize: 12 }} />
          <YAxis />
          <Tooltip />
          <Bar dataKey="confidence" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}