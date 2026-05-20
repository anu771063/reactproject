import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('gsap', () => ({
  default: {
    to: vi.fn(),
    from: vi.fn(),
    set: vi.fn(),
    timeline: vi.fn(() => ({ to: vi.fn(), kill: vi.fn() })),
    registerPlugin: vi.fn(),
  },
}))

vi.mock('../images/xu-haiwei-fv1EFjgIb94-unsplash.jpg', () => ({ default: 'hero-bg.jpg' }))

import Hero from '../components/Hero'

describe('Hero', () => {
  it('renders the headline', () => {
    render(<Hero />)
    const title = document.querySelector('.hero-title')
    expect(title).toBeInTheDocument()
    expect(title.textContent).toContain('Building')
    expect(title.textContent).toContain('future,')
    expect(title.textContent).toContain('intelligence.')
  })

  it('renders the agency label', () => {
    render(<Hero />)
    expect(screen.getByText('AI & Technology Agency')).toBeInTheDocument()
  })

  it('renders the primary CTA button', () => {
    render(<Hero />)
    const btn = screen.getByText('Explore Our Work →')
    expect(btn).toBeInTheDocument()
    expect(btn).toHaveAttribute('href', '#portfolio')
  })

  it('renders the secondary CTA button', () => {
    render(<Hero />)
    const btn = screen.getByText('Get a free demo')
    expect(btn).toBeInTheDocument()
    expect(btn).toHaveAttribute('href', 'mailto:hello@reactai.com')
  })

  it('renders the hero email address', () => {
    render(<Hero />)
    expect(screen.getByText('hello@reactai.com')).toBeInTheDocument()
  })

  it('renders the AI service tags', () => {
    render(<Hero />)
    expect(screen.getByText('AI Solutions')).toBeInTheDocument()
    expect(screen.getByText('Machine Learning')).toBeInTheDocument()
    expect(screen.getByText('Data Analytics')).toBeInTheDocument()
    expect(screen.getByText('Cloud Infrastructure')).toBeInTheDocument()
  })
})
