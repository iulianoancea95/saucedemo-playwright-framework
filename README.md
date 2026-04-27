# SauceDemo Playwright/TypeScript Framework 

I used Paywright cu Typescript for the following reasons: 
- native support for multiple browsers (Chromium, Firefox) and for parallel running of test cases
- uses auto-waiting and implicit retry's to reduce flaky tests
- TypeScript uses static types in order to identify errors early 
- uses storage state for saving the current session in order to use in next following tests


## Structură
- `pages/` - page objects (POM structure)
- `actions/` - business flow actions
- `fixtures/` - custom Playwright fixtures (to inject pages and actions in tests)
- `tests/` - test specs with assertions and hooks (beforeEach and afterEach)
- `test-data/` - users, checkout data, products
- `utils/` - base page, logger, env (for test, dev etc), framework error, price helpers


## Installation 

Node.js has to be installed (https://nodejs.org). Verify Node is installed.

```bash
node -v
```
After instalation, in the root project folder issue the following commands:

```bash
npm install
npx playwright install
```

## Run the tests using the following commands
```bash
npm test
npm run test:headed
npm run test:debug
npm run test:smoke
npm run test:regression
npm run typecheck
npm run report
```

## Tags examples
- `@smoke`
- `@regression`
- `@negative`
- `@cancel-flow`
- `@post-checkout`
