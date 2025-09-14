import { Link } from 'react-router-dom'

export default function Welcome() {
  return (
    <div className="text-center space-y-4">
      <h1 className="text-3xl font-semibold">Welcome</h1>
      <p className="text-slate-600">Formulate, test, and showcase your soap recipes.</p>
      <Link to="/recipes/new" className="inline-flex items-center px-4 py-2 rounded bg-sky-500 text-white hover:bg-sky-600">
        Start Formulating
      </Link>
    </div>
  )
}

