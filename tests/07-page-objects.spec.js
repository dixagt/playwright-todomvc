// @ts-check
import { test, expect } from '@playwright/test'

/**
 * LESSON 7: Page Object Model (POM)
 *
 * The Page Object Model is a design pattern that wraps page interactions
 * in a class. This makes tests cleaner and easier to maintain — if the
 * UI changes, you only update the Page Object, not every test.
 *
 * Concepts covered:
 * - Creating a Page Object class
 * - Using the Page Object in tests
 * - Why POM makes tests more readable and maintainable
 */

// ── Page Object ──────────────────────────────────────────────────────────────

class TodoPage {
  constructor(page) {
    this.page = page

    // Define all locators in one place
    this.input       = page.locator('.new-todo')
    this.items       = page.locator('.todo-list li')
    this.toggleAll   = page.locator('#toggle-all')
    this.itemCount   = page.locator('.todo-count')
    this.clearBtn    = page.locator('.clear-completed')
    this.filterAll   = page.locator('.filters a').filter({ hasText: 'All' })
    this.filterActive    = page.locator('.filters a').filter({ hasText: 'Active' })
    this.filterCompleted = page.locator('.filters a').filter({ hasText: 'Completed' })
  }

  async goto() {
    await this.page.goto('')
  }

  async addTodo(text) {
    await this.input.fill(text)
    await this.input.press('Enter')
  }

  async addTodos(texts) {
    for (const text of texts) {
      await this.addTodo(text)
    }
  }

  async completeTodo(index) {
    await this.items.nth(index).locator('.toggle').check()
  }

  async deleteTodo(index) {
    await this.items.nth(index).hover()
    await this.items.nth(index).locator('.destroy').click()
  }

  async editTodo(index, newText) {
    await this.items.nth(index).dblclick()
    const editInput = this.items.nth(index).locator('.edit')
    await editInput.clear()
    await editInput.fill(newText)
    await editInput.press('Enter')
  }
}

// ── Tests using the Page Object ───────────────────────────────────────────────

test.describe('Page Object Model demo', () => {
  let todoPage

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page)
    await todoPage.goto()
  })

  test('add and complete a todo using the Page Object', async () => {
    await todoPage.addTodos(['Buy milk', 'Walk the dog', 'Read a book'])

    await todoPage.completeTodo(0)

    await expect(todoPage.items.nth(0)).toHaveClass(/completed/)
    await expect(todoPage.itemCount).toContainText('2')
  })

  test('filter active todos using the Page Object', async () => {
    await todoPage.addTodos(['Buy milk', 'Walk the dog'])
    await todoPage.completeTodo(0)

    await todoPage.filterActive.click()

    await expect(todoPage.items).toHaveCount(1)
    await expect(todoPage.items).toHaveText(['Walk the dog'])
  })

  test('edit a todo using the Page Object', async () => {
    await todoPage.addTodo('Buy milk')
    await todoPage.editTodo(0, 'Buy oat milk')

    await expect(todoPage.items.nth(0)).toHaveText('Buy oat milk')
  })

  test('delete a todo using the Page Object', async () => {
    await todoPage.addTodos(['Buy milk', 'Walk the dog'])
    await todoPage.deleteTodo(0)

    await expect(todoPage.items).toHaveCount(1)
    await expect(todoPage.items).toHaveText(['Walk the dog'])
  })

})
