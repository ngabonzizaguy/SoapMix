import { useSelector } from 'react-redux'
import type { RootState } from '@/app/store'

export default function Profile() {
  const profile = useSelector((s: RootState) => s.user.profile)
  return (
    <div className="space-y-2">
      <h1 className="text-xl font-semibold">Profile</h1>
      <div className="rounded border bg-white p-4">
        <div className="font-medium">{profile?.name}</div>
        <div className="text-sm text-slate-600">Locale: {profile?.locale}</div>
      </div>
    </div>
  )
}

