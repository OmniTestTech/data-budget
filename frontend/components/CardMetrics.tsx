// components/CardMetrics.tsx
import React from 'react';

interface CardMetricsProps {
  title: string;
  value: number;
  percentual?: number;
}

export default function CardMetrics({ title, value, percentual }: CardMetricsProps) {
  return (
    <div className="bg-white shadow p-4 rounded-lg flex flex-col items-center">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className="text-2xl font-bold">R$ {value.toLocaleString()}</p>
      {percentual !== undefined && (
        <p className="text-sm text-gray-400">{percentual.toFixed(2)}%</p>
      )}
    </div>
  );
}
