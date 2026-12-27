/* Playwright. Content only. The "playlab" exercises run the learner's test against a live page. */
QA.module("m20", function () {
const { lessonOf: L, q, opt, tier } = QA;
const chapters = [
L(1, "What Playwright changed", {
  objectives: ["Say what Playwright does differently from Selenium", "Choose a tool for a given team, with reasons", "Name the parts of a Playwright project"],
  explainHTML: `<p>Selenium sends each command to a browser driver as a separate request. Your code decides when the page is ready. Playwright keeps one connection open to the browser and <b>waits for you</b>: before a click it checks that the element is visible, stable, enabled and not covered.</p><p>It also ships what Selenium teams usually assemble by hand: a test runner, parallel workers, assertions that retry, network interception, and a trace viewer that replays a failed run step by step.</p><p>Neither tool is the right answer everywhere. Selenium supports more languages and more unusual browsers, and huge suites already run on it. Knowing both makes you useful on either kind of team.</p>`,
  tip: "In an interview, name the trade-off rather than a winner: what the team already runs, which browsers matter, which language the developers use.",
  mistake: "Rewriting a healthy Selenium suite because Playwright is newer. A rewrite costs months and finds no bugs while it happens.",
  example: "NimbusCart keeps its Java Selenium suite for checkout and writes all new coverage in Playwright, next to the TypeScript front end.",
  activity: { type: "sorting", instructions: "Put each property with the tool it describes best.", buckets: ["Playwright", "Selenium"], items: [
    { label: "Trace viewer that replays a failed run", bucket: 0 }, { label: "Waits for an element to be ready before every click", bucket: 0 }, { label: "Can answer network requests itself, with no extra tool", bucket: 0 },
    { label: "Official bindings for Java, Python, C#, Ruby and JavaScript, on a W3C standard", bucket: 1 }, { label: "You choose and wire up the test runner yourself", bucket: 1 }, { label: "Drives the real Safari on macOS", bucket: 1 }] },
  quiz: [q("What does Playwright check before it clicks a button?", ["That the page has no console errors", "That it is visible, stable and enabled", "That every image and font on the page has been loaded", "That the button has a test id"], 1, "These are the actionability checks. They remove most hand-written waits."),
    q("A team has 900 stable Selenium tests. What is the sensible first step with Playwright?", ["Convert all 900 before writing anything new", "Delete the Selenium suite", "Avoid Playwright completely", "Write new coverage in it and leave the healthy tests alone"], 3, "Migration has to pay for itself. New work is where a new tool earns its place."),
    q("Which statement about WebKit in Playwright is accurate?", ["It is close to Safari, but not Safari itself", "It is the same Safari your users run", "It is Chromium with Safari's user agent and the size of its window", "It cannot run on Linux"], 0, "It catches most Safari-type problems. For final sign-off on real Safari you still need a Mac or a device cloud.")]
}),
L(2, "Your first test, against a live page", {
  objectives: ["Read the shape of a Playwright test", "Sign in and assert the result", "Prove a test can fail"],
  explainHTML: `<p>A test receives a fresh <code>page</code>, does what a user would do, and asserts what the user would see.</p><pre class="code">test('shopper can sign in', async ({ page }) =&gt; {
  await page.goto('/');
  await page.getByLabel('Email').fill('qa@nimbuscart.test');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
});</pre><p>Every action is asynchronous, so every action needs <code>await</code>. A missing <code>await</code> is the most common beginner bug: the test ends before the work does.</p><p>The editor below runs your test on the small shop next to it. Then it runs the same test on a <b>broken build</b>. A good test passes on the first and fails on the second.</p>`,
  tip: "After writing a test, break the feature on purpose and watch the test go red. A test you have never seen fail is a guess.",
  mistake: "Ending a test after the click. No assertion means it passes even when sign-in is broken.",
  example: "The password for this shop is nimbus123.",
  activity: { type: "playlab", instructions: "Finish the sign-in test. It must pass on the healthy build and fail when sign-in is broken.", starter: `test('shopper can sign in', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Email').fill('qa@nimbuscart.test');
  // 1. fill the password: nimbus123
  // 2. click the Sign in button
  // 3. assert that the Products heading is visible
});`, solution: `test('shopper can sign in', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Email').fill('qa@nimbuscart.test');
  await page.getByLabel('Password').fill('nimbus123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
});`, broken: [["signin", "Sign in does nothing"]] },
  quiz: [q("A test finishes green in 20 ms although it should open a page. What is the likeliest cause?", ["The site is very fast", "Playwright cached the page", "An await is missing, so the test ended early", "The browser is headless"], 2, "Without await the promise is never waited for and the test ends with nothing checked."),
    q("Why does the lab also run your test on a broken build?", ["To measure how much slower the broken build responds", "To show that the test can fail", "To check the browser version", "Because Playwright requires it"], 1, "Passing on good code is half the job. Detecting bad code is the other half."),
    q("What does each Playwright test get by default?", ["A new, isolated browser context", "The previous test's cookies", "A shared logged-in page", "A new computer"], 0, "Isolation means order does not matter and tests can run in parallel.")]
}),
L(3, "Locators that survive a redesign", {
  objectives: ["Prefer locators a user would recognise", "Handle several matching elements", "Know when a test id is the right call"],
  explainHTML: `<p>A CSS path describes how a page is built today. A role and a name describe what the user sees, and that changes far less often.</p><ol><li><code>getByRole('button', { name: 'Checkout' })</code> first. It also proves the control has an accessible name.</li><li><code>getByLabel</code> for form fields.</li><li><code>getByText</code> for plain content.</li><li><code>getByTestId</code> when nothing visible is unique.</li><li>CSS or XPath last.</li></ol><p>Playwright is <b>strict</b>: if a locator matches three buttons, the click fails instead of picking one. Narrow it down: <code>page.getByRole('article').filter({ hasText: 'Desk lamp' }).getByRole('button', { name: 'Add to cart' })</code>.</p>`,
  tip: "If getByRole cannot find a button, check the page first. A div with a click handler has no role, and that is an accessibility bug worth reporting.",
  mistake: "Silencing a strictness error with .first(). The test then clicks whatever happens to come first after the next change.",
  example: "NimbusCart renamed every CSS class in one release. The role-based tests kept passing; the class-based ones all broke with no product bug behind it.",
  activity: { type: "playlab", instructions: "Add the Desk lamp to the cart. Your test must also pass on the next release, where every class name and id has changed.", starter: `test('add the desk lamp', async ({ page }) => {
  await page.goto('/products');
  // This works today and breaks next release. Rewrite it.
  await page.locator('#p2 > .btn-add').click();
  await expect(page.getByRole('status')).toHaveText('Cart: 1 item');
});`, solution: `test('add the desk lamp', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('article').filter({ hasText: 'Desk lamp' })
    .getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('status')).toHaveText('Cart: 1 item');
  await expect(page.getByTestId('total')).toHaveText('$24.00');
});`, alsoPass: [["next", "Next release: classes and ids renamed"]], broken: [["badge", "The cart count never updates"]] },
  quiz: [q("Which locator is most likely to survive a visual redesign?", ["locator('.btn.btn-lg.mt-3')", "locator('div:nth-child(4) > button')", "locator('//div[2]/button[1]')", "getByRole('button', { name: 'Place order' })"], 3, "The label and role change only when the product's meaning changes."),
    q("A click fails with 'strict mode violation: resolved to 3 elements'. What should you do?", ["Narrow the locator to the one you mean", "Add .first() and move on", "Turn strict mode off", "Add a two-second wait"], 0, "The error is telling you the test is ambiguous."),
    q("When is getByTestId a reasonable choice?", ["Always, before anything else", "When no role or text identifies the element", "When the element has a role and a name but the text is translated", "Only for buttons"], 1, "Test ids are stable but invisible to users, so they prove less.")]
}),
L(4, "Assertions that wait", {
  objectives: ["Use web-first assertions", "Tell a retrying assertion from a snapshot of a value", "Remove fixed waits"],
  explainHTML: `<p>Modern pages update a moment after you act. <code>await expect(locator).toHaveText('Cart: 1 item')</code> keeps checking until it is true or the time runs out. That is a <b>web-first assertion</b>.</p><p>This looks similar and is wrong: <code>expect(await locator.textContent()).toBe('Cart: 1 item')</code>. It reads the text once, probably too early, and compares a stale value.</p><p><code>waitForTimeout(3000)</code> is worse: always three seconds slow, and still not enough on a bad day.</p>`,
  tip: "Look for the word await before expect. If the value is read inside the brackets, it is a one-time check.",
  mistake: "Raising the timeout until the test goes green. Find out what the page is waiting for and assert on that.",
  example: "The shop's cart count updates about a third of a second after the click, like a real API call.",
  activity: { type: "playlab", instructions: "This test is flaky. Fix the assertions so they wait, remove the fixed wait, and catch a build where the total is wrong.", forbid: [[/waitForTimeout/, "No fixed waits"]], starter: `test('two lamps cost 48 dollars', async ({ page }) => {
  await page.goto('/products');
  const lamp = page.getByRole('article').filter({ hasText: 'Desk lamp' });
  await lamp.getByRole('button', { name: 'Add to cart' }).click();
  await lamp.getByRole('button', { name: 'Add to cart' }).click();
  await page.waitForTimeout(50);
  expect(await page.getByRole('status').textContent()).toBe('Cart: 2 items');
  // also check the total, test id "total"
});`, solution: `test('two lamps cost 48 dollars', async ({ page }) => {
  await page.goto('/products');
  const lamp = page.getByRole('article').filter({ hasText: 'Desk lamp' });
  await lamp.getByRole('button', { name: 'Add to cart' }).click();
  await lamp.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByRole('status')).toHaveText('Cart: 2 items');
  await expect(page.getByTestId('total')).toHaveText('$48.00');
});`, broken: [["total", "The total ignores quantity"]] },
  quiz: [q("Which line retries until it is true?", ["expect(await cart.textContent()).toBe('2')", "expect(cart.textContent()).toBe('2')", "await expect(cart).toHaveText('2')", "assert(cart == '2')"], 2, "The locator goes in, so Playwright can read it again and again."),
    q("What is wrong with a fixed three-second wait?", ["It is not allowed in TypeScript", "It is slow every time and still too short sometimes", "It skips the next assertion", "Nothing, if the suite is small"], 1, "Fixed waits cost time on good days and fail on bad ones."),
    q("How do you assert that an error message is gone?", ["await expect(error).toBeHidden()", "expect(error).toBe(null)", "await page.waitForTimeout(1000)", "Take a screenshot"], 0, "toBeHidden passes when the element is missing or not visible, and it retries.")]
}),
L(5, "The TypeScript a tester needs", {
  objectives: ["Read type annotations", "Describe test data with an interface", "Let the compiler catch test bugs"],
  explainHTML: `<p>TypeScript is JavaScript plus a checker that reads your code before it runs. For tests you need a small part of it.</p><pre class="code">interface Product { name: string; price: number; tags?: string[] }

function cartTotal(items: Product[]): number {
  return items.reduce((sum, p) =&gt; sum + p.price, 0);
}</pre><p>The question mark makes a field optional. <code>Product[]</code> is a list of products. The <code>: number</code> after the brackets is what the function returns. Write <code>price: "24"</code> and the editor underlines it before any test runs.</p>`,
  tip: "Type the data that crosses a boundary: API responses, fixtures, configuration. Let the compiler infer the rest.",
  mistake: "Using any to silence an error. It switches the checker off exactly where it found something.",
  example: "A NimbusCart test compared a price string with a number and always failed. A typed response object showed the mismatch while typing.",
  activity: { type: "codelab", instructions: "Write a typed test-data factory.", task: "Declare an interface User with email (string), password (string) and an optional role (string). Then write a function makeUser that takes a Partial<User> called overrides and returns a User.", starterCode: "// interface User { ... }\n\n// function makeUser(...)\n", requiredPatterns: [
    { label: "interface User is declared", regex: /interface\s+User\s*\{/ }, { label: "email and password are strings", regex: /email\s*:\s*string[\s\S]*password\s*:\s*string/ }, { label: "role is optional", regex: /role\s*\?\s*:\s*string/ }, { label: "makeUser takes Partial<User>", regex: /makeUser\s*\([^)]*Partial\s*<\s*User\s*>/ }, { label: "makeUser returns User", regex: /\)\s*:\s*User\b/ }, { label: "overrides are spread last", regex: /\.\.\.\s*overrides\s*,?\s*\}/ }], forbiddenPatterns: [{ label: "No any", regex: /:\s*any\b/ }],
    hint: "interface User { email: string; password: string; role?: string }\n\nfunction makeUser(overrides: Partial<User> = {}): User {\n  return { email: `qa+${Date.now()}@nimbuscart.test`, password: 'nimbus123', ...overrides };\n}" },
  quiz: [q("What does role?: string mean?", ["role is a question", "role must be empty", "role may be a string or missing", "role is any type"], 2, "The question mark marks an optional field."),
    q("Why spread overrides last in a factory?", ["So the defaults replace the values that a test forgot", "So the test's own values win", "TypeScript requires it", "To copy the function"], 1, "Later keys replace earlier ones."),
    q("When does TypeScript catch a wrong type?", ["Before the test runs", "Only in production", "After the test fails", "When the browser opens"], 0, "The checker reads the source, so mistakes surface in the editor or in CI.")]
}),
L(6, "Fixtures and page objects", {
  objectives: ["Keep page knowledge in one place", "Share setup through a fixture", "Avoid page objects that hide the test"],
  explainHTML: `<p>A <b>page object</b> holds the locators and actions for one screen. When the screen changes, one file changes.</p><p>A <b>fixture</b> is setup that a test asks for by name. Playwright builds it before the test and cleans it up after, only for tests that need it.</p><pre class="code">export const test = base.extend&lt;{ cart: CartPage }&gt;({
  cart: async ({ page }, use) =&gt; {
    const cart = new CartPage(page);
    await cart.open();
    await use(cart);        // the test runs here
    await cart.empty();     // cleanup, even after a failure
  },
});</pre>`,
  tip: "Keep assertions about business results in the test. A reader should see what is being checked without opening three files.",
  mistake: "One giant BasePage that every class inherits from. Every change then risks every test.",
  example: "The starter kit in this course has a LoginPage, a CartPage and a signed-in fixture you can copy.",
  activity: { type: "codelab", instructions: "Write a page object for the cart.", task: "Write class CartPage. Its constructor receives page. It exposes a checkout button locator found by role, and an async method checkout() that clicks it.", starterCode: "import { type Page, type Locator } from '@playwright/test';\n\nexport class CartPage {\n\n}\n", requiredPatterns: [
    { label: "constructor receives a Page", regex: /constructor\s*\([^)]*page\s*:\s*Page/ }, { label: "The button is found by role and name", regex: /getByRole\(\s*['"]button['"]\s*,\s*\{\s*name/ }, { label: "checkout is async", regex: /async\s+checkout\s*\(/ }, { label: "The click is awaited", regex: /await\s+this\.\w+\.click\(\)/ }], forbiddenPatterns: [{ label: "No fixed waits", regex: /waitForTimeout/ }],
    hint: "export class CartPage {\n  readonly checkoutButton: Locator;\n  constructor(private page: Page) {\n    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });\n  }\n  async checkout() {\n    await this.checkoutButton.click();\n  }\n}" },
  quiz: [q("When does the code after await use(cart) run?", ["Never", "Before the test", "After the test, even if it failed", "Only when the test passes"], 2, "That is the teardown half of the fixture."),
    q("What is the main benefit of a page object?", ["A screen change is fixed in one file", "Tests run faster", "It removes the need for assertions", "It finds bugs on its own"], 0, "It is about the cost of change."),
    q("Where should 'the order total is $48' be asserted?", ["In the BasePage", "In the test itself", "In the configuration file", "Nowhere"], 1, "The expected result belongs where a reader looks for it.")]
}),
L(7, "Set up through the API", {
  objectives: ["Create test data without the interface", "Reuse a signed-in session", "Test one thing at a time"],
  explainHTML: `<p>A checkout test should not click through sign-up, sign-in and search first. Those screens have their own tests. Use the API to reach the starting point, then use the browser for the part you are testing.</p><p>Playwright has a <code>request</code> fixture for that. It can also save cookies and storage once and give them to every test:</p><pre class="code">await page.context().storageState({ path: 'auth/shopper.json' });
// playwright.config.ts
use: { storageState: 'auth/shopper.json' }</pre>`,
  tip: "Keep the auth folder out of Git. A saved session is a credential.",
  mistake: "Sharing one account between parallel tests. They empty each other's cart and fail at random.",
  example: "NimbusCart's checkout tests went from 40 seconds to 9 each once sign-in and cart setup moved to the API.",
  activity: { type: "order", instructions: "Put the steps of a fast, independent checkout test in order.", items: ["Create a unique user through the API", "Add a product to that user's cart through the API", "Open the checkout page with the saved session", "Pay in the browser, as a shopper would", "Assert the confirmation on screen", "Check through the API that the order was stored"] },
  quiz: [q("Why create test data through the API?", ["The interface cannot create data", "It is faster and unrelated screens cannot break the test", "It avoids needing assertions", "APIs have no bugs"], 1, "A failure then points at the thing under test."),
    q("Where should auth/shopper.json live?", ["In Git, encrypted with a key that the team shares", "In a public bucket", "In Git, so everyone has it", "Outside Git, created during the run"], 3, "It holds a live session."),
    q("Two parallel tests fail only when they run together. What do you suspect first?", ["Shared data, such as one account", "The monitor size", "A locator that matches more than one element on the page", "The trace viewer"], 0, "Failures that depend on company usually mean shared state.")]
}),
L(8, "Control the network", {
  objectives: ["Simulate failures you cannot cause on demand", "Know what a mocked test does not prove", "Assert on a request"],
  explainHTML: `<p>How does the shop behave when payment returns 500? You cannot ask production to fail for you. Intercept the request instead:</p><pre class="code">await page.route('**/api/orders', route =&gt;
  route.fulfill({ status: 500, json: { error: 'Payment service down' } }));</pre><p>Now the error state is one line away. You can also delay a response, return an empty list, or abort the request to act out a lost connection.</p><p>A mocked test proves the front end handles that response. It does <b>not</b> prove the server really sends it. Keep a few tests on the real system, and use contracts for the gap between them.</p>`,
  tip: "Register the route before the action that triggers the request. A route added too late catches nothing.",
  mistake: "Mocking everything. The suite stays green while the real API has changed underneath it.",
  example: "Mocking a 500 showed that NimbusCart cleared the cart before it knew the payment had worked.",
  activity: { type: "codelab", instructions: "Write a test for a failed payment.", task: "Intercept **/api/orders with a 500, go to /checkout, click Place order, and assert that an alert says the payment did not go through.", starterCode: "test('payment failure is explained', async ({ page }) => {\n\n});\n", requiredPatterns: [
    { label: "The orders request is intercepted", regex: /page\.route\(\s*['"`][^'"`]*orders/ }, { label: "It answers with status 500", regex: /fulfill\(\s*\{[\s\S]*status\s*:\s*500/ }, { label: "The route is registered before the click", regex: /page\.route[\s\S]*\.click\(\)/ }, { label: "An awaited assertion on the alert", regex: /await\s+expect\(\s*page\.getByRole\(\s*['"]alert['"]/ }], forbiddenPatterns: [{ label: "No fixed waits", regex: /waitForTimeout/ }],
    hint: "test('payment failure is explained', async ({ page }) => {\n  await page.route('**/api/orders', route =>\n    route.fulfill({ status: 500, json: { error: 'down' } }));\n  await page.goto('/checkout');\n  await page.getByRole('button', { name: 'Place order' }).click();\n  await expect(page.getByRole('alert')).toContainText('payment did not go through');\n});" },
  quiz: [q("What does a test with a mocked 500 prove?", ["The server returns 500 correctly", "Payments are safe", "The page handles a 500 well", "The network is slow"], 2, "The mock replaces the server, so nothing about the server is tested."),
    q("Your route handler never runs. What do you check first?", ["Whether it was registered before the request", "Whether the mocked answer has the same headers as the real one", "The number of workers", "The browser's language"], 0, "Order matters: route first, then act."),
    q("Every front-end test is mocked and green, and production is broken. What was missing?", ["A mock for every error code that the API can return", "A few tests against the real API", "Longer timeouts", "Screenshots"], 1, "Something has to check that the mock still tells the truth.")]
}),
L(9, "Flaky tests: find the cause", {
  objectives: ["Define flaky", "Match a symptom to its cause", "Use retries without hiding problems"],
  explainHTML: `<p>A flaky test passes and fails on the same code. It costs more than its own time: once people press re-run without reading, a real failure gets re-run too.</p><p>Find the cause before you touch the test. The usual ones are a race with the page, shared data, dependence on order, a real clock or time zone, and an unstable third party.</p><p>Retries are for <b>measurement</b>. Playwright labels a test that passed on retry as <i>flaky</i>, not passed. Collect that list and fix it every week.</p>`,
  tip: "Reproduce with npx playwright test cart --repeat-each=30 --workers=4. Thirty runs tell you more than one lucky pass.",
  mistake: "Quarantining a flaky test with no owner and no date. That is deleting it slowly.",
  example: "One NimbusCart test failed only after 22:00 in Nablus. It compared a local date with a UTC date.",
  activity: { type: "matching", instructions: "Match each symptom to its most likely cause.", pairs: [
    { term: "Fails only when the whole suite runs in parallel", def: "Tests share an account or a record" }, { term: "Fails near midnight or on the last day of a month", def: "The test uses the real clock" }, { term: "Passes with --debug, fails at full speed", def: "An assertion reads the page before it updates" }, { term: "Fails only after another particular test", def: "State left behind, order matters" }, { term: "Fails when a payment sandbox is slow", def: "A third party is inside the test" }] },
  quiz: [q("What is a flaky test?", ["One that is slow", "One that gives different results on the same code", "One that fails after a bug is added", "One without a page object"], 1, "Same code, different answer."),
    q("A test failed, then passed on retry. How should the team read that?", ["As a pass", "As proof the product is broken", "As noise to ignore", "As flaky: visible, recorded, and due a fix"], 3, "Hiding it lets the pile grow until nobody trusts red."),
    q("What does --repeat-each=30 help you do?", ["Reproduce a rare failure before and after your fix", "Skip slow tests", "Upload results", "Run thirty browsers for coverage"], 0, "You need evidence that the fix changed the failure rate.")]
}),
L(10, "Playwright in CI", {
  objectives: ["Run a suite on every pull request", "Split it across machines", "Give people evidence when it fails"],
  explainHTML: `<p>A suite that runs on one laptop protects one person. In CI it protects the main branch.</p><ul><li><b>Smoke on every pull request</b>, a few minutes, required to merge.</li><li><b>The full suite</b> on main or nightly, split with <code>--shard=1/4</code>.</li><li><b>trace: 'on-first-retry'</b>, so passing runs stay fast and a failure comes with a recording.</li><li><b>Upload the report</b> even when the job fails: <code>if: always()</code>.</li></ul>`,
  tip: "Pin the browser version by pinning the Playwright version. CI and your laptop then test the same thing.",
  mistake: "A forty-minute suite on every push. People learn to merge without waiting for it.",
  example: "This course runs its own Playwright kit in GitHub Actions with smoke, four shards and a merged report. The file is .github/workflows/kits.yml.",
  activity: { type: "diagram", instructions: "Open each stage of the pull request pipeline.", nodes: [
    { label: "Install", detail: "npm ci uses the lock file, so CI gets exactly the versions you tested with. The browsers come from the same Playwright version." }, { label: "Lint and types", detail: "tsc --noEmit fails in seconds. There is no reason to open a browser if the tests do not compile." }, { label: "Smoke", detail: "Tests tagged @smoke cover sign-in, search and checkout. Required before merge." }, { label: "Shards", detail: "After merge, four machines each run a quarter of the full suite at the same time." }, { label: "Report", detail: "The partial reports are merged into one, with traces attached to every retried test." }] },
  quiz: [q("Why use trace: 'on-first-retry'?", ["The first attempt of a test is skipped to save time", "A recording exists when a test fails", "It is required for sharding", "It records video of every test"], 1, "Tracing everything costs time. Tracing the retry costs almost nothing."),
    q("What does --shard=2/4 do?", ["Runs the suite twice on four different machines", "Retries four times", "Runs the second quarter of the suite", "Uses four browsers"], 2, "Each machine takes one slice."),
    q("The report is missing exactly when the job fails. What is the fix?", ["Upload it with if: always()", "Increase the timeout", "Print the report to the log", "Run fewer tests"], 0, "By default later steps are skipped after a failure.")]
})];
return {
  lead: "Write Playwright tests that run in this page, against a live shop and a sabotaged copy of it.",
  outcomes: ["Write tests with stable locators and assertions that wait", "Reach a starting state through the API and fake a failing service", "Diagnose flaky tests and run a suite in CI"],
  chapters,
  final: { title: "Own the smoke suite", debrief: "You chose what belongs in a smoke suite, wrote a search test that catches a broken build, handled a failing service and explained a flaky test with evidence. Next step: open the Playwright starter kit and run it on your own machine.", stages: [
    { key: "decision", label: "Choose the scope", intro: "NimbusCart wants a smoke suite that must pass before every merge.", cfg: { scenario: "You have a five-minute budget per pull request. Which plan do you propose?", options: [
      opt("All 340 end-to-end tests, on three browsers, every time", false, "That is about forty minutes. People will merge without waiting."), opt("Sign-in, search, add to cart and checkout on one browser, with the full suite after merge", true, "The paths that lose money when they break, inside the budget, with wider coverage right after."), opt("Only the tests that have never failed", false, "Tests that never fail are not chosen by risk. They may not be checking anything.")] } },
    { key: "playlab", label: "Write the search test", intro: "Search results must match what the shopper typed.", cfg: { starter: `test('search narrows the list', async ({ page }) => {
  await page.goto('/products');
  // Search for "lamp" in the field labelled "Search products".
  // Assert that exactly one article is left, and that it is the Desk lamp.
});`, solution: `test('search narrows the list', async ({ page }) => {
  await page.goto('/products');
  await page.getByLabel('Search products').fill('lamp');
  await expect(page.getByRole('article')).toHaveCount(1);
  await expect(page.getByRole('article')).toContainText('Desk lamp');
});`, alsoPass: [["next", "Next release: classes and ids renamed"]], broken: [["search", "Search shows everything"]] } },
    { key: "matching", label: "Fake the failures", intro: "Each risk needs one network trick.", cfg: { pairs: [{ term: "The payment service is down", def: "route.fulfill with status 500" }, { term: "The shopper loses connection", def: "route.abort()" }, { term: "The catalogue is empty", def: "route.fulfill with an empty list" }, { term: "The API is slow", def: "Wait inside the handler, then route.continue()" }] } },
    { key: "reportbuilder", label: "Report the flaky test", intro: "The cart test failed 4 times in 50 runs.", cfg: { scenario: "You repeated the test 50 times. It failed 4 times, only with 4 workers. Traces show another test emptying the same account's cart.", fields: [
      tier("Title", ["Cart test is flaky", "True, and it tells nobody what to do."], ["Cart test fails sometimes in CI", "Better. How often, and under what condition?"], ["Cart test fails 4 of 50 runs with parallel workers: shared account", "Rate, condition and cause in one line."]),
      tier("Evidence", ["I saw it fail", "Nobody can check that."], ["A link to one failed run", "One run shows it happened, not why."], ["Traces from the 4 failures, each showing the cart emptied by another test", "Anyone can open a trace and see the cause."]),
      tier("Fix", ["Add retries: 3", "This hides the problem and slows the suite."], ["Run the suite with one worker", "It works, and makes everything four times slower."], ["Create a unique user per test through the API", "Removes the shared state, keeps the speed."])] } }] }
};
});
