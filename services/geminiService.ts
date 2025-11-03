import { GeminiResponse } from '../types';

/**
 * Returns a static, predefined diet plan and analysis.
 * This function provides a hardcoded response to demonstrate the UI
 * without making a real or simulated API call.
 * @param _dietaryInput - The user's dietary input string (unused).
 * @returns A static GeminiResponse object with a full meal plan.
 */
export const analyzeDietAndGeneratePlan = (_dietaryInput: string): GeminiResponse => {
  console.log('Returning static meal recommendation.');
  
  return {
    analysis: {
      summary: "The analyzed meal, consisting of a peanut butter and jelly sandwich, chips, and soda, is high in simple carbohydrates and sugars but lacks essential vitamins and fiber. The following plan focuses on incorporating more whole foods.",
      potential_deficiencies: ["Fiber", "Vitamin C", "Potassium", "Lean Protein"],
      nutrient_breakdown: [
        { name: 'Protein', value: 15, unit: 'g', rdi: 50 },
        { name: 'Carbs', value: 80, unit: 'g', rdi: 130 },
        { name: 'Fat', value: 25, unit: 'g', rdi: 70 },
        { name: 'Fiber', value: 5, unit: 'g', rdi: 30 },
        { name: 'Vitamin C', value: 10, unit: 'mg', rdi: 90 },
      ]
    },
    plan: {
      breakfast: {
        title: "Oatmeal with Berries",
        description: "A warm bowl of rolled oats topped with mixed berries (like blueberries and strawberries) and a sprinkle of chia seeds.",
        justification: "Provides complex carbohydrates for sustained energy and fiber for digestive health. Berries add antioxidants and essential vitamins."
      },
      lunch: {
        title: "Grilled Chicken Salad",
        description: "A large salad with mixed greens, grilled chicken breast, cherry tomatoes, cucumbers, bell peppers, and a light vinaigrette dressing.",
        justification: "A great source of lean protein, fiber, and a wide array of vitamins and minerals. It's a much more balanced option than the sandwich."
      },
      dinner: {
        title: "Salmon with Quinoa & Broccoli",
        description: "Baked salmon fillet served with a side of quinoa and steamed broccoli.",
        justification: "Salmon is rich in omega-3 fatty acids, crucial for brain health. Quinoa is a complete protein, and broccoli is packed with vitamins C and K."
      },
      snacks: {
        title: "Apple Slices with Almond Butter",
        description: "Crisp apple slices served with a tablespoon of natural almond butter.",
        justification: "A healthy and satisfying snack that combines fiber from the apple with healthy fats and protein from the almond butter, preventing energy crashes."
      }
    }
  };
};