# SauceDemo Playwright/TypeScript Framework 

Am folosit Paywright cu Typescript deoarece: 
- are suport nativ pentru multiple browsere (Chromium, Firefox) si pentru rularea testelor in paralel
- foloseste auto-waiting si retry-uri implicite ajuta ca testele sa fie mai stabile
- TypeScript foloseste tipuri statice ce ajuta la detectarea erolior mai din timp
- foloeste storage state pentru a salva sesiunea si a o reutilza in toate testele


## Structură
- `pages/` - page objects (pe structura POM)
- `actions/` - business flow actions
- `fixtures/` - custom Playwright fixtures (injecteaza pages si actions in teste)
- `tests/` - test specs cu assertions și hooks (beforeEach si afterEach)
- `test-data/` - users, checkout data, products
- `utils/` - base page, logger, env (pentru test, dev etc), framework error, price helpers


## Instalare 

Node.js trebuie sa fie instalat (https://nodejs.org). Verifica ca Node s-a instalat corect.

```bash
node -v
```
Dupa ce s-a instalat, in folderul proiectului se ruleaza comenzile:

```bash
npm install
npx playwright install
```

## Comenzi utile (pentru rularea testelor)
```bash
npm test
npm run test:headed
npm run test:debug
npm run test:smoke
npm run test:regression
npm run typecheck
npm run report
```

## Exemple de tag-uri
- `@smoke`
- `@regression`
- `@negative`
- `@cancel-flow`
- `@post-checkout`
