import { libraryQueryOptions } from '#/queries/library.ts'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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

  it('removes a saved dance and lets it be added again', async () => {
    const fetchMock = vi.fn((_url: string, init?: RequestInit) =>
      Promise.resolve(
        init?.method === 'DELETE'
          ? new Response(null, { status: 204 })
          : Response.json([]),
      ),
    )
    vi.stubGlobal('fetch', fetchMock)
    render(<SearchDancesResultsTable dances={testDances} />, { wrapper })

    expect(
      screen.getAllByRole('button', { name: 'Add dance to library' }),
    ).toHaveLength(1)
    await userEvent.click(
      screen.getByRole('button', { name: 'Remove dance from library' }),
    )

    expect(
      await screen.findAllByRole('button', { name: 'Add dance to library' }),
    ).toHaveLength(2)
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/dances/1',
      expect.objectContaining({ method: 'DELETE' }),
    )
    vi.unstubAllGlobals()
  })
})
