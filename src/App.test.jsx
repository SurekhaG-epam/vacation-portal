import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

describe('CP-4 vacation dashboard', () => {
  it('renders exact navigation and action labels', () => {
    render(<App />)

    for (const label of ['Dashboard', 'Requests', 'Balances', 'Notifications']) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: '+ Add request' })).toBeInTheDocument()
  })

  it('renders exact overview cards and circular progress indicators', () => {
    render(<App />)

    expect(screen.getByRole('article', { name: 'Regular vacation' })).toHaveTextContent('32.1d')
    expect(screen.getByRole('article', { name: 'Overtime vacation' })).toHaveTextContent('0h')
    expect(screen.getByRole('article', { name: 'Sick leave' })).toHaveTextContent('3d of 6d')

    expect(screen.getByRole('img', { name: 'Regular vacation balance' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Overtime vacation balance' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Sick leave usage' })).toBeInTheDocument()
  })

  it('renders My requests and exact required filter badges', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'My requests' })).toBeInTheDocument()
    const filters = screen.getByRole('group', { name: 'Request category filters' })

    expect(within(filters).getByRole('button', { name: 'All requests 10 requests' })).toBeInTheDocument()
    expect(within(filters).getByRole('button', { name: 'Regular vacation 1 requests' })).toBeInTheDocument()
    expect(within(filters).getByRole('button', { name: 'Sick leave 3 requests' })).toBeInTheDocument()
  })
})
