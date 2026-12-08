import searchCopperKnob from '#/actions/searchCopperKnob.ts'
import { Input } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const [searchTerm, setSearchTerm] = useState('')

  const { data: dances } = useQuery({
    queryKey: ['search', 'copper knob', searchTerm],
    queryFn: async () => {
      return searchCopperKnob(searchTerm)
    },
    enabled: !!searchTerm,
  })

  console.log({ dances })
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Test!!!</h1>
      <Input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {dances?.map((dance) => {
          return (
            <li key={dance.url}>
              <a
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
                href={dance.url}
              >
                {dance.title}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
