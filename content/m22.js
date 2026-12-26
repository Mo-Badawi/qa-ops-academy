/* Contracts, events and observability. Content only. */
QA.module("m22", function () {
const { lessonOf: L, q, opt, tier } = QA;
const chapters = [
L(1, "Contract tests", {
  objectives: ["Explain what breaks between two services", "Describe a consumer-driven contract", "Place contracts next to end-to-end tests"],
  explainHTML: `<p>The orders team renames <code>total</code> to <code>amount</code>. Their tests pass. The checkout team's tests use a mock that still says <code>total</code>, so theirs pass too. Production breaks.</p><p>A <b>contract test</b> closes that gap. The consumer writes down exactly what it uses. The provider replays that file against its real code, in its own pipeline, and fails before the rename is merged.</p><p>It is much cheaper than running both services together, and it names the exact field that broke.</p>`,
  tip: "A contract should contain only what the consumer really uses. Extra fields turn harmless changes into failures.",
  mistake: "Treating a contract as a full functional test. It checks shape and meaning at the boundary, not every business rule.",
  example: "Checkout uses three fields of an order. The contract lists three, although the API returns nineteen.",
  activity: { type: "order", instructions: "Put a consumer-driven contract workflow in order.", items: ["The consumer writes a test describing the response it needs", "Running that test produces a contract file", "The contract is published where the provider can read it", "The provider's pipeline replays it against the real service", "The result is recorded for both versions", "Each side checks compatibility before it deploys"] },
  quiz: [q("Both teams' tests are green and production broke on a renamed field. Why?", ["Their mocks no longer matched the real service", "The tests ran too fast", "There were too many tests", "The network was down"], 0, "Each side tested its own belief about the other."),
    q("Who decides what goes in a consumer-driven contract?", ["The provider", "The operations team", "The consumer, from what it uses", "The browser"], 2, "That is what consumer-driven means."),
    q("What does a contract test not cover?", ["Field names", "Whether the whole purchase works for a customer", "Status codes", "Data types"], 1, "You still need a few end-to-end tests for the journey.")]
}),
L(2, "Changes that break people", {
  objectives: ["Tell breaking changes from safe ones", "Plan a change in two steps", "Know when to version"],
  explainHTML: `<p>You cannot update every consumer at the same second. Old mobile apps live for years. So the question for each API change is: what happens to someone who has not updated?</p><p>Adding an optional field is usually safe. Removing, renaming, changing a type, or making an optional field required is not. A new value in an enum looks harmless and crashes clients that switch on the old values.</p><p>The safe path is <b>expand, then contract</b>: add the new field, move consumers over, check that nobody uses the old one, then remove it.</p>`,
  tip: "Before removal, look at real traffic. 'Nobody uses it' should be a query result, not an opinion.",
  mistake: "Calling a change internal. If another team's code reads it, it is public.",
  example: "NimbusCart kept total and amount side by side for six weeks, until the last app version using total was gone.",
  activity: { type: "sorting", instructions: "Decide whether each change breaks a consumer that has not updated.", buckets: ["Safe", "Breaking"], items: [
    { label: "Add an optional giftNote to the response", bucket: 0 }, { label: "Add a new endpoint", bucket: 0 }, { label: "Accept a longer product name", bucket: 0 }, { label: "Change price from a number to a string", bucket: 1 }, { label: "Make phone required in the request", bucket: 1 }, { label: "Return 404 where it used to return an empty list", bucket: 1 }, { label: "Add 'refund_pending' to the status values", bucket: 1 }] },
  quiz: [q("Why can a new enum value break a client?", ["Enums are slow", "The client may have no branch for it", "JSON cannot hold it", "It changes the URL"], 1, "Code that lists every known value meets one it does not know."),
    q("What comes first in expand and contract?", ["Remove the old field", "Announce the end date", "Delete old clients", "Add the new field next to the old one"], 3, "Both exist while consumers move."),
    q("What is good evidence that a field is safe to remove?", ["Usage data showing no reads for weeks", "A developer says so", "The field name is old", "Tests are green"], 0, "Measure real use.")]
}),
L(3, "GraphQL from a tester's seat", {
  objectives: ["Read a query and its response", "Look for errors in a 200 response", "Test cost and permissions per field"],
  explainHTML: `<p>With GraphQL the client asks for exactly the fields it wants, through one endpoint. That moves the risks.</p><ul><li>A response can be <b>200 with an errors array</b>. Checking only the status code misses every failure.</li><li>Data can be <b>partial</b>: some fields arrive, one is null, and there is an error for it.</li><li>Permission has to hold <b>per field</b>. Asking for <code>user { email }</code> through a review must be checked as well.</li><li>A deeply nested query can be <b>very expensive</b>. There should be a limit.</li></ul>`,
  tip: "Assert on errors first, then on data. A helper that fails when errors is not empty saves a lot of confusion.",
  mistake: "Testing each field through the obvious path only. The same data is reachable by several routes.",
  example: "NimbusCart hid emails on the profile query. product { reviews { author { email } } } still returned them.",
  activity: { type: "decision", instructions: "Choose the strongest check.", scenario: "A query for an order returns status 200, data.order.total is 48, data.order.customer is null, and errors contains 'customer service unavailable'. What should the automated check do?", options: [
    opt("Pass: the status is 200 and the total is right", false, "The response itself says part of it failed."), opt("Fail on any null value", false, "Some nulls are legitimate. The errors array is the reliable signal."), opt("Fail because errors is not empty, and report which path failed", true, "GraphQL reports failures in the body. The path tells you which service to look at.")] },
  quiz: [q("Where does GraphQL usually report a failed field?", ["In the HTTP status", "In an errors array in the body", "In a cookie", "It does not"], 1, "The status is often 200 either way."),
    q("Why test the same field through different paths?", ["To slow the server", "To test the browser", "Permission checks may exist on one path only", "GraphQL requires it"], 2, "A graph has many routes to the same data."),
    q("What protects a server from a query nested 40 levels deep?", ["A depth or cost limit", "A bigger button", "A longer timeout", "HTTPS"], 0, "Limits reject it before the work starts.")]
}),
L(4, "Queues and events", {
  objectives: ["Explain at-least-once delivery", "Test for duplicates and wrong order", "Assert on something that happens later"],
  explainHTML: `<p>When an order is placed, the orders service publishes an event. Email, stock and invoicing each react in their own time. Nobody waits, and your test cannot simply check the response.</p><p>Most queues promise <b>at least once</b>. So the same message can arrive twice, and consumers must be <b>idempotent</b>: handling it twice has the same effect as once.</p><p>Test four things: the message arrives, arrives twice, arrives late or out of order, and can never be processed. The last kind should land in a dead-letter queue that somebody watches.</p>`,
  tip: "Poll for the result with a deadline. Never sleep for a fixed time and hope.",
  mistake: "Testing only one message at a time. The interesting bugs need two.",
  example: "A retry sent OrderPaid twice. The customer paid once and received two parcels.",
  activity: { type: "actionlog", instructions: "This is the log for one order of one lamp. Tap each line that shows a defect.", actions: [
    { text: "10:00:01 OrderPaid id=881 published", isDefect: false }, { text: "10:00:02 stock: received 881, reserved 1 lamp", isDefect: false }, { text: "10:00:02 email: timeout, will retry", isDefect: false }, { text: "10:00:32 stock: received 881 again, reserved 1 more lamp", isDefect: true }, { text: "10:00:33 email: received 881, sent confirmation", isDefect: false }, { text: "10:00:40 invoice: cannot parse 881, message dropped", isDefect: true }, { text: "10:00:41 email: received 881 again, already sent, skipped", isDefect: false }] },
  quiz: [q("What does at-least-once delivery mean for a consumer?", ["It never misses and never repeats", "It may see the same message twice", "It sees messages in order", "It must answer in one second"], 1, "Duplicates are normal, so handling them is required."),
    q("What is an idempotent handler?", ["One that runs once a day", "One without errors", "One that is encrypted", "One where a repeat has no extra effect"], 3, "Usually it remembers the message id."),
    q("How do you test a result that appears a few seconds later?", ["Poll until it appears or a deadline passes", "Sleep for ten seconds", "Skip it", "Ask a developer"], 0, "Fast when it is fast, and it fails clearly when it never comes.")]
}),
L(5, "Webhooks", {
  objectives: ["List what can go wrong with a callback", "Verify a signature", "Write a safe receiver"],
  explainHTML: `<p>A webhook is another company calling your API: "payment 552 succeeded". Your endpoint is public, so anyone can send that message.</p><ul><li><b>Forged</b>: check the signature, computed from the raw body and a shared secret.</li><li><b>Replayed</b>: check the timestamp and remember the event id.</li><li><b>Repeated</b>: providers retry until you answer 2xx. Process each id once.</li><li><b>Slow</b>: answer quickly, do the work afterwards, or the provider retries on top of you.</li></ul>`,
  tip: "Test with a wrong signature, a missing signature, an old timestamp and the same valid event twice. Four requests cover most of the risk.",
  mistake: "Parsing the JSON and signing the re-written text. One changed space and every valid signature fails.",
  example: "The first NimbusCart receiver accepted any POST. A tester marked their own order as paid with curl.",
  activity: { type: "codelab", instructions: "Write the order of checks in a webhook receiver.", task: "Write a function handleWebhook(req). Return 401 if verifySignature(req.rawBody, req.headers) is false. Return 200 without work if seen(event.id). Otherwise remember the id, enqueue the event, and return 200.", starterCode: "async function handleWebhook(req) {\n\n}\n", requiredPatterns: [
    { label: "The signature is checked on the raw body", regex: /verifySignature\(\s*req\.rawBody/ }, { label: "A bad signature returns 401", regex: /401/ }, { label: "The signature is checked before the body is parsed", regex: /verifySignature[\s\S]*JSON\.parse/ }, { label: "Repeated ids are skipped", regex: /seen\(\s*event\.id\s*\)/ }, { label: "The work is queued", regex: /enqueue\(\s*event\s*\)/ }], forbiddenPatterns: [],
    hint: "async function handleWebhook(req) {\n  if (!verifySignature(req.rawBody, req.headers)) return { status: 401 };\n  const event = JSON.parse(req.rawBody);\n  if (await seen(event.id)) return { status: 200 };\n  await remember(event.id);\n  await enqueue(event);\n  return { status: 200 };\n}" },
  quiz: [q("Why must the signature use the raw body?", ["It is shorter", "Rewriting the JSON can change the bytes", "JSON is not secure", "To save memory"], 1, "The provider signed exact bytes."),
    q("The same valid event arrives twice. What should the receiver return the second time?", ["500", "401", "200, without doing the work again", "Nothing"], 2, "An error would only cause more retries."),
    q("Which request proves the endpoint checks signatures?", ["A realistic event with a wrong signature, answered 401", "A valid event answered 200", "An empty GET", "A request over HTTPS"], 0, "Only a rejected forgery proves the check exists.")]
}),
L(6, "Flags and canaries", {
  objectives: ["Test both sides of a feature flag", "Read a canary", "Plan the way back"],
  explainHTML: `<p>A <b>feature flag</b> ships code switched off. A <b>canary</b> sends a small share of traffic to the new version and compares it with the old one. Both separate deploying from releasing.</p><p>For a tester, a flag is an input. Test it on, test it off, and test switching it while someone is halfway through checkout. With ten flags you cannot test 1,024 combinations, so test each alone plus the pairs that touch the same screen.</p><p>Decide the canary's stop rule <b>before</b> it starts. Otherwise people negotiate with the graph.</p>`,
  tip: "Every flag needs an owner and a removal date. Old flags are untested branches in production.",
  mistake: "Comparing 5% on the new version with yesterday's numbers. Compare the two groups at the same moment.",
  example: "Stop rule for the new checkout: errors more than 0.5 points above the old version for 5 minutes, turn it off.",
  activity: { type: "decision", instructions: "Read the canary.", scenario: "The new checkout has had 5% of traffic for 30 minutes. Errors: old 0.4%, new 0.5%, with 2,000 requests on the new one. Median time is the same. The slowest 5% take 1.2 s on the old and 4.8 s on the new. The agreed limit is 2 s. What do you do?", options: [
    opt("Go to 100%: the error rate is practically the same", false, "The errors are fine. The slow end broke the limit you agreed."), opt("Stop the rollout and find out who the slow 5% are", true, "The rule was set in advance and it was crossed. The median hides exactly this."), opt("Leave it at 5% over the weekend to collect data", false, "One in twenty of those shoppers waits almost five seconds, and you already have the answer.")] },
  quiz: [q("What should be agreed before a canary starts?", ["The colour of the graph", "Who gets the credit", "The rule for stopping it", "The next feature"], 2, "Decide while nobody is under pressure."),
    q("Which flag test is most often forgotten?", ["Switching it while a user is mid-flow", "Flag on", "Flag off", "The flag's name"], 0, "Half-old, half-new state is where it hurts."),
    q("Why can the median look fine while users suffer?", ["It counts errors twice", "It says nothing about the slowest requests", "It is always wrong", "It only counts weekends"], 1, "Look at the 95th or 99th percentile too.")]
}),
L(7, "Logs, metrics, traces and budgets", {
  objectives: ["Choose the right signal for a question", "Follow one request across services", "Calculate an error budget"],
  explainHTML: `<p><b>Metrics</b> tell you something is wrong. <b>Traces</b> tell you where. <b>Logs</b> tell you why.</p><p>A trace follows one request through every service with a shared id. Put that id in a bug report and the developer lands on the exact moment.</p><p>A <b>service level objective</b> is the reliability you aim for. 99.9% of requests over 30 days sounds strict. For 1,000,000 requests it allows 1,000 failures. That allowance is the <b>error budget</b>. If a release burns 700 in a day, you slow down. If the budget is nearly untouched, you can take more risk.</p>`,
  tip: "Test observability as a feature. Cause a failure on staging and check that the alert fires and the log explains it.",
  mistake: "Logging the whole request to be safe. Now the logs contain passwords and card numbers.",
  example: "A NimbusCart report with a trace id was fixed in 20 minutes. The one before it, without an id, took two days.",
  activity: { type: "diagram", instructions: "Follow one slow checkout, traced as 7f3a, through the system.", nodes: [
    { label: "Alert", detail: "Metric: the 95th percentile of checkout time went from 0.8 s to 5.1 s at 14:05." }, { label: "Trace 7f3a", detail: "The request took 5.2 s. The gateway used 0.1 s, orders 0.2 s, and stock 4.8 s." }, { label: "Span: stock", detail: "Inside stock, one database query ran 40 times, once for each line in the cart." }, { label: "Log line", detail: "14:05 stock v2.8.0 deployed. The bulk query was replaced with a loop." }, { label: "Your report", detail: "Checkout is slow for large carts since stock 2.8.0. Trace 7f3a, 40 queries per request, expected 1." }] },
  quiz: [q("An objective of 99.9% on 500,000 requests allows how many failures?", ["50", "500", "5,000", "0"], 1, "0.1% of 500,000 is 500."),
    q("Which signal shows where a request spent its time?", ["A metric", "A screenshot", "A log level", "A trace"], 3, "A trace breaks one request into timed parts."),
    q("What belongs in a bug report about a failed API call?", ["The trace or request id", "The whole server log", "Your password", "Only 'it is slow'"], 0, "It takes the reader to the exact request.")]
}),
L(8, "When a dependency fails", {
  objectives: ["Name the main resilience patterns", "Design a safe failure experiment", "Spot a retry storm"],
  explainHTML: `<p>Every service you call will be down one day. The question is what your users see.</p><ul><li><b>Timeout</b>: stop waiting.</li><li><b>Retry with growing delays</b>: for brief errors, and only when a repeat is safe.</li><li><b>Circuit breaker</b>: after many failures stop calling for a while, so the other side can recover.</li><li><b>Fallback</b>: show something useful, such as a cached price or a plain message.</li></ul><p>A chaos experiment tests these on purpose. Start on staging, state what you expect, limit who is affected, and know how to stop.</p>`,
  tip: "Three services that each retry three times can turn one request into 27. Retry in one layer.",
  mistake: "Retrying a payment without an idempotency key. The timeout may have happened after the charge.",
  example: "Recommendations went down and took the product page with it. The page now hides that box after 300 ms.",
  activity: { type: "matching", instructions: "Match each situation to the pattern that helps.", pairs: [
    { term: "A partner API hangs and all your threads wait for it", def: "Timeout" }, { term: "One request in a hundred fails for a moment", def: "Retry with growing delays" }, { term: "A service is down and every call makes it worse", def: "Circuit breaker" }, { term: "Recommendations are missing but the page can live without them", def: "Fallback" }, { term: "A payment request may have been sent twice", def: "Idempotency key" }] },
  quiz: [q("Why add growing delays between retries?", ["To give the other side room to recover", "To make logs longer", "To avoid timeouts entirely", "It is a legal rule"], 0, "Immediate retries from everyone at once keep it down."),
    q("What does an open circuit breaker do?", ["Restarts the server", "Sends twice as many calls", "Fails fast without calling the broken service", "Deletes the queue"], 2, "It protects both sides for a while."),
    q("What makes a failure experiment responsible?", ["Surprising the team", "A hypothesis, a small scope and a way to stop", "Starting in production", "Doing it at night"], 1, "It is an experiment, not an outage.")]
})];
return {
  lead: "Test systems made of many services: contracts, queues, flags, canaries, traces and planned failure.",
  outcomes: ["Catch a breaking API change before it is merged", "Test duplicate, late and forged messages", "Use traces and error budgets in a release decision"],
  chapters,
  final: { title: "Friday release, five services", debrief: "You judged API changes by who they break, found the duplicate in an event log, stopped a rollout on a rule agreed in advance, and wrote a report with a trace id. That is release engineering, not just testing.", stages: [
    { key: "sorting", label: "Review the API changes", intro: "Six changes are in the release. Which ones break a consumer that has not updated?", cfg: { buckets: ["Safe to ship", "Needs a two-step change"], items: [{ label: "New optional field estimatedDelivery", bucket: 0 }, { label: "New endpoint /orders/export", bucket: 0 }, { label: "A new index on the orders table", bucket: 0 }, { label: "Rename total to amount", bucket: 1 }, { label: "customerId changes from number to string", bucket: 1 }, { label: "The coupon field becomes required", bucket: 1 }] } },
    { key: "actionlog", label: "Read the staging log", intro: "Tap the lines that show a defect.", cfg: { actions: [{ text: "webhook: signature valid, event 91 queued, 200", isDefect: false }, { text: "webhook: signature missing, event 92 queued, 200", isDefect: true }, { text: "webhook: event 91 seen before, skipped, 200", isDefect: false }, { text: "payment: timeout, retried without an idempotency key", isDefect: true }, { text: "recommendations: timeout after 300 ms, box hidden", isDefect: false }, { text: "orders: request body logged, card=4111…", isDefect: true }] } },
    { key: "decision", label: "Watch the canary", intro: "The fixes are in. 10% of traffic is on the new version.", cfg: { scenario: "The monthly objective is 99.9% on 2,000,000 requests. 1,700 failures are already used. In 20 minutes the canary added 90, against 8 on the old version with the same traffic. What do you do?", options: [opt("Continue: 90 failures is less than the 300 left", false, "At that rate the rest of the budget is gone in about an hour, at 10% of traffic."), opt("Roll back now and investigate from the traces", true, "The new version fails about eleven times as often and the budget is nearly spent."), opt("Raise the objective to 99.5% so there is more room", false, "Moving the goal does not help the customers who hit the errors.")] } },
    { key: "reportbuilder", label: "Report the rollback", intro: "Write it for the team that has to fix it.", cfg: { scenario: "The canary rolled back at 16:20. Trace c41e shows orders calling stock 40 times per request since 2.8.1.", fields: [
      tier("Title", ["Release failed", "Which one, and how?"], ["Orders is slow and failing", "Since when, and for whom?"], ["Orders 2.8.1: 11 times more failures on large carts, rolled back at 16:20", "Version, size, condition and current state."]),
      tier("Evidence", ["See the dashboard", "The dashboard will have changed by tomorrow."], ["Screenshots of the error graph", "Shows that it happened, not where."], ["Trace c41e: 40 stock calls per request, 1 expected; canary against old, same 20 minutes", "One id, one number, one fair comparison."]),
      tier("Next step", ["Fix it", "Fix what?"], ["Developers should look at the stock calls", "Closer. How will you know it is fixed?"], ["Restore the bulk call, add a test with a 40-line cart, repeat the canary with the same stop rule", "A fix, a test that would have caught it, and a way to verify."])] } }] }
};
});
