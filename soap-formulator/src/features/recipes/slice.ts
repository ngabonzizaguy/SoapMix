import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { RecipesAPI } from './api'
import type { Recipe } from '@/types'

export const fetchRecipes = createAsyncThunk('recipes/fetchAll', RecipesAPI.list)

type State = { items: Recipe[]; loading: boolean; error?: string }
const initialState: State = { items: [], loading: false }

export default createSlice({
  name: 'recipes',
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchRecipes.pending, (s) => {
      s.loading = true
    })
    b.addCase(fetchRecipes.fulfilled, (s, a) => {
      s.items = a.payload
      s.loading = false
    })
    b.addCase(fetchRecipes.rejected, (s, a) => {
      s.loading = false
      s.error = String(a.error.message)
    })
  },
}).reducer

