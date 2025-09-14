import { NavLink, Outlet } from 'react-router-dom'

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-6">
          <NavLink to="/" className="font-semibold text-sky-600">Soap Formulator</NavLink>
          <nav className="flex gap-4 text-sm">
            <NavLink to="/recipes" className={({isActive})=> isActive? 'text-sky-600 font-medium' : 'text-slate-600'}>Recipes</NavLink>
            <NavLink to="/tests" className={({isActive})=> isActive? 'text-sky-600 font-medium' : 'text-slate-600'}>Tests</NavLink>
            <NavLink to="/library" className={({isActive})=> isActive? 'text-sky-600 font-medium' : 'text-slate-600'}>Library</NavLink>
            <NavLink to="/showcase" className={({isActive})=> isActive? 'text-sky-600 font-medium' : 'text-slate-600'}>Showcase</NavLink>
            <NavLink to="/settings" className={({isActive})=> isActive? 'text-sky-600 font-medium' : 'text-slate-600'}>Settings</NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

