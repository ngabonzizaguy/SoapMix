import { describe, expect, it } from 'vitest'
import { formatCurrency, sumPercentages } from '../utils'

describe('utils', () => {
  it('formats currency', () => {
    expect(formatCurrency(10, 'USD')).toBeTypeOf('string')
  })
  it('sums percentages', () => {
    expect(sumPercentages([{ percentage: 10 }, { percentage: 5 }])).toBe(15)
  })
})

