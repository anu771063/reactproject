import { render, screen } from '@testing-library/react'
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import Contact from '../components/Contact'

describe('Contact', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the CTA heading', () => {
    render(<Contact />)
    const heading = document.querySelector('.cta-title')
    expect(heading).toBeInTheDocument()
    expect(heading.textContent).toContain("Let's Build")
    expect(heading.textContent).toContain('Together')
  })

  it('renders the Book A Call button with correct mailto', () => {
    render(<Contact />)
    const btn = screen.getByText('Book A Call Now →')
    expect(btn).toBeInTheDocument()
    expect(btn).toHaveAttribute('href', 'mailto:hello@reactai.com')
  })

  it('renders the View our Work button linking to portfolio', () => {
    render(<Contact />)
    const btn = screen.getByText('View our Work')
    expect(btn).toHaveAttribute('href', '#portfolio')
  })

  it('renders the Bengaluru office address', () => {
    render(<Contact />)
    expect(screen.getByText(/Koramangala 5th Block/)).toBeInTheDocument()
  })

  it('renders the Gurugram office address', () => {
    render(<Contact />)
    expect(screen.getByText(/DLF Cyber City/)).toBeInTheDocument()
  })

  it('renders the phone number', () => {
    render(<Contact />)
    expect(screen.getByText('+91 80 4710 5500')).toBeInTheDocument()
  })

  it('renders both email addresses', () => {
    render(<Contact />)
    expect(screen.getByText('hello@reactai.com')).toBeInTheDocument()
    expect(screen.getByText('sales@reactai.com')).toBeInTheDocument()
  })

  it('renders the live clock label', () => {
    render(<Contact />)
    const clockRow = document.querySelector('.clock-row')
    expect(clockRow).toBeInTheDocument()
    expect(clockRow.textContent).toContain('Bengaluru')
  })
})
