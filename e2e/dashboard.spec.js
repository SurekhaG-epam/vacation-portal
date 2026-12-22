import { test, expect } from '@playwright/test'

test('CP-4 dashboard happy path', async ({ page }) => {
  await page.goto('/')

  const navigation = page.getByRole('navigation', { name: 'Primary navigation' })
  await expect(navigation.getByRole('button')).toHaveCount(4)
  await expect(navigation.getByRole('button')).toHaveText([
    'Dashboard',
    'Requests',
    'Balances',
    'Notifications',
  ])
  await expect(navigation.getByRole('button', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page')
  for (const tab of ['Requests', 'Balances', 'Notifications']) {
    await expect(navigation.getByRole('button', { name: tab })).not.toHaveAttribute('aria-current')
  }

  const addButton = page.getByRole('button', { name: '+ Add request' })
  await expect(addButton).toBeVisible()
  const addBox = await addButton.boundingBox()
  const lastTabBox = await navigation.getByRole('button', { name: 'Notifications' }).boundingBox()
  const headerBox = await page.locator('header.topbar').boundingBox()
  expect(addBox.x).toBeGreaterThanOrEqual(lastTabBox.x + lastTabBox.width)
  expect(addBox.x + addBox.width / 2).toBeGreaterThan(headerBox.x + headerBox.width / 2)
  expect(addBox.y).toBeGreaterThanOrEqual(headerBox.y)
  expect(addBox.y).toBeLessThanOrEqual(headerBox.y + headerBox.height)

  await expect(page.getByRole('article', { name: 'Regular vacation' })).toContainText('32.1d')
  await expect(page.getByRole('article', { name: 'Overtime vacation' })).toContainText('0h')
  await expect(page.getByRole('article', { name: 'Sick leave' })).toContainText('3d of 6d')
  await expect(page.locator('article.leave-card')).toHaveCount(3)

  await expect(page.getByRole('img', { name: 'Regular vacation balance' })).toBeVisible()
  await expect(page.getByRole('img', { name: 'Overtime vacation balance' })).toBeVisible()
  await expect(page.getByRole('img', { name: 'Sick leave usage' })).toBeVisible()

  await expect(page.getByRole('heading', { name: 'My requests' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'All requests 10', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Regular vacation 1', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Sick leave 3', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'All requests 10 requests' })).toHaveCount(0)

  const filters = page.getByRole('group', { name: 'Request category filters' })
  await expect(filters.getByRole('button')).toHaveCount(3)
  await expect(filters.locator('.badge')).toHaveText(['10', '1', '3'])
  await expect(filters.locator('.filter > span:first-child')).toHaveText(['All requests', 'Regular vacation', 'Sick leave'])
})
