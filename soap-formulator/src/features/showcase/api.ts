import { httpGet } from '@/lib/http'

export interface ShowcaseItem {
  id: string
  imageUrl: string
  tags: string[]
  rating: number
}

export const ShowcaseAPI = {
  list: () => httpGet<ShowcaseItem[]>('/db/showcase'),
}

