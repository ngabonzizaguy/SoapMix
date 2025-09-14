import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchTests } from '../slice'
import type { RootState } from '@/app/store'

export default function TestsList() {
  const dispatch = useDispatch()
  const { items, loading } = useSelector((s: RootState) => s.tests)
  useEffect(() => {
    // @ts-ignore
    dispatch(fetchTests())
  }, [dispatch])
  if (loading) return <div>Loading...</div>
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Test Tracker</h1>
        <Link to="/tests/new" className="px-3 py-2 rounded bg-sky-500 text-white">New</Link>
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {items.map((t) => (
          <li key={t.id} className="rounded border bg-white p-4">
            <div className="font-medium">{t.stainType}</div>
            <div className="text-sm text-slate-600">Rating: {t.rating}/5</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

