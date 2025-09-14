export default function Showcase() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="rounded border bg-white p-3 h-40 flex items-center justify-center text-slate-500">
          Mock Item {i}
        </div>
      ))}
    </div>
  )
}

