import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from 'recharts'

type Item = { ingredientId: string; percentage: number }
const COLORS = ['#0EA5E9', '#22C55E', '#FACC15', '#EF4444', '#A78BFA', '#F472B6']

export default function PieChartCard({ items }: { items: Item[] }) {
  return (
    <div className="rounded border bg-white p-4">
      <div className="font-medium mb-2">Composition</div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={items} dataKey="percentage" nameKey="ingredientId" outerRadius={80}>
              {items.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

