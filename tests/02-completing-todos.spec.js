// @ts-check
import { test, expect } from '@playwright/test'

/**
 * LESSON 2: Completing and uncompleting todos
 *
 * Concepts covered:
 * - locator.check()    — tick a checkbox
 * - locator.uncheck()  — untick a checkbox
 * - locator.nth()      — get the Nth element in a list
 * - expect().toHaveClass()  — assert CSS class is present
 * - expect().toBeChecked()  — assert checkbox state
 */

const TODO_INPUT = '.new-todo'
const TODO_ITEMS  = '.todo-list li'

// Helper: add a list of tasks
async function addTasks(page, tasks) {
  for (const task of tasks) {
    await page.locator(TODO_INPUT).fill(task)
    await page.locator(TODO_INPUT).press('Enter')
  }
}

test.describe('Completing todos', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('')
    await addTasks(page, ['Buy milk', 'Walk the dog', 'Read a book'])
  })

  test('should allow me to mark a todo as complete', async ({ page }) => {
    // Check the first item's checkbox
    await page.locator(TODO_ITEMS).nth(0).locator('.toggle').check()

    // The first item should now have the 'completed' CSS class
    await expect(page.locator(TODO_ITEMS).nth(0)).toHaveClass(/completed/)
  })

  test('should allow me to unmark a todo as complete', async ({ page }) => {
    // Complete the first item
    await page.locator(TODO_ITEMS).nth(0).locator('.toggle').check()
    await expect(page.locator(TODO_ITEMS).nth(0)).toHaveClass(/completed/)

    // Uncheck it
    await page.locator(TODO_ITEMS).nth(0).locator('.toggle').uncheck()
    await expect(page.locator(TODO_ITEMS).nth(0)).not.toHaveClass(/completed/)
  })

  test('should allow me to complete all items at once', async ({ page }) => {
    // The "toggle all" checkbox marks every item complete
    await page.locator('#toggle-all').check()

    // All 3 items should be completed
    const items = page.locator(TODO_ITEMS)
    await expect(items.nth(0)).toHaveClass(/completed/)
    await expect(items.nth(1)).toHaveClass(/completed/)
    await expect(items.nth(2)).toHaveClass(/completed/)
  })

  test('should show the correct number of items left', async ({ page }) => {
    // Initially all 3 are active
    await expect(page.locator('.todo-count')).toContainText('3')

    // Complete one
    await page.locator(TODO_ITEMS).nth(0).locator('.toggle').check()
    await expect(page.locator('.todo-count')).toContainText('2')

    // Complete another
    await page.locator(TODO_ITEMS).nth(1).locator('.toggle').check()
    await expect(page.locator('.todo-count')).toContainText('1')
  })

})
