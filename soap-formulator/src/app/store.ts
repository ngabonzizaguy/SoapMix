import { configureStore } from '@reduxjs/toolkit'
import recipes from '@/features/recipes/slice'
import tests from '@/features/tests/slice'
import library from '@/features/library/slice'
import user from '@/features/user/slice'

export const store = configureStore({
  reducer: { recipes, tests, library, user },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

