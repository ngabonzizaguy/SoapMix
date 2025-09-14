import { useMemo, useState } from 'react'
import IngredientSlider from '../components/IngredientSlider'
import PieChartCard from '@/components/charts/PieChartCard'
import SafetyBanner from '../components/SafetyBanner'
import CostCard from '../components/CostCard'

export default function RecipeBuilder() {
  const [items, setItems] = useState([
    { ingredientId: 'ing_sls', percentage: 20 },
    { ingredientId: 'ing_soda', percentage: 5 },
    { ingredientId: 'ing_lav', percentage: 1 },
  ])

  const totalPct = useMemo(() => items.reduce((a, b) => a + b.percentage, 0), [items])
  const estimatedCost = useMemo(() => +(items.reduce((a, b) => a + b.percentage * 0.05, 0)).toFixed(2), [items])

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3">
        {items.map((it, idx) => (
          <IngredientSlider
            key={idx}
            value={it.percentage}
            onChange={(p) => setItems((prev) => prev.map((x, i) => (i === idx ? { ...x, percentage: p } : x)))}
            label={it.ingredientId}
          />
        ))}
        <SafetyBanner totalPct={totalPct} items={items} />
      </div>
      <div className="space-y-3">
        <PieChartCard items={items} />
        <CostCard cost={estimatedCost} />
      </div>
    </div>
  )
}

