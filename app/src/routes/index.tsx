import copperKnob from '#/queries/copperKnob.ts'
import { Input } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

// TODO: add errorcomponent
export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const [searchTerm, setSearchTerm] = useState('')

  // TODO set a timeout on this. maybe a helper hook
  // TODO: query tuning Query tuning — retry (don’t retry 4xx), staleTime, placeholderData: keepPreviousData. Separate from debouncing.
  // TODO: query options colocation when this moves
  const { data: dances } = useQuery({
    queryKey: ['search', 'copper knob', searchTerm],
    queryFn: async () => {
      return copperKnob(searchTerm)
    },
    enabled: !!searchTerm,
  })
  // TODO: show the error state
  // TODO: show is pending and is loading states
  // TODO: distinguish "nothing searched yet" from "search returned 0 dances".
  // Right now both render an empty <ul>, as does a broken scraper selector

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Search Copper Knob</h1>
      <Input
        value={searchTerm}
        // TODO: debounce this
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
