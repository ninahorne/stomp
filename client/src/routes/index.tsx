import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const { data: dances } = useQuery({
    queryKey: ['dances'],
    queryFn: () =>
      fetch(`${import.meta.env.VITE_API_URL}/library`).then((res) => {
        if (!res.ok) throw new Error(`GET /library failed: ${res.status}`)
        return res.json() as Promise<Array<{ id: number; name: string }>>
      }),
  })
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Test!!!</h1>
      <ul>
        {dances?.map((dance) => (
          <li key={dance.id}>{dance.name}</li>
        ))}
      </ul>
    </div>
  )
}
