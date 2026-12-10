import { render, screen } from '@testing-library/react'
import SearchDancesResultsTable from './SearchDancesResultsTable.tsx'
import testDances from './types.ts'

describe('SearchDancesResultsTable', () => {
  it('renders the label', () => {
    render(<SearchDancesResultsTable dances={testDances} />)

    expect(
      screen.getByLabelText(/Coppper Knob Search Results/i),
    ).toBeInTheDocument()
  })
  it('renders the returned dances', () => {
    render(<SearchDancesResultsTable dances={testDances} />)

    expect(screen.getByText(testDances[0].title)).toBeInTheDocument()
  })

  it('renders nothing when there are no dances', () => {
    render(<SearchDancesResultsTable dances={[]} />)
    const title = screen.queryByText(testDances[0].title)
    const label = screen.queryByLabelText(/Coppper Knob Search Results/i)
    expect(title).not.toBeInTheDocument()
    expect(label).not.toBeInTheDocument()
  })
})
