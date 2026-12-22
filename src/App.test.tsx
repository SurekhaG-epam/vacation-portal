import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('CP-4 vacation dashboard', () => {
  it('renders exact navigation and action labels', () => {
    const { container } = render(<App />)

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' })
    const navigationButtons = within(navigation).getAllByRole('button')
    expect(navigationButtons).toHaveLength(4)
    expect(navigationButtons.map((button) => button.textContent)).toEqual(['Dashboard', 'Requests', 'Balances', 'Notifications'])

    expect(navigationButtons[0].getAttribute('aria-current')).toBe('page')
    navigationButtons.slice(1).forEach((button) => {
      expect(button.hasAttribute('aria-current')).toBe(false)
    })

    const addButton = screen.getByRole('button', { name: '+ Add request' })
    expect(addButton).toBeTruthy()
    const header = container.querySelector('header.topbar') as HTMLElement
    expect(header).toBeTruthy()
    expect(header.contains(addButton)).toBe(true)
    expect(navigation.compareDocumentPosition(addButton) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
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

    const expected = [
      { name: 'All requests 10', label: 'All requests', count: '10' },
      { name: 'Regular vacation 1', label: 'Regular vacation', count: '1' },
      { name: 'Sick leave 3', label: 'Sick leave', count: '3' },
    ]
    expected.forEach(({ name, label, count }) => {
      const pill = within(filters).getByRole('button', { name })
      expect(pill.querySelector('span')?.textContent).toBe(label)
      expect(pill.querySelector('.badge')?.textContent).toBe(count)
    })

    expect(within(filters).queryByRole('button', { name: 'All requests 10 requests' })).toBeNull()
    expect(filters.querySelectorAll('[aria-label]')).toHaveLength(0)
    expect(within(filters).getAllByRole('button')).toHaveLength(3)
  })
})
