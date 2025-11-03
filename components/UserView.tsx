import React, { useState } from 'react';
import { GeminiResponse } from '../types';
import { analyzeDietAndGeneratePlan } from '../services/geminiService';
import DietInputForm from './DietInputForm';
import DietPlanDisplay from './DietPlanDisplay';
import NutrientTracker from './NutrientTracker';

const UserView: React.FC = () => {
  const [dietInput, setDietInput] = useState<string>('For lunch, I had a peanut butter and jelly sandwich on white bread, a bag of potato chips, and a can of soda.');
  const [geminiResponse, setGeminiResponse] = useState<GeminiResponse | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dietInput.trim()) {
      // Simple validation, though the main error state is removed.
      alert('Please describe what you ate.');
      return;
    }
    const response = analyzeDietAndGeneratePlan(dietInput);
    setGeminiResponse(response);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Your Personal Nutritionist</h2>
        <p className="mt-4 text-lg text-gray-600">
          Describe a recent meal, and we'll analyze it and create a balanced diet plan for you.
        </p>
      </div>

      <DietInputForm
        value={dietInput}
        onChange={(e) => setDietInput(e.target.value)}
        onSubmit={handleSubmit}
      />

      {geminiResponse && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mt-8">
            <div className="lg:col-span-1 space-y-6">
                 {geminiResponse.analysis && <NutrientTracker analysis={geminiResponse.analysis} />}
            </div>
            <div className="lg:col-span-2">
                {geminiResponse.plan && <DietPlanDisplay plan={geminiResponse.plan} />}
            </div>
        </div>
      )}
    </div>
  );
};

export default UserView;