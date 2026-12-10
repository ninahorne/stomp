import { render, screen } from '@testing-library/react'
import { useQuery } from '@tanstack/react-query'
import type { UseQueryResult } from '@tanstack/react-query'
import SearchCopperKnobPage from './SearchCopperKnobPage.tsx'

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
})
