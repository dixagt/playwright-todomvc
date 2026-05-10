// @ts-check
import { test, expect } from '@playwright/test'

/**
 * LESSON 5: Filtering todos (All / Active / Completed)
 *
 * Concepts covered:
 * - page.locator().filter()  — narrow down elements
 * - expect().toBeVisible()   — assert element is visible
 * - expect().toHaveAttribute() — assert an attribute value
 * - Navigating between filter views
 */

const TODO_INPUT = '.new-todo'
const TODO_ITEMS  = '.todo-list li'

async function addTasks(page, tasks) {
  for (const task of tasks) {
    await page.locator(TODO_INPUT).fill(task)
    await page.locator(TODO_INPUT).press('Enter')
  }
}

test.describe('Filtering todos', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('')
    await addTasks(page, ['Buy milk', 'Walk the dog', 'Read a book'])

    // Complete the first item
    await page.locator(TODO_ITEMS).nth(0).locator('.toggle').check()
  })

  test('should show all todos on the All filter', async ({ page }) => {
    await page.locator('.filters a').filter({ hasText: 'All' }).click()
    await expect(page.locator(TODO_ITEMS)).toHaveCount(3)
  })

  test('should show only active todos on the Active filter', async ({ page }) => {
    await page.locator('.filters a').filter({ hasText: 'Active' }).click()

    // Only 2 active items should be visible
    await expect(page.locator(TODO_ITEMS)).toHaveCount(2)
    await expect(page.locator(TODO_ITEMS)).toHaveText(['Walk the dog', 'Read a book'])
  })

  test('should show only completed todos on the Completed filter', async ({ page }) => {
    await page.locator('.filters a').filter({ hasText: 'Completed' }).click()

    // Only 1 completed item should be visible
    await expect(page.locator(TODO_ITEMS)).toHaveCount(1)
    await expect(page.locator(TODO_ITEMS)).toHaveText(['Buy milk'])
  })

  test('should highlight the selected filter', async ({ page }) => {
    // Click Active filter
    const activeLink = page.locator('.filters a').filter({ hasText: 'Active' })
    await activeLink.click()

    // The Active link should have the 'selected' class
    await expect(activeLink).toHaveClass(/selected/)
  })

  test('should persist the filter after page reload', async ({ page }) => {
    // Navigate to the Active filter
    await page.locator('.filters a').filter({ hasText: 'Active' }).click()
    await expect(page.locator(TODO_ITEMS)).toHaveCount(2)

    // Reload the page
    await page.reload()

    // Filter should still be Active
    await expect(page.locator(TODO_ITEMS)).toHaveCount(2)
  })

})
