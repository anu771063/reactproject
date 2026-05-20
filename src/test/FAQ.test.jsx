import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import FAQ from '../components/FAQ'

describe('FAQ', () => {
  it('renders all five questions', () => {
    render(<FAQ />)
    expect(screen.getByText('How does your AI development process work?')).toBeInTheDocument()
    expect(screen.getByText('How long does a typical AI project take?')).toBeInTheDocument()
    expect(screen.getByText('Do you work with startups or only enterprises?')).toBeInTheDocument()
    expect(screen.getByText('Can you integrate AI into our existing tech stack?')).toBeInTheDocument()
    expect(screen.getByText('How do you handle data security and compliance?')).toBeInTheDocument()
  })

  it('first FAQ item is open by default', () => {
    render(<FAQ />)
    const firstQuestion = screen.getByText('How does your AI development process work?')
    expect(firstQuestion.closest('.faq-item')).toHaveClass('open')
  })

  it('clicking a closed FAQ opens it', () => {
    render(<FAQ />)
    const secondQuestion = screen.getByText('How long does a typical AI project take?')
    const secondItem = secondQuestion.closest('.faq-item')
    expect(secondItem).not.toHaveClass('open')
    fireEvent.click(secondItem)
    expect(secondItem).toHaveClass('open')
  })

  it('clicking an open FAQ closes it', () => {
    render(<FAQ />)
    const firstQuestion = screen.getByText('How does your AI development process work?')
    const firstItem = firstQuestion.closest('.faq-item')
    expect(firstItem).toHaveClass('open')
    fireEvent.click(firstItem)
    expect(firstItem).not.toHaveClass('open')
  })

  it('opening one FAQ does not keep another open', () => {
    render(<FAQ />)
    const firstItem = screen.getByText('How does your AI development process work?').closest('.faq-item')
    const secondItem = screen.getByText('How long does a typical AI project take?').closest('.faq-item')
    fireEvent.click(secondItem)
    expect(secondItem).toHaveClass('open')
    expect(firstItem).not.toHaveClass('open')
  })
})
