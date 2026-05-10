// @ts-check
import { test, expect } from '@playwright/test'

/**
 * LESSON 3: Editing todos
 *
 * Concepts covered:
 * - locator.dblclick()   — double-click to enter edit mode
 * - locator.clear()      — clear an input field
 * - locator.press('Escape') — cancel an edit
 * - locator.press('Enter')  — save an edit
 */

const TODO_INPUT = '.new-todo'
const TODO_ITEMS  = '.todo-list li'

async function addTasks(page, tasks) {
  for (const task of tasks) {
    await page.locator(TODO_INPUT).fill(task)
    await page.locator(TODO_INPUT).press('Enter')
  }
}

test.describe('Editing todos', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('')
    await addTasks(page, ['Buy milk', 'Walk the dog', 'Read a book'])
  })

  test('should allow me to edit a todo', async ({ page }) => {
    // Double-click the second item to enter edit mode
    await page.locator(TODO_ITEMS).nth(1).dblclick()

    // The edit input appears — clear it and type new text
    const editInput = page.locator(TODO_ITEMS).nth(1).locator('.edit')
    await editInput.clear()
    await editInput.fill('Walk the cat')
    await editInput.press('Enter')

    // The item should now show the new text
    await expect(page.locator(TODO_ITEMS).nth(1)).toHaveText('Walk the cat')
  })

  test('should save edits on blur (clicking away)', async ({ page }) => {
    await page.locator(TODO_ITEMS).nth(0).dblclick()

    const editInput = page.locator(TODO_ITEMS).nth(0).locator('.edit')
    await editInput.clear()
    await editInput.fill('Buy oat milk')

    // Click somewhere else to trigger blur/save
    await page.locator('h1').click()

    await expect(page.locator(TODO_ITEMS).nth(0)).toHaveText('Buy oat milk')
  })

  test('should cancel edits on Escape', async ({ page }) => {
    await page.locator(TODO_ITEMS).nth(0).dblclick()

    const editInput = page.locator(TODO_ITEMS).nth(0).locator('.edit')
    await editInput.clear()
    await editInput.fill('This should not be saved')
    await editInput.press('Escape')

    // Original text should be preserved
    await expect(page.locator(TODO_ITEMS).nth(0)).toHaveText('Buy milk')
  })

  test('should remove a todo if the edit is cleared', async ({ page }) => {
    await page.locator(TODO_ITEMS).nth(1).dblclick()

    const editInput = page.locator(TODO_ITEMS).nth(1).locator('.edit')
    await editInput.clear()
    await editInput.press('Enter')

    // Item should be removed — only 2 remain
    await expect(page.locator(TODO_ITEMS)).toHaveCount(2)
  })

})
