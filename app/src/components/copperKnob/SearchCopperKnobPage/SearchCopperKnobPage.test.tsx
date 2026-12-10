import { jest } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import SearchCopperKnobPage from './SearchCopperKnobPage'
import { useQuery } from '@tanstack/react-query'
import type { UseQueryResult } from '@tanstack/react-query'

jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn(),
}))

const mockUseQuery = jest.mocked(useQuery)
function mockQueryResult<T>(overrides: Partial<UseQueryResult<T>>) {
  return overrides as unknown as UseQueryResult<T>
}

console.log('mocked?', jest.isMockFunction(useQuery))

describe('SearchCopperKnobPage', () => {
  beforeEach(() => {
    mockUseQuery.mockReturnValue(
      mockQueryResult({
        data: [],
        isLoading: false,
        isError: false,
        error: null,
      }),
    )
  })

  it('renders SearchCopperKnobPage', () => {
    render(<SearchCopperKnobPage />)
    expect(screen.getByText('Add Dances From Copper Knob')).toBeInTheDocument()
  })
})
