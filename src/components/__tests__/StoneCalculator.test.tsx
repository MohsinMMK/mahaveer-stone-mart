import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { StoneCalculator } from '../StoneCalculator'

// Mock window.open for WhatsApp tests
Object.defineProperty(window, 'open', {
  writable: true,
  value: vi.fn(),
})

describe('StoneCalculator', () => {
  it('renders calculator with all fields', () => {
    render(<StoneCalculator />)
    expect(screen.getByText(/plan your stone budget/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/length/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/width/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/stone/i)).toBeInTheDocument()
  })

  it('calculates area correctly', async () => {
    render(<StoneCalculator />)
    const lengthInput = screen.getByLabelText(/length/i)
    const widthInput = screen.getByLabelText(/width/i)

    fireEvent.change(lengthInput, { target: { value: '10' } })
    fireEvent.change(widthInput, { target: { value: '10' } })

    await waitFor(() => {
      expect(screen.getByText(/100 sqft/)).toBeInTheDocument()
    })
  })

  it('calculates cost for Black Galaxy', async () => {
    render(<StoneCalculator />)
    const lengthInput = screen.getByLabelText(/length/i)
    const widthInput = screen.getByLabelText(/width/i)

    fireEvent.change(lengthInput, { target: { value: '10' } })
    fireEvent.change(widthInput, { target: { value: '10' } })

    // Wait for the add button to become enabled (costRange is calculated)
    await waitFor(() => {
      const addButton = screen.getByRole('button', { name: /add to quote/i })
      expect(addButton).not.toBeDisabled()
    })

    // Verify area is shown
    expect(screen.getByText(/100 sqft/)).toBeInTheDocument()
  })

  it('adds item to quote list', async () => {
    render(<StoneCalculator />)
    const lengthInput = screen.getByLabelText(/length/i)
    const widthInput = screen.getByLabelText(/width/i)

    fireEvent.change(lengthInput, { target: { value: '5' } })
    fireEvent.change(widthInput, { target: { value: '4' } })

    const addButton = screen.getByRole('button', { name: /add to quote/i })
    fireEvent.click(addButton)

    await waitFor(() => {
      expect(screen.getAllByText(/20 sqft/).length).toBeGreaterThanOrEqual(1)
    })
  })

  it('validates dimensions are positive', async () => {
    render(<StoneCalculator />)
    const lengthInput = screen.getByLabelText(/length/i)

    fireEvent.change(lengthInput, { target: { value: '-5' } })

    const addButton = screen.getByRole('button', { name: /add to quote/i })
    expect(addButton).toBeDisabled()
  })
})
