import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/hooks'
import { Link } from 'react-router-dom'
import { fetchRecipes } from '../slice'
import type { RootState } from '@/app/store'

export default function RecipesList() {
  const dispatch = useAppDispatch()
  const { items, loading } = useAppSelector((s: RootState) => s.recipes)
  useEffect(() => {
    dispatch(fetchRecipes())
  }, [dispatch])

  if (loading) return <div>Loading...</div>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Recipes</h1>
        <Link to="/recipes/new" className="px-3 py-2 rounded bg-sky-500 text-white">New</Link>
      </div>
      <ul className="grid gap-3 md:grid-cols-2">
        {items.map((r) => (
          <li key={r.id} className="rounded border bg-white p-4">
            <Link to={`/recipes/${r.id}`} className="font-medium text-sky-600">{r.name}</Link>
            <div className="text-sm text-slate-600">Items: {r.items.length}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

