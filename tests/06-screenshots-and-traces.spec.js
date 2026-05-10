// @ts-check
import { test, expect } from '@playwright/test'

/**
 * LESSON 6: Screenshots, traces, and debugging
 *
 * Concepts covered:
 * - page.screenshot()        — capture a screenshot manually
 * - test.info().attach()     — attach files to the test report
 * - page.pause()             — pause execution for manual inspection (use in headed mode)
 * - expect().toMatchSnapshot() — visual regression testing
 */

const TODO_INPUT = '.new-todo'
const TODO_ITEMS  = '.todo-list li'

test.describe('Screenshots and debugging', () => {

  test('take a screenshot of the empty app', async ({ page }) => {
    await page.goto('')

    // Take a screenshot and save it
    const screenshot = await page.screenshot({ path: 'screenshots/empty-app.png' })

    // Attach it to the test report so you can view it in the HTML report
    await test.info().attach('empty-app', {
      body: screenshot,
      contentType: 'image/png',
    })
  })

  test('take a screenshot after adding todos', async ({ page }) => {
    await page.goto('')

    await page.locator(TODO_INPUT).fill('Buy milk')
    await page.locator(TODO_INPUT).press('Enter')
    await page.locator(TODO_INPUT).fill('Walk the dog')
    await page.locator(TODO_INPUT).press('Enter')

    // Complete the first item
    await page.locator(TODO_ITEMS).nth(0).locator('.toggle').check()

    const screenshot = await page.screenshot({ path: 'screenshots/with-todos.png' })
    await test.info().attach('with-todos', {
      body: screenshot,
      contentType: 'image/png',
    })

    // Still assert correctness
    await expect(page.locator(TODO_ITEMS)).toHaveCount(2)
  })

  test('screenshot a specific element', async ({ page }) => {
    await page.goto('')

    await page.locator(TODO_INPUT).fill('Buy milk')
    await page.locator(TODO_INPUT).press('Enter')

    // Screenshot just the todo list, not the whole page
    const listScreenshot = await page.locator('.todoapp').screenshot({
      path: 'screenshots/todo-list-only.png',
    })

    await test.info().attach('todo-list-only', {
      body: listScreenshot,
      contentType: 'image/png',
    })
  })

  /**
   * DEBUGGING TIP:
   * To pause a test and inspect the browser manually, add:
   *   await page.pause()
   * Then run with: npm run test:headed
   * A Playwright Inspector window will open.
   */

})
