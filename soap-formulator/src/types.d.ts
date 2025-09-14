export type IngredientCategory = 'surfactant' | 'builder' | 'enzyme' | 'fragrance'
export interface Ingredient {
  id: string
  name: string
  category: IngredientCategory
  purpose: string
  suppliers?: string[]
}

export interface RecipeIngredient {
  ingredientId: string
  percentage: number
}

export interface Recipe {
  id: string
  name: string
  items: RecipeIngredient[]
  estimatedCost: number
  notes?: string
  createdAt: string
}

export type WaterHardness = 'soft' | 'moderate' | 'hard'
export interface TestEntry {
  id: string
  recipeId: string
  beforeImageUrl: string
  afterImageUrl: string
  rating: number
  waterHardness: WaterHardness
  stainType: string
  notes?: string
  testedAt: string
}

export interface UserProfile {
  id: string
  name: string
  locale: 'en' | 'rw' | 'fr'
}

