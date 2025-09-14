import { useAppDispatch, useAppSelector } from '@/hooks'
import type { RootState } from '@/app/store'

export default function Settings() {
  const profile = useAppSelector((s: RootState) => s.user.profile)
  const dispatch = useAppDispatch()
  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">Settings</h1>
      <div className="rounded border bg-white p-4">
        <div className="mb-2">Language</div>
        <select
          value={profile?.locale ?? 'en'}
          onChange={(e) => dispatch({ type: 'user/setLocale', payload: e.target.value })}
          className="rounded border px-2 py-1"
        >
          <option value="en">English</option>
          <option value="rw">Kinyarwanda</option>
          <option value="fr">Français</option>
        </select>
      </div>
    </div>
  )
}

