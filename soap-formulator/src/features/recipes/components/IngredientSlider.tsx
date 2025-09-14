type Props = {
  value: number
  onChange: (value: number) => void
  label: string
}

export default function IngredientSlider({ value, onChange, label }: Props) {
  return (
    <div className="rounded border bg-white p-3">
      <div className="flex items-center justify-between">
        <div className="font-medium">{label}</div>
        <div className="text-sm text-slate-600">{value}%</div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full"
      />
    </div>
  )
}

