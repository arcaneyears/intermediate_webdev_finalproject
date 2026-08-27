# Interest Rate Calculator

A simple interest calculator built as the final project for the *Introduction to
Web Development* course. The project starts from a broken template and is fixed,
tested, and packaged across three parts.

## Part A — Fix the existing errors

**`index.html`**

- Added the `<!DOCTYPE html>` declaration and a `lang` attribute.
- Added `<meta charset>` and a responsive viewport meta tag.
- Added a working favicon (`favicon.svg`).
- Verified the stylesheet is linked correctly so the CSS applies.
- Referenced `script.js` with `defer` so the DOM exists before the script runs.
- Added labels tied to their inputs for accessibility.

**`src/script.js`**

- The original `compute()` read only the principal and never produced a result.
- All three inputs are now read, and every value is passed through `Number()`
  before it is used, so the fields are never concatenated as strings.
- Missing elements and invalid input are handled explicitly, so the click
  handler cannot throw a `TypeError`.

## Part B — Make it testable

The business logic lives in a standalone `calculate(principal, rate, years)`
function so it can be tested without a browser. `src/script.js` exports it under
Node while staying a plain script in the browser.

```bash
npx jasmine
```

Two specs cover the calculation and the string-to-number conversion.

## Part C — Webpack and SEO

```bash
npx webpack
```

Bundles and minifies `src/script.js` into `dist/main.js` in production mode, and
emits `index.html` and `favicon.ico` alongside it so `dist/` is distributable.

SEO improvements in `index.html`:

| Element | Value |
| --- | --- |
| `<title>` | Interest Rate Calculator \| Simple Interest Made Easy |
| `<meta name="description">` | Describes what the calculator does and what to enter |
| `<h1>` | Simple Interest Calculator |

## Running locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

## Formula

```
Simple Interest = (Principal x Rate x Years) / 100
```

A deposit of 10000 at 5% for 3 years returns 1500.00.
