import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('CP-4 vacation dashboard', () => {
  it('renders exact navigation and action labels', () => {
    render(<App />)

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' })
    const navigationButtons = within(navigation).getAllByRole('button')
    expect(navigationButtons.map((button) => button.textContent)).toEqual(['Dashboard', 'Requests', 'Balances', 'Notifications'])
    expect(screen.getByRole('button', { name: '+ Add request' })).toBeTruthy()
  })

  it('renders exact overview cards and circular progress indicators', () => {
    render(<App />)

    expect(screen.getByRole('article', { name: 'Regular vacation' }).textContent).toContain('32.1d')
    expect(screen.getByRole('article', { name: 'Overtime vacation' }).textContent).toContain('0h')
    expect(screen.getByRole('article', { name: 'Sick leave' }).textContent).toContain('3d of 6d')
    expect(screen.getAllByRole('article')).toHaveLength(3)

    expect(screen.getByRole('img', { name: 'Regular vacation balance' })).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Overtime vacation balance' })).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Sick leave usage' })).toBeTruthy()
  })

  it('renders My requests and exact required filter badges', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'My requests' })).toBeTruthy()

    const filters = screen.getByRole('group', { name: 'Request category filters' })

    expect(within(filters).getByRole('button', { name: 'All requests 10 requests' })).toBeTruthy()
    expect(within(filters).getByRole('button', { name: 'Regular vacation 1 requests' })).toBeTruthy()
    expect(within(filters).getByRole('button', { name: 'Sick leave 3 requests' })).toBeTruthy()
    expect(within(filters).getAllByRole('button')).toHaveLength(3)
  })
})
