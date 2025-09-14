import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { LibraryAPI } from '../api'

export default function IngredientDetail() {
  const { id } = useParams()
  const [ing, setIng] = useState<any>()
  useEffect(() => {
    if (id) LibraryAPI.get(id).then(setIng)
  }, [id])
  if (!ing) return <div>Loading...</div>
  return (
    <div className="space-y-2">
      <h1 className="text-xl font-semibold">{ing.name}</h1>
      <div className="text-sm text-slate-600">{ing.purpose}</div>
      {ing.suppliers?.length ? (
        <ul className="list-disc pl-5">
          {ing.suppliers.map((s: string) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

