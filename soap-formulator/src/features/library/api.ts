import { httpGet } from '@/lib/http'
import type { Ingredient } from '@/types'

export const LibraryAPI = {
  list: () => httpGet<Ingredient[]>('/db/ingredients'),
  get: (id: string) => httpGet<Ingredient[]>('/db/ingredients').then((r) => r.find((x) => x.id === id)!),
}

