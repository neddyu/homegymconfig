export type Goal = 'Strength' | 'CrossFit' | 'Conditioning' | 'General';
export type SpaceBucket = '<50' | '50-100' | '100-200' | '200+';
export type Experience = 'Beginner' | 'Intermediate' | 'Advanced';
export type BudgetTier = 'Minimalist' | 'Starter' | 'Full' | 'Premium';
export type Category = 'rack' | 'barbell' | 'plates' | 'bench' | 'accessory';

export interface Product {
  id: string;
  category: Category;
  name: string;
  brand: string;
  estPrice: number;
  tier: BudgetTier;
  spaceHint?: 'tight' | 'medium' | 'large' | 'any';
  expMin?: Experience;
  url: string;
  notes?: string;
  why?: string; // Short explanation for why this product was chosen
}

export interface UserInputs {
  goal: Goal;
  budget: number;
  spaceBucket: SpaceBucket;
  experience: Experience;
  ownsEquipment: boolean;
  ownedNotes?: string;
}

export interface RecommendedSetup {
  rack?: Product;
  barbell?: Product;
  plates?: Product;
  bench?: Product;
  accessory?: Product;
  totalEstPrice: number;
}

