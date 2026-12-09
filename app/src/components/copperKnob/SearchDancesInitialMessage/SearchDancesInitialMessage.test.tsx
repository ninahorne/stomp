import { render, screen } from '@testing-library/react'
import SearchDancesInitialMessage from './SearchDancesInitialMessage.tsx'

describe('SearchDancesInitialMessage', () => {
  it('renders the heading and the hint', () => {
    render(<SearchDancesInitialMessage />)

    expect(
      screen.getByRole('heading', { name: 'Search Copper Knob' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/type into the search input to add dances/i),
    ).toBeInTheDocument()
  })
})
