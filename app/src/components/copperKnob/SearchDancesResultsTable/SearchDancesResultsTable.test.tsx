import { libraryQueryOptions } from '#/queries/library.ts'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import SearchDancesResultsTable from './SearchDancesResultsTable.tsx'
import testDances from './types.ts'

const wrapper = ({ children }: { children: ReactNode }) => {
  const queryClient = new QueryClient()
  queryClient.setQueryData(libraryQueryOptions.queryKey, [
    {
      id: 1,
      title: testDances[0].title,
      choreographer: testDances[0].choreographer,
      songId: null,
      level: null,
      url: testDances[0].url,
      demoVideo: null,
    },
  ])
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('SearchDancesResultsTable', () => {
  it('renders the label', () => {
    render(<SearchDancesResultsTable dances={testDances} />, { wrapper })

    expect(
      screen.getByLabelText(/Coppper Knob Search Results/i),
    ).toBeInTheDocument()
  })
  it('renders the returned dances', () => {
    render(<SearchDancesResultsTable dances={testDances} />, { wrapper })

    expect(screen.getByText(testDances[0].title)).toBeInTheDocument()
  })

  it('renders nothing when there are no dances', () => {
    render(<SearchDancesResultsTable dances={[]} />, { wrapper })
    const title = screen.queryByText(testDances[0].title)
    const label = screen.queryByLabelText(/Coppper Knob Search Results/i)
    expect(title).not.toBeInTheDocument()
    expect(label).not.toBeInTheDocument()
  })

  it('only allows adding dances that are not saved', () => {
    render(<SearchDancesResultsTable dances={testDances} />, { wrapper })

    expect(
      screen.getByRole('button', { name: 'Dance is in your library' }),
    ).toBeDisabled()
    expect(
      screen.getByRole('button', { name: 'Add dance to library' }),
    ).toBeEnabled()
  })
})
