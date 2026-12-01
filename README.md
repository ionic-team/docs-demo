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

The code is checked with [ESLint](https://eslint.org/) and formatted with [Prettier](https://prettier.io/), using Ionic's shared configs. Pull requests must pass `npm run lint`.

- Check for issues: `npm run lint`
- Fix what can be fixed automatically: `npm run lint:fix`

## Unit Tests

To run the unit tests once, run:

```bash
npm test
```

To run the unit tests and watch for file changes during development, run:

```bash
npm run test:unit:watch
```
