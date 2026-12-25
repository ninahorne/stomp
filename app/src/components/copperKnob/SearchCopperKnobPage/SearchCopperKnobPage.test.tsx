import { render, screen } from '@testing-library/react'
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'
import type { UseQueryResult } from '@tanstack/react-query'
import SearchCopperKnobPage from './SearchCopperKnobPage.tsx'
import testDances from '../SearchDancesResultsTable/types.ts'

vi.mock('@tanstack/react-query', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@tanstack/react-query')>()),
  useQuery: vi.fn(),
}))

const mockUseQuery = vi.mocked(useQuery)

function mockQueryResult<T>(overrides: Partial<UseQueryResult<T>>) {
  return overrides as unknown as UseQueryResult<T>
}

describe('SearchCopperKnobPage', () => {
  beforeEach(() => {
    mockUseQuery.mockReturnValue(
      mockQueryResult({
        data: undefined,
        error: null,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
      }),
    )
  })

  it('renders SearchCopperKnobPage', () => {
    render(<SearchCopperKnobPage />)
    expect(screen.getByText('Add Dances From Copper Knob')).toBeInTheDocument()
  })

  it('renders the results', () => {
    mockUseQuery.mockReturnValue(
      mockQueryResult({
        data: testDances,
        error: null,
        isLoading: false,
        isFetching: false,
        isSuccess: true,
      }),
    )
    render(
      <QueryClientProvider client={new QueryClient()}>
        <SearchCopperKnobPage />
      </QueryClientProvider>,
    )
    expect(screen.getByText(testDances[0].title)).toBeInTheDocument()
    expect(screen.queryByLabelText('Loading')).not.toBeInTheDocument()
  })

  it('renders the error component', () => {
    mockUseQuery.mockReturnValue(
      mockQueryResult({
        data: undefined,
        error: Error('test error'),
        isLoading: false,
        isFetching: false,
        isSuccess: false,
      }),
    )
    render(<SearchCopperKnobPage />)
    expect(
      screen.getByText('Unable to connect to Copper Knob'),
    ).toBeInTheDocument()
    expect(screen.queryByText(testDances[0].title)).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Loading')).not.toBeInTheDocument()
  })

  it('renders the loading indicator', () => {
    mockUseQuery.mockReturnValue(
      mockQueryResult({
        data: undefined,
        error: null,
        isLoading: true,
        isFetching: false,
        isSuccess: false,
      }),
    )
    render(<SearchCopperKnobPage />)
    expect(
      screen.queryByText('Unable to connect to Copper Knob'),
    ).not.toBeInTheDocument()
    expect(screen.queryByText(testDances[0].title)).not.toBeInTheDocument()
    expect(screen.getByLabelText('Loading')).toBeInTheDocument()
  })
})
