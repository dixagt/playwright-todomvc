// @ts-check
import { test, expect } from '@playwright/test'

/**
 * LESSON 1: Adding todos
 *
 * Concepts covered:
 * - page.goto()        — navigate to a URL
 * - page.locator()     — find elements on the page
 * - locator.fill()     — type into an input
 * - locator.press()    — press a keyboard key
 * - expect().toHaveCount()  — assert number of elements
 * - expect().toHaveText()   — assert text content
 */

// The input field selector — used in every test
const TODO_INPUT = '.new-todo'
const TODO_ITEMS  = '.todo-list li'

test.describe('Adding todos', () => {

  // beforeEach runs before every test in this describe block
  test.beforeEach(async ({ page }) => {
    await page.goto('')
  })

  test('should allow me to add a todo item', async ({ page }) => {
    // Type a task and press Enter to add it
    await page.locator(TODO_INPUT).fill('Buy milk')
    await page.locator(TODO_INPUT).press('Enter')

    // The list should now have exactly 1 item
    await expect(page.locator(TODO_ITEMS)).toHaveCount(1)

    // That item should contain the text we typed
    await expect(page.locator(TODO_ITEMS)).toHaveText(['Buy milk'])
  })

  test('should allow me to add multiple todo items', async ({ page }) => {
    const tasks = ['Buy milk', 'Walk the dog', 'Read a book']

    for (const task of tasks) {
      await page.locator(TODO_INPUT).fill(task)
      await page.locator(TODO_INPUT).press('Enter')
    }

    await expect(page.locator(TODO_ITEMS)).toHaveCount(3)
    await expect(page.locator(TODO_ITEMS)).toHaveText(tasks)
  })

  test('should clear the input field after adding a todo', async ({ page }) => {
    await page.locator(TODO_INPUT).fill('Buy milk')
    await page.locator(TODO_INPUT).press('Enter')

    // Input should be empty after pressing Enter
    await expect(page.locator(TODO_INPUT)).toHaveValue('')
  })

  test('should not add an empty todo', async ({ page }) => {
    // Press Enter without typing anything
    await page.locator(TODO_INPUT).press('Enter')

    // List should still be empty
    await expect(page.locator(TODO_ITEMS)).toHaveCount(0)
  })

  test('should trim whitespace from todo text', async ({ page }) => {
    await page.locator(TODO_INPUT).fill('  Buy milk  ')
    await page.locator(TODO_INPUT).press('Enter')

    // Text should be trimmed
    await expect(page.locator(TODO_ITEMS)).toHaveText(['Buy milk'])
  })

})
