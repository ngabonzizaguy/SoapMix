import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { LibraryAPI } from './api'
import type { Ingredient } from '@/types'

export const fetchIngredients = createAsyncThunk('library/fetchAll', LibraryAPI.list)

type State = { items: Ingredient[]; loading: boolean; error?: string }
const initialState: State = { items: [], loading: false }

export default createSlice({
  name: 'library',
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchIngredients.pending, (s) => {
      s.loading = true
    })
    b.addCase(fetchIngredients.fulfilled, (s, a) => {
      s.items = a.payload
      s.loading = false
    })
    b.addCase(fetchIngredients.rejected, (s, a) => {
      s.loading = false
      s.error = String(a.error.message)
    })
  },
}).reducer

