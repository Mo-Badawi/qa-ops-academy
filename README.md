# QA OPS Academy

A free software testing course that runs in the browser: 28 modules, 423 lessons, 1,300 questions, and labs where you find, prove and report real defects. No account and no build step. Progress stays in your browser, and the course opens without a network after your first visit.

Live course: https://mo-badawi.github.io/qa-ops-academy/

It combines four projects (QA OPS Academy, API OPS, DS Zone and Memory Map) into one course.

## Start

Open `index.html`, or run a local server:

```bash
npm start
```

Then go to http://localhost:8080.

## What is inside

| Line | You learn |
|---|---|
| Foundations | Quality, requirements, test design, bug reports |
| Team and delivery | Agile, Git, CI/CD, test strategy |
| Code and data | Data structures, how they look in memory, SQL |
| API | HTTP, REST, authentication, contracts, events, observability |
| Automation | Selenium with Java, Playwright with TypeScript, mobile, compatibility |
| Beyond functional | Performance, security, accessibility |
| AI | Testing with AI, and testing AI features |
| Launch | A full project, portfolio and interviews |

**Labs**

- **Bug hunt**: every round builds a shop with different defects from a seed. You file reports and make the release call.
- **Coding interview lab**: 37 problems of the kind that QA and SDET interviews ask. You name the edge cases, write JavaScript, and hidden tests check the answer and the speed.
- **Mutation arena**: your tests run against 43 broken versions of 7 functions.
- **Selector dojo**: write a selector that still works after the next release.
- **Playwright playground**: Playwright-style tests run in the page, against healthy and broken builds.
- SQL console, API client, load simulator and memory map.

**Around the lessons**: spaced review of every question you answer, five timed exams, and a passport with skills, evidence and a portfolio you can export.

**Starter kits** in `kits/`: the NimbusCart API, and Playwright, Selenium and k6 suites that test it. Each has its own README.

## Good to know

- The interface, the API OPS lessons and the memory maps are in English and Arabic. The other lessons are in English.
- The code exercises inside lessons check your answer against patterns. They do not compile Java. The mutation arena and the Playwright playground do run your code.
- The Playwright playground supports the common part of the API. For all of it, use `kits/playwright`.
- API OPS calls public practice APIs. If they cannot be reached, a built-in replica answers and says so.
- The passport can save the whole course for offline use, and download your progress as a file. Two open tabs add their progress together.
- The certificate is a record of your work here. It is not an accredited qualification.

## Work on it

```bash
npm install
```

```bash
npm test
```

```bash
npx playwright install chromium
```

```bash
npm run e2e
```

What the browser tests cover:

| File | What it checks |
|---|---|
| `journey.spec.js` | A robot learner finishes all 423 lessons, every exercise and all 22 finals |
| `resilience.spec.js` | Damaged or hostile saved data, two tabs, full storage, offline use, broken addresses |
| `coding.spec.js` | The coding lab: right, wrong, slow and endless solutions |
| `labs.spec.js`, `course.spec.js` | The labs, exams, review and passport |
| `ui.spec.js`, `pages.spec.js` | Layout and accessibility of every page, on desktop and phone, light and dark, English and Arabic |

On GitHub the same tests also run in Firefox and WebKit, and `npm run e2e:real` compares the built-in replica with the real practice APIs.

| Path | What it holds |
|---|---|
| `content/` | The lessons, one file per module |
| `js/catalog.js` | Lines, modules and their order |
| `js/lesson.js`, `js/widgets.js` | Lesson page and exercise types |
| `js/labs-*.js` | The labs |
| `content/problems.js` | The problems of the coding lab, with tests, hints and solutions |
| `js/index.data.js`, `js/bank.data.js` | Generated. Run `npm run build` after you change a lesson |
| `tests/` | Content checks, and browser tests of every page and lab |

`npm test` fails if a lesson lacks a part, an exercise cannot be solved, or the generated files are out of date.

## Publish

Open Settings, Pages, and choose GitHub Actions as the source. After that `pages.yml` publishes every push to `main`.

MIT licence.
