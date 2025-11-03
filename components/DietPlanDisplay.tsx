
import React from 'react';
import { DietPlan, Meal } from '../types';
import { SunIcon, MoonIcon, UtensilsIcon, CookieIcon } from './icons/Icons';

interface DietPlanDisplayProps {
  plan: DietPlan;
}

const MealCard: React.FC<{ meal: Meal; icon: React.ReactNode }> = ({ meal, icon }) => (
  <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 h-full flex flex-col">
    <div className="flex items-center space-x-3 mb-3">
      {icon}
      <h4 className="text-xl font-bold text-gray-800">{meal.title}</h4>
    </div>
    <p className="text-gray-600 flex-grow">{meal.description}</p>
    <p className="mt-4 text-sm text-emerald-800 bg-emerald-100 p-2 rounded-md">
      <strong>Why this helps:</strong> {meal.justification}
    </p>
  </div>
);

const DietPlanDisplay: React.FC<DietPlanDisplayProps> = ({ plan }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Your Personalized Diet Plan</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MealCard meal={plan.breakfast} icon={<SunIcon className="h-7 w-7 text-amber-500" />} />
        <MealCard meal={plan.lunch} icon={<UtensilsIcon className="h-7 w-7 text-sky-500" />} />
        <MealCard meal={plan.dinner} icon={<MoonIcon className="h-7 w-7 text-indigo-500" />} />
        <MealCard meal={plan.snacks} icon={<CookieIcon className="h-7 w-7 text-rose-500" />} />
      </div>
    </div>
  );
};

export default DietPlanDisplay;
