
export interface Recipe {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  healthScore: number;
  summary: string;
  extendedIngredients: Ingredient[];
  analyzedInstructions: AnalyzedInstruction[];
  aggregateLikes: number;
  nutrition: {
    nutrients: Nutrient[];
  };
}

export interface Nutrient {
    name: string;
    amount: number;
    unit: string;
}

export interface Ingredient {
  id: number;
  aisle: string;
  image: string;
  consistency: string;
  name: string;
  nameClean: string;
  original: string;
  originalName: string;
  amount: number;
  unit: string;
  meta: string[];
}

export interface AnalyzedInstruction {
  name: string;
  steps: Step[];
}

export interface Step {
  number: number;
  step: string;
  ingredients: { id: number; name: string; localizedName: string; image: string }[];
  equipment: { id: number; name: string; localizedName: string; image: string }[];
  length?: { number: number; unit: string };
}

export interface Product {
    id: number;
    title: string;
    image: string;
}

export interface PlannerItem {
    day: string;
    meal: 'Breakfast' | 'Lunch' | 'Dinner';
    recipe: Recipe;
}

export interface GroceryItem {
    id: number;
    name: string;
    amount: number;
    unit: string;
    aisle: string;
    checked: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  image?: string; // base64 image for user messages
  sources?: GroundingSource[];
  isLoading?: boolean;
}

export interface GroundingSource {
    uri: string;
    title: string;
}

export interface ExtractedRecipe {
  id: string; // uuid
  title: string;
  summary: string;
  ingredients: string[];
  instructions: string;
  sourceUrl: string;
  image: string;
  readyInMinutes?: number;
  calories?: number;
  category?: string;
}