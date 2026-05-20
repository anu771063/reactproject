import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Footer from '../components/Footer'

describe('Footer', () => {
  it('renders the footer logo text', () => {
    render(<Footer />)
    expect(screen.getByText(/Let's Build/)).toBeInTheDocument()
  })

  it('renders the trademark text', () => {
    render(<Footer />)
    expect(screen.getByText('React AI Agency®')).toBeInTheDocument()
  })

  it('navigation links point to correct sections', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about')
    expect(screen.getByRole('link', { name: 'Solutions' })).toHaveAttribute('href', '#things-we-offer')
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact-cta')
    // FAQs appears in both nav and company columns - all should point to #faq
    screen.getAllByRole('link', { name: 'FAQs' }).forEach(link => {
      expect(link).toHaveAttribute('href', '#faq')
    })
  })

  it('renders contact details', () => {
    render(<Footer />)
    expect(screen.getByText('+91 80 4710 5500')).toBeInTheDocument()
    expect(screen.getByText('hello@reactai.com')).toBeInTheDocument()
  })

  it('renders all service links pointing to the solutions section', () => {
    render(<Footer />)
    const serviceLinks = screen.getAllByRole('link', { name: /AI Development|Machine Learning|Cloud & DevOps|Data Engineering|Cybersecurity/ })
    serviceLinks.forEach(link => {
      expect(link).toHaveAttribute('href', '#things-we-offer')
    })
  })

  it('renders the copyright notice', () => {
    render(<Footer />)
    expect(screen.getByText(/React © 2026/)).toBeInTheDocument()
  })
})
