type Item = { ingredientId: string; percentage: number }

export default function SafetyBanner({ totalPct, items }: { totalPct: number; items: Item[] }) {
  const warnings: string[] = []
  if (totalPct > 100) warnings.push('Total percentage exceeds 100%')
  const base = items.find((x) => x.ingredientId === 'ing_naoh')
  if (base && base.percentage > 8) warnings.push('Warning: base concentration too high')
  const fragrance = items.find((x) => x.ingredientId.startsWith('ing_') && x.ingredientId.includes('lav'))
  if (fragrance && fragrance.percentage > 3) warnings.push('Fragrance above 3% may irritate skin')
  if (warnings.length === 0) return null
  return (
    <div className="rounded border border-amber-300 bg-amber-50 p-3 text-amber-900">
      <ul className="list-disc pl-5">
        {warnings.map((w, i) => (
          <li key={i}>{w}</li>
        ))}
      </ul>
    </div>
  )
}

