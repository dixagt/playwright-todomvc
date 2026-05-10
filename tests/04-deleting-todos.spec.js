// @ts-check
import { test, expect } from '@playwright/test'

/**
 * LESSON 4: Deleting todos
 *
 * Concepts covered:
 * - locator.hover()    — hover over an element to reveal hidden buttons
 * - locator.click()    — click a button
 * - locator.filter()   — filter a locator by text or child elements
 */

const TODO_INPUT = '.new-todo'
const TODO_ITEMS  = '.todo-list li'

async function addTasks(page, tasks) {
  for (const task of tasks) {
    await page.locator(TODO_INPUT).fill(task)
    await page.locator(TODO_INPUT).press('Enter')
  }
}

test.describe('Deleting todos', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('')
    await addTasks(page, ['Buy milk', 'Walk the dog', 'Read a book'])
  })

  test('should allow me to delete a todo by clicking the X button', async ({ page }) => {
    // Hover over the first item to reveal the delete button
    await page.locator(TODO_ITEMS).nth(0).hover()

    // Click the destroy button (force:true handles mobile where hover isn't available)
    await page.locator(TODO_ITEMS).nth(0).locator('.destroy').click({ force: true })

    // Only 2 items should remain
    await expect(page.locator(TODO_ITEMS)).toHaveCount(2)

    // The deleted item should not be in the list
    await expect(page.locator(TODO_ITEMS)).toHaveText(['Walk the dog', 'Read a book'])
  })

  test('should allow me to delete a specific item by text', async ({ page }) => {
    // Find the item containing "Walk the dog" and delete it
    const targetItem = page.locator(TODO_ITEMS).filter({ hasText: 'Walk the dog' })
    await targetItem.hover()
    await targetItem.locator('.destroy').click({ force: true })

    await expect(page.locator(TODO_ITEMS)).toHaveCount(2)
    await expect(page.locator(TODO_ITEMS)).toHaveText(['Buy milk', 'Read a book'])
  })

  test('should allow me to clear all completed todos', async ({ page }) => {
    // Complete the first two items
    await page.locator(TODO_ITEMS).nth(0).locator('.toggle').check()
    await page.locator(TODO_ITEMS).nth(1).locator('.toggle').check()

    // Click "Clear completed"
    await page.locator('.clear-completed').click()

    // Only the uncompleted item should remain
    await expect(page.locator(TODO_ITEMS)).toHaveCount(1)
    await expect(page.locator(TODO_ITEMS)).toHaveText(['Read a book'])
  })

})
