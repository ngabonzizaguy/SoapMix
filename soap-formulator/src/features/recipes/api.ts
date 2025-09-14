import { httpGet } from '@/lib/http'
import type { Recipe } from '@/types'

export const RecipesAPI = {
  list: () => httpGet<Recipe[]>('/db/recipes'),
  get: (id: string) => httpGet<Recipe[]>('/db/recipes').then((r) => r.find((x) => x.id === id)!),
}

