import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchIngredients } from '../slice'
import type { RootState } from '@/app/store'

export default function Library() {
  const dispatch = useDispatch()
  const { items, loading } = useSelector((s: RootState) => s.library)
  const [tab, setTab] = useState<'surfactant' | 'builder' | 'enzyme' | 'fragrance'>('surfactant')
  useEffect(() => {
    // @ts-ignore
    dispatch(fetchIngredients())
  }, [dispatch])
  const filtered = useMemo(() => items.filter((i) => i.category === tab), [items, tab])
  if (loading) return <div>Loading...</div>
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['surfactant', 'builder', 'enzyme', 'fragrance'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={"px-3 py-1 rounded border " + (tab === t ? 'bg-sky-100 border-sky-300' : 'bg-white')}>
            {t}
          </button>
        ))}
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {filtered.map((i) => (
          <li key={i.id} className="rounded border bg-white p-4">
            <div className="font-medium">{i.name}</div>
            <div className="text-sm text-slate-600">{i.purpose}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

