import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Header from '../components/Header'

describe('Header', () => {
  it('renders the logo text', () => {
    render(<Header onMenuToggle={() => {}} />)
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('renders all navigation links', () => {
    render(<Header onMenuToggle={() => {}} />)
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Solutions')).toBeInTheDocument()
    expect(screen.getByText('Testimonials')).toBeInTheDocument()
    expect(screen.getByText('FAQs')).toBeInTheDocument()
    expect(screen.getByText('News')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  it('nav links point to the correct section ids', () => {
    render(<Header onMenuToggle={() => {}} />)
    expect(screen.getByText('Solutions').closest('a')).toHaveAttribute('href', '#things-we-offer')
    expect(screen.getByText('Testimonials').closest('a')).toHaveAttribute('href', '#testimonials')
    expect(screen.getByText('FAQs').closest('a')).toHaveAttribute('href', '#faq')
    expect(screen.getByText('News').closest('a')).toHaveAttribute('href', '#blog')
    expect(screen.getByText('Contact').closest('a')).toHaveAttribute('href', '#contact-cta')
  })

  it('renders the CTA button with correct email href', () => {
    render(<Header onMenuToggle={() => {}} />)
    const cta = screen.getByText("Let's Talk →")
    expect(cta).toBeInTheDocument()
    expect(cta).toHaveAttribute('href', 'mailto:hello@reactai.com')
  })

  it('calls onMenuToggle when menu button is clicked', () => {
    const mockToggle = vi.fn()
    render(<Header onMenuToggle={mockToggle} />)
    const menuBtn = screen.getByLabelText('Menu')
    fireEvent.click(menuBtn)
    expect(mockToggle).toHaveBeenCalledTimes(1)
  })
})
