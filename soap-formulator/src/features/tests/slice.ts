import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { TestsAPI } from './api'
import type { TestEntry } from '@/types'

export const fetchTests = createAsyncThunk('tests/fetchAll', TestsAPI.list)

type State = { items: TestEntry[]; loading: boolean; error?: string }
const initialState: State = { items: [], loading: false }

export default createSlice({
  name: 'tests',
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchTests.pending, (s) => {
      s.loading = true
    })
    b.addCase(fetchTests.fulfilled, (s, a) => {
      s.items = a.payload
      s.loading = false
    })
    b.addCase(fetchTests.rejected, (s, a) => {
      s.loading = false
      s.error = String(a.error.message)
    })
  },
}).reducer

