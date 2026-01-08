## Take-Home Assessment

This project contains a full end-to-end automation test flow for an e-commerce site.
Implemented using Playwright Test with TypeScript (strict mode), following Page Object Model (POM) structure.


---

## Project Structure

/src
 ├─ selectors/       # Separate files for all selectors
 ├─ pages/           # Page Object Model classes
 ├─ models/          # Interfaces & classes (e.g., Product, CartItem)
 ├─ fixtures/        # Auth sessions & reusable fixtures
 ├─ test-data/       # Product names or test input files
 └─ tests/           # Test specification files
playwright.config.ts  # Configuration
package.json          # Dependencies
README.md             # Project info

---

## Prerequisites

- Node.js >= 18
- npm or yarn
- Playwright installed

---

## Installation

```bash
git clone <repository_url>
cd <project_folder>
npm install
npx playwright install

---

## Running Tests

# Run all tests
npx playwright test

# Run a specific test file
npx playwright test tests/e2e.spec.ts

# Run tests with HTML report
npx playwright test --reporter=html
