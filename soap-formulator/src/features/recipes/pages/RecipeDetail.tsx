import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { RecipesAPI } from '../api'

export default function RecipeDetail() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState<any>()
  useEffect(() => {
    if (id) RecipesAPI.get(id).then(setRecipe)
  }, [id])
  if (!recipe) return <div>Loading...</div>
  return (
    <div className="space-y-2">
      <h1 className="text-xl font-semibold">{recipe.name}</h1>
      <div className="text-sm text-slate-600">Items: {recipe.items.length}</div>
    </div>
  )
}

