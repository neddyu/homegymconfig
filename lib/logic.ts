import { UserInputs, BudgetTier, RecommendedSetup, Product, Category } from './types';
import { products } from './products';

/**
 * Determines budget tier based on budget amount
 */
export function getBudgetTier(budget: number): BudgetTier {
  if (budget >= 2500) return 'Premium';
  if (budget >= 1000) return 'Full';
  if (budget >= 500) return 'Starter';
  return 'Minimalist';
}

/**
 * Maps space bucket to space hint for product matching
 */
function spaceBucketToHint(spaceBucket: string): 'tight' | 'medium' | 'large' | 'any' {
  if (spaceBucket === '<50' || spaceBucket === '50-100') return 'tight';
  if (spaceBucket === '100-200') return 'medium';
  return 'large';
}

/**
 * Checks if a product matches the user's criteria
 */
function productMatches(
  product: Product,
  tier: BudgetTier,
  spaceHint: 'tight' | 'medium' | 'large' | 'any',
  experience: string,
  category: Category
): boolean {
  // Must match category
  if (product.category !== category) return false;

  // Must match or be below the tier (can use lower tier products)
  const tierOrder: BudgetTier[] = ['Minimalist', 'Starter', 'Full', 'Premium'];
  const productTierIndex = tierOrder.indexOf(product.tier);
  const userTierIndex = tierOrder.indexOf(tier);
  if (productTierIndex > userTierIndex) return false;

  // Space hint must match if specified
  if (product.spaceHint && product.spaceHint !== 'any') {
    if (spaceHint === 'tight' && product.spaceHint !== 'tight') {
      // For tight spaces, only allow tight or any products
      return false;
    }
    if (spaceHint === 'medium' && product.spaceHint === 'large') {
      return false;
    }
  }

  // Experience level check
  if (product.expMin) {
    const expOrder = ['Beginner', 'Intermediate', 'Advanced'];
    const productExpIndex = expOrder.indexOf(product.expMin);
    const userExpIndex = expOrder.indexOf(experience);
    if (productExpIndex > userExpIndex) return false;
  }

  return true;
}

/**
 * Selects the best product for a category based on tier (prefer higher tier within budget)
 */
function selectProductForCategory(
  category: Category,
  tier: BudgetTier,
  spaceHint: 'tight' | 'medium' | 'large' | 'any',
  experience: string
): Product | undefined {
  const matching = products.filter(p => productMatches(p, tier, spaceHint, experience, category));

  if (matching.length === 0) return undefined;

  // Prefer products at the user's tier, then highest tier below
  const tierOrder: BudgetTier[] = ['Minimalist', 'Starter', 'Full', 'Premium'];
  const userTierIndex = tierOrder.indexOf(tier);

  // Sort by tier (closest to user tier first)
  matching.sort((a, b) => {
    const aIndex = tierOrder.indexOf(a.tier);
    const bIndex = tierOrder.indexOf(b.tier);
    const aDiff = Math.abs(aIndex - userTierIndex);
    const bDiff = Math.abs(bIndex - userTierIndex);
    if (aDiff !== bDiff) return aDiff - bDiff;
    // If same distance, prefer higher tier
    return bIndex - aIndex;
  });

  return matching[0];
}

/**
 * Main configuration logic: chooses products based on user inputs
 */
export function chooseProducts(inputs: UserInputs): RecommendedSetup {
  const tier = getBudgetTier(inputs.budget);
  const spaceHint = spaceBucketToHint(inputs.spaceBucket);

  // Special handling for Minimalist tier
  if (tier === 'Minimalist') {
    // For very low budgets, skip rack and barbell, focus on adjustable dumbbells
    const plates = selectProductForCategory('plates', tier, spaceHint, inputs.experience);
    const bench = selectProductForCategory('bench', tier, spaceHint, inputs.experience);
    const accessory = selectProductForCategory('accessory', tier, spaceHint, inputs.experience);

    const total = (plates?.estPrice || 0) + (bench?.estPrice || 0) + (accessory?.estPrice || 0);

    return {
      plates,
      bench,
      accessory,
      totalEstPrice: total,
    };
  }

  // For Starter and above, include rack and barbell
  const rack = selectProductForCategory('rack', tier, spaceHint, inputs.experience);
  const barbell = selectProductForCategory('barbell', tier, spaceHint, inputs.experience);
  const plates = selectProductForCategory('plates', tier, spaceHint, inputs.experience);
  const bench = selectProductForCategory('bench', tier, spaceHint, inputs.experience);
  const accessory = selectProductForCategory('accessory', tier, spaceHint, inputs.experience);

  // Calculate total
  const total =
    (rack?.estPrice || 0) +
    (barbell?.estPrice || 0) +
    (plates?.estPrice || 0) +
    (bench?.estPrice || 0) +
    (accessory?.estPrice || 0);

  return {
    rack,
    barbell,
    plates,
    bench,
    accessory,
    totalEstPrice: total,
  };
}

