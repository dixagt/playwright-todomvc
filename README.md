# Playwright TodoMVC — Learning Project

A structured set of Playwright tests against the [TodoMVC demo app](https://demo.playwright.dev/todomvc), designed to teach Playwright from the ground up.

---

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers (run once)
npx playwright install
```

---

## Running Tests

```bash
# Run all tests (headless, all browsers)
npm test

# Run with a visible browser window
npm run test:headed

# Run with the Playwright UI (interactive, great for learning)
npm run test:ui

# Open the HTML report after a run
npm run test:report
```

---

## Lessons

| File | What you learn |
|---|---|
| `01-adding-todos.spec.js` | `goto`, `fill`, `press`, `toHaveCount`, `toHaveText` |
| `02-completing-todos.spec.js` | `check`, `uncheck`, `nth`, `toHaveClass`, `toBeChecked` |
| `03-editing-todos.spec.js` | `dblclick`, `clear`, `Escape` key, edit mode |
| `04-deleting-todos.spec.js` | `hover`, `destroy` button, `filter`, `clear-completed` |
| `05-filtering-todos.spec.js` | Filter views, `toHaveAttribute`, persistence after reload |
| `06-screenshots-and-traces.spec.js` | `screenshot()`, `attach()`, debugging with `page.pause()` |
| `07-page-objects.spec.js` | Page Object Model pattern — cleaner, maintainable tests |

---

## Key Playwright Concepts

### Locators
```js
page.locator('.todo-list li')          // CSS selector
page.locator('text=Buy milk')          // text selector
page.locator('.todo-list li').nth(0)   // first item
page.locator('.todo-list li').filter({ hasText: 'milk' })  // filter by text
```

### Actions
```js
await locator.click()
await locator.fill('text')
await locator.press('Enter')
await locator.dblclick()
await locator.hover()
await locator.check()    // checkbox
await locator.uncheck()  // checkbox
```

### Assertions
```js
await expect(locator).toHaveCount(3)
await expect(locator).toHaveText(['a', 'b', 'c'])
await expect(locator).toContainText('milk')
await expect(locator).toHaveClass(/completed/)
await expect(locator).toBeVisible()
await expect(locator).toBeChecked()
await expect(locator).toHaveValue('text')
```

### Debugging
```js
await page.pause()          // pause and open Playwright Inspector
await page.screenshot()     // take a screenshot
npx playwright test --ui    // interactive UI mode
npx playwright test --headed  // see the browser
```

---

## Viewing the Report

After running `npm test`, open the HTML report:

```bash
npm run test:report
```

This opens a browser with a full breakdown of every test — pass/fail, screenshots on failure, traces for debugging.
