import { test, expect } from '@playwright/test'

test('CP-4 dashboard happy path', async ({ page }) => {
  await page.goto('/')

  const navigation = page.getByRole('navigation', { name: 'Primary navigation' })
  await expect(navigation.getByRole('button')).toHaveText([
    'Dashboard',
    'Requests',
    'Balances',
    'Notifications',
  ])
  await expect(page.getByRole('button', { name: '+ Add request' })).toBeVisible()

  await expect(page.getByRole('article', { name: 'Regular vacation' })).toContainText('32.1d')
  await expect(page.getByRole('article', { name: 'Overtime vacation' })).toContainText('0h')
  await expect(page.getByRole('article', { name: 'Sick leave' })).toContainText('3d of 6d')
  await expect(page.locator('article.leave-card')).toHaveCount(3)

  await expect(page.getByRole('img', { name: 'Regular vacation balance' })).toBeVisible()
  await expect(page.getByRole('img', { name: 'Overtime vacation balance' })).toBeVisible()
  await expect(page.getByRole('img', { name: 'Sick leave usage' })).toBeVisible()

  await expect(page.getByRole('heading', { name: 'My requests' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'All requests 10 requests' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Regular vacation 1 requests' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Sick leave 3 requests' })).toBeVisible()
  await expect(page.getByRole('group', { name: 'Request category filters' }).getByRole('button')).toHaveCount(3)
})
