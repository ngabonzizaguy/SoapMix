import { httpGet } from '@/lib/http'
import type { TestEntry } from '@/types'

export const TestsAPI = {
  list: () => httpGet<TestEntry[]>('/db/tests'),
}

