
export interface Meal {
  title: string;
  description: string;
  justification: string;
}

export interface DietPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal;
}

export interface Nutrient {
  name: string;
  value: number;
  unit: string;
  rdi: number;
}

export interface NutrientAnalysis {
  summary: string;
  potential_deficiencies: string[];
  nutrient_breakdown: Nutrient[];
}

export interface GeminiResponse {
  analysis: NutrientAnalysis;
  plan: DietPlan;
}

export interface User {
  email: string;
}
