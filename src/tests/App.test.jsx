import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('App Routing', () => {
  it('renders home page on / route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    )
    
    
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent(/Kenyan/i)
  })

  it('renders shop page on /shop route', () => {
    render(
      <MemoryRouter initialEntries={['/shop']}>
        <App />
      </MemoryRouter>
    )
    
    expect(screen.getByText(/Loading products.../i)).toBeInTheDocument()
  })
})