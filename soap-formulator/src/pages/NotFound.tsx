import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center space-y-3">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link to="/" className="text-sky-600 underline">Go home</Link>
    </div>
  )
}

