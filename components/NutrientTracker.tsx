
import React from 'react';
import { NutrientAnalysis } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangleIcon, CheckCircleIcon } from './icons/Icons';

interface NutrientTrackerProps {
  analysis: NutrientAnalysis;
}

const NutrientTracker: React.FC<NutrientTrackerProps> = ({ analysis }) => {
  const chartData = analysis.nutrient_breakdown.map(nutrient => ({
    name: nutrient.name,
    'Your Intake': nutrient.value,
    'RDI': nutrient.rdi,
  }));

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 space-y-6">
      <h3 className="text-2xl font-bold text-gray-900">Meal Analysis</h3>
      
      <div>
        <h4 className="font-semibold text-gray-700 mb-2">Summary</h4>
        <p className="text-gray-600 bg-gray-50 p-3 rounded-md border">{analysis.summary}</p>
      </div>

      <div>
        <h4 className="font-semibold text-gray-700 mb-2 flex items-center">
            <AlertTriangleIcon className="h-5 w-5 mr-2 text-amber-500" />
            Potential Deficiencies
        </h4>
        {analysis.potential_deficiencies.length > 0 ? (
          <ul className="list-disc list-inside space-y-1 pl-2">
            {analysis.potential_deficiencies.map((def, index) => (
              <li key={index} className="text-gray-600">{def}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600 flex items-center">
            <CheckCircleIcon className="h-5 w-5 mr-2 text-emerald-500" />
            No major deficiencies detected in this meal.
          </p>
        )}
      </div>

      <div>
        <h4 className="font-semibold text-gray-700 mb-4">Nutrient Breakdown vs. RDI</h4>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip wrapperClassName="!bg-white !border-gray-300 !rounded-md !shadow-lg" />
              <Legend />
              <Bar dataKey="Your Intake" name="Your Intake">
                {
                  chartData.map((entry, index) => {
                    const color = entry['Your Intake'] < entry['RDI'] ? '#f59e0b' : '#10b981'; // amber-500 or emerald-500
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })
                }
              </Bar>
              <Bar dataKey="RDI" fill="#9ca3af" name="Recommended Daily Intake" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default NutrientTracker;
