export const USE_MOCKS = true

export async function httpGet<T>(url: string): Promise<T> {
  if (USE_MOCKS) {
    const res = await fetch(`/mocks${url}.json`)
    return res.json()
  }
  const res = await fetch((import.meta as any).env.VITE_API_BASE + url, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token') ?? ''}` },
  })
  return res.json()
}

