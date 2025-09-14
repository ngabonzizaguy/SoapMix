import { useState } from 'react'
import { formatCurrency } from '@/lib/utils'

export default function CostCard({ cost }: { cost: number }) {
  const [currency, setCurrency] = useState<'USD' | 'RWF'>('USD')
  const display = currency === 'USD' ? cost : Math.round(cost * 1300)
  return (
    <div className="rounded border bg-white p-4 flex items-center justify-between">
      <div>
        <div className="text-sm text-slate-600">Estimated Cost</div>
        <div className="text-lg font-semibold">{formatCurrency(display, currency)}</div>
      </div>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as 'USD' | 'RWF')}
        className="rounded border px-2 py-1"
      >
        <option value="USD">USD</option>
        <option value="RWF">RWF</option>
      </select>
    </div>
  )
}

