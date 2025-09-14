import { createSlice } from '@reduxjs/toolkit'
import type { UserProfile } from '@/types'

type State = { profile: UserProfile | null }
const initialState: State = { profile: { id: 'u_me', name: 'Guy', locale: 'en' } }

export default createSlice({
  name: 'user',
  initialState,
  reducers: {
    setLocale(state, action: { payload: 'en' | 'rw' | 'fr' }) {
      if (state.profile) state.profile.locale = action.payload
    },
  },
}).reducer

