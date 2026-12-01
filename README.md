# Ionic Kitchen Sink

The Ionic Kitchen Sink is a collection of demos of Ionic components.

It can be previewed live on the Ionic Framework documentation site here: https://ionicframework.com/docs


## Getting Started

To start building, clone this repository:

```bash
git clone https://github.com/ionic-team/docs-demo.git
```

Once cloned, run the following to install dependencies and run the app:

```bash
npm i
npm start
```

## Production

To build for production, run:

```bash
npm run build
```


## Linting

The code is checked with [ESLint](https://eslint.org/) and formatted with [Prettier](https://prettier.io/), using Ionic's shared configs. `npm run lint` also type-checks the Playwright tests, which ESLint and Playwright don't do on their own. Pull requests must pass `npm run lint`.

- Check for issues: `npm run lint`
- Fix what can be fixed automatically: `npm run lint:fix`

## Tests

To run the unit tests and the end-to-end tests, run:

```bash
npm test
```

The end-to-end tests use Playwright. Install its browser once before running them:

```bash
npx playwright install chromium
```

To run only the unit tests, run:

```bash
npm run test:unit
```

To run the unit tests and watch for file changes during development, run:

```bash
npm run test:unit:watch
```

To run only the end-to-end tests, run:

```bash
npm run test:e2e
```

Every end-to-end test runs in both Material Design and iOS mode.
