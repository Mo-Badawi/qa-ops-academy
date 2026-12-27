/* m02. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m02", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Manual Testing", eyebrow:"Sector: Manual Method",
    badge:"Manual Method Recruit",
    story:"The Handler drops a new folder — thicker than last time. <b>\u201cThe manual testing module, recruit. Automation gets the headlines, but manual testing is still how most bugs get found first. Let's start there.\u201d</b>",
    objectives:["Define manual testing in plain language","Explain when manual testing beats automation","Understand that manual testing isn't obsolete"],
    explainHTML:`
      <p><strong>Manual testing</strong> means a human executes test cases — clicking, typing, observing — without automation tools doing the work. It relies on judgment, intuition, and structured exploration.</p>
      <p>Even in companies with heavy automation, manual testing stays essential for: exploratory testing of new features, judging usability and tone, one-off validations, and testing UI/UX details a script can't judge.</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">Best for Manual</div><div class="v">New/changing features, usability judgment, exploratory bug hunting</div></div>
        <div class="callout"><div class="k">Best for Automated</div><div class="v">Repetitive regression checks, large data-combination sweeps</div></div>
      </div>`,
    tip:"Automation checks what you already know to check. Manual testing finds what you didn't know to look for.",
    mistake:"Thinking manual testing means \u201cjust clicking around randomly.\u201d It's structured investigation, not improvisation without a plan.",
    example:"Before automating regression checks for a new checkout flow, a QA engineer first tests it manually for a week to uncover the unexpected issues automation scripts wouldn't have thought to check.",
    activity:{ type:"sorting",
      instructions:"Put each task into the bucket where it fits best: <b>Best Done Manually</b> or <b>Best Automated</b>.",
      buckets:["Best Done Manually","Best Automated"],
      items:[
        {label:"Judging if an error message sounds friendly", bucket:0},
        {label:"Running the same 500 login checks every night", bucket:1},
        {label:"Exploring a brand-new screen for confusing flows", bucket:0},
        {label:"Re-verifying 200 previously-passing test cases after a release", bucket:1},
        {label:"Deciding if a new layout 'feels' cluttered", bucket:0},
        {label:"Checking the same calculation across 1,000 input combinations", bucket:1}
      ]},
    quiz:[
      {q:"What best defines manual testing?", opts:["Testing done without any human involvement","A human executing tests using judgment, without automation tools","Testing only done on paper","Automatically generated test scripts"], correct:1, exp:"Manual testing is human-executed, relying on judgment and exploration."},
      {q:"Why is manual testing still essential even at automation-heavy companies?", opts:["It's cheaper than automation in every case","People notice problems a script was never told to check","Automation cannot run on weekends","Manual runs are more repeatable than automated runs across many builds"], correct:1, exp:"Judgment-based and exploratory work is something automation scripts can't replace."},
      {q:"Which task is the best candidate for automation, not manual testing?", opts:["Judging if a new screen feels confusing","Running the same 500 regression checks nightly","Deciding if a layout feels cluttered","Exploring a brand-new feature for the first time"], correct:1, exp:"Repetitive, well-defined checks run over and over are ideal for automation."}
    ]
  },
  {
    id:"c2", num:2, title:"Verification vs Validation", eyebrow:"Sector: Core Concepts",
    badge:"Verifier",
    story:"The Handler taps two folders side by side. <b>\u201cTwo words agents mix up constantly, and mixing them up in a meeting will out you as a rookie fast.\u201d</b>",
    objectives:["Define verification","Define validation","Give real examples of each"],
    explainHTML:`
      <p><strong>Verification</strong> is a static review process: checking a work product against its specification. It asks: <em>\u201cDid we build it according to the design/spec?\u201d</em> — done through reviews, walkthroughs, and inspections, without running the software.</p>
      <p><strong>Validation</strong> is a dynamic process: executing the software to confirm it satisfies the user's actual needs. It asks: <em>\u201cDid we build the right thing for the user?\u201d</em></p>`,
    tip:"Quick mnemonic — Verification = spec-check. Validation = user-check.",
    mistake:"Assuming verification means \u201crunning tests.\u201d It's actually review work — comparing documents/designs, no execution involved.",
    example:"A design review confirming a login screen matches the approved mockup is verification. Later, watching real users successfully log in with that screen is validation.",
    activity:{ type:"matching", instructions:"Click a statement on the left, then click whether it's Verification or Validation on the right.",
      pairs:[
        {term:"Reviewing a requirements doc for completeness", def:"Verification"},
        {term:"Running the app to confirm users can complete checkout", def:"Validation"},
        {term:"Comparing code to the design specification", def:"Verification"},
        {term:"Watching real users test a new feature", def:"Validation"},
        {term:"A peer inspecting a test plan document", def:"Verification"}
      ]},
    quiz:[
      {q:"Verification asks...", opts:["Did we build the right product for the user?","Did we build the product right, according to spec?","Is the product profitable?","Is the product popular?"], correct:1, exp:"Verification checks conformance to specification."},
      {q:"Validation is best described as...", opts:["A static document review","Executing the software to confirm it meets real user needs","Only done by developers","Something that happens before requirements exist"], correct:1, exp:"Validation is dynamic — it's about executing the software against real needs."},
      {q:"A design walkthrough comparing a screen to its approved mockup is an example of...", opts:["Validation","Verification","Regression testing","Load testing"], correct:1, exp:"Comparing against a specification/design is verification."}
    ]
  },
  {
    id:"c3", num:3, title:"Static vs Dynamic Testing", eyebrow:"Sector: Core Concepts",
    badge:"Static Analyst",
    story:"The Handler slides over a document with no code in sight. <b>\u201cSome testing never even runs the software. That's not a loophole — it's a whole category.\u201d</b>",
    objectives:["Define static testing","Define dynamic testing","Explain why static testing catches issues earlier and cheaper"],
    explainHTML:`
      <p><strong>Static testing</strong> examines work products — requirements, designs, code — without executing them: code reviews, walkthroughs, requirement inspections.</p>
      <p><strong>Dynamic testing</strong> involves actually running the software and observing its behavior: smoke tests, regression tests, exploratory testing.</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">Static examples</div><div class="v">Code review, requirement walkthrough, design inspection</div></div>
        <div class="callout"><div class="k">Dynamic examples</div><div class="v">Smoke test, regression test, exploratory session</div></div>
      </div>`,
    tip:"A good requirements review (static) can catch a bug before a single line of code is written — the cheapest bug you'll ever fix.",
    mistake:"Assuming \u201ctesting\u201d always means clicking through a running app. Static testing is just as much a form of testing.",
    example:"A code review that catches a logic flaw before merge is static testing. Running the merged code against test cases afterward is dynamic testing.",
    activity:{ type:"memory", instructions:"Flip two cards to match each technique with its category.",
      pairs:[
        {term:"Code Review", def:"Static Testing"},
        {term:"Smoke Test", def:"Dynamic Testing"},
        {term:"Requirement Walkthrough", def:"Static Testing"},
        {term:"Regression Test", def:"Dynamic Testing"}
      ]},
    quiz:[
      {q:"Static testing is done...", opts:["While executing the software","Without executing the software","Only after release","Only by developers"], correct:1, exp:"Static testing reviews artifacts without running them."},
      {q:"Which is a dynamic testing example?", opts:["Requirements walkthrough","Design inspection","Running a smoke test on a build","Code review"], correct:2, exp:"Executing a build to smoke-test it is dynamic testing."},
      {q:"Why is static testing valuable early on?", opts:["It requires a finished, deployed product","It can catch issues before any code is written, when fixes are cheapest","It replaces the need for dynamic testing entirely","It only works for mobile apps"], correct:1, exp:"Catching issues before code exists is the cheapest possible fix."}
    ]
  },
  {
    id:"c4", num:4, title:"SDLC vs STLC", eyebrow:"Sector: The Big Picture",
    badge:"Lifecycle Cartographer",
    story:"The Handler unrolls the same timeline from the introduction module — this time with a second line drawn underneath it. <b>\u201cLet's connect the two maps you already know.\u201d</b>",
    objectives:["Recall the SDLC and STLC phases","Map each STLC phase onto its parallel SDLC phase","Explain why test planning starts early, not after coding finishes"],
    explainHTML:`
      <p>The SDLC and STLC run in parallel, not one after the other. Good testers start STLC activities — like requirement analysis and test planning — as soon as SDLC requirements are being written, not after development \u201cfinishes.\u201d</p>
      <p>Click through the diagram to see which STLC activity lines up with each SDLC phase.</p>`,
    tip:"STLC test planning should start during SDLC requirements — waiting until \u201cthe testing phase\u201d wastes the cheapest, earliest bug-catching window.",
    mistake:"Believing testers have nothing to do until developers finish coding. Requirement analysis and test planning can and should start immediately.",
    example:"While developers are still in the Design phase, a tester can already be writing draft test scenarios based on the approved requirements.",
    activity:{ type:"diagram", instructions:"Click each SDLC phase to reveal the parallel STLC activity happening alongside it.",
      nodes:[
        {label:"Requirements", detail:"STLC parallel: Requirement Analysis — testers study what's testable and flag gaps."},
        {label:"Design", detail:"STLC parallel: Test Planning — define scope, approach, and resources."},
        {label:"Development", detail:"STLC parallel: Test Case Design — write test cases and identify test data."},
        {label:"Testing", detail:"STLC parallel: Environment Setup + Test Execution — prepare the environment and run tests."},
        {label:"Deployment", detail:"STLC parallel: Test Closure — summarize results and evaluate coverage."},
        {label:"Maintenance", detail:"STLC parallel: Regression cycles restart as fixes and new features roll out."}
      ]},
    quiz:[
      {q:"When should test planning ideally begin?", opts:["After deployment","During SDLC requirements/design, in parallel","Only after all code is written","It never needs planning"], correct:1, exp:"Early, parallel test planning catches issues while they're cheap to fix."},
      {q:"STLC's Test Case Design phase lines up most closely with which SDLC phase?", opts:["Requirements","Development","Maintenance","Deployment"], correct:1, exp:"Test cases are typically drafted while development is underway, based on finalized requirements."},
      {q:"Why run SDLC and STLC in parallel instead of sequentially?", opts:["Developers can then skip unit tests, because testers cover the same ground","Problems surface while they are still cheap to fix","It has no real benefit","It only works for mobile apps"], correct:1, exp:"Parallel work lets testing start early, saving cost and time."}
    ]
  },
  {
    id:"c5", num:5, title:"Software Testing Principles", eyebrow:"Sector: Core Concepts",
    badge:"Principle Keeper",
    story:"The Handler recites from memory. <b>\u201cSeven laws. Every certified tester in the world knows these. You will too, by the end of this file.\u201d</b>",
    objectives:["List the 7 core testing principles","Explain each principle in plain language","Apply each principle to a realistic scenario"],
    explainHTML:`<p>Flip each card below to learn one of the seven foundational testing principles, with a real scenario attached.</p>`,
    tip:"The \u201cpesticide paradox\u201d is why you must keep updating and varying your test cases — insects (bugs) build resistance to the same old spray (tests).",
    mistake:"Assuming that passing every current test means the software has zero bugs — this is the \u201cabsence-of-errors fallacy.\u201d",
    example:"A team that only ever ran the same regression suite for two years started missing new categories of bugs — a textbook pesticide paradox.",
    activity:{ type:"flashcards", instructions:"Flip each card to reveal the principle's meaning and a real scenario.",
      cards:[
        {front:"1. Testing shows presence of defects", back:"Testing can prove bugs exist, but can never prove a system has zero bugs left."},
        {front:"2. Exhaustive testing is impossible", back:"Testing every possible input/combination isn't feasible except in the simplest cases — so testers prioritize by risk."},
        {front:"3. Early testing", back:"Testing activities should start as early as possible in the SDLC, ideally at the requirements stage."},
        {front:"4. Defect clustering", back:"A small number of modules usually contain most of the defects — the Pareto principle applied to bugs."},
        {front:"5. Pesticide paradox", back:"Running the same tests repeatedly stops finding new bugs — test cases must be reviewed and updated regularly."},
        {front:"6. Testing is context-dependent", back:"How you test a banking app differs from how you test a game — approach must fit the domain."},
        {front:"7. Absence-of-errors fallacy", back:"Finding and fixing bugs doesn't help if the software still fails to meet real user needs."}
      ]},
    quiz:[
      {q:"Which principle explains why re-running identical test cases forever loses effectiveness?", opts:["Early testing","Pesticide paradox","Defect clustering","Exhaustive testing is impossible"], correct:1, exp:"The pesticide paradox: identical repeated tests stop catching new defects."},
      {q:"Defect clustering means...", opts:["Bugs are evenly spread across all modules","A small number of modules usually contain most defects","Bugs cluster only in the UI","Every module has exactly one bug"], correct:1, exp:"Most defects concentrate in a handful of modules — helpful for prioritizing testing effort."},
      {q:"The absence-of-errors fallacy warns that...", opts:["Bug-free software is impossible","Fixing all known bugs doesn't guarantee the software meets real user needs","Errors should never be fixed","Testing is unnecessary once no bugs are found"], correct:1, exp:"A bug-free build can still fail if it doesn't actually serve the user's real needs."}
    ]
  },
  {
    id:"c6", num:6, title:"Requirement Analysis", eyebrow:"Sector: First Assignment",
    badge:"Requirement Detective",
    story:"The Handler slides a raw document across the table. <b>\u201cYour first real assignment, recruit. Before you write a single test, tell me what's wrong with this requirement.\u201d</b>",
    objectives:["Understand what requirement analysis is","Identify ambiguous, incomplete, or untestable requirements","Know when and how to ask clarifying questions"],
    explainHTML:`
      <p><strong>Requirement analysis</strong> is the process of studying a requirement to understand exactly what needs to be built and tested. Good testers read requirements hunting for three warning signs:</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">Ambiguous words</div><div class="v">\u201cfast\u201d, \u201cuser-friendly\u201d, \u201cappropriate\u201d — no measurable meaning</div></div>
        <div class="callout"><div class="k">Missing detail</div><div class="v">What happens on failure? On empty input?</div></div>
        <div class="callout"><div class="k">Untestable claims</div><div class="v">No way to write a clear pass/fail check</div></div>
      </div>`,
    tip:"If you can't write a pass/fail test case for a line in the requirement, it's not testable yet — flag it before you start writing tests.",
    mistake:"Silently guessing what an ambiguous requirement means instead of raising a clarifying question with the team.",
    example:"\u201cThe page should load quickly\u201d is untestable as written. \u201cThe page should load in under 2 seconds on a standard connection\u201d is testable.",
    activity:{ type:"reqreview", instructions:"Click the phrases in the requirement below that are ambiguous or untestable as written.",
      segments:[
        {text:"The system must allow users to reset their password ", flag:false},
        {text:"in a reasonable amount of time", flag:true},
        {text:". The new password screen should be ", flag:false},
        {text:"user-friendly", flag:true},
        {text:" and must require the password to be ", flag:false},
        {text:"at least 8 characters, including one number and one symbol", flag:false},
        {text:". If the reset fails, the system should ", flag:false},
        {text:"handle it appropriately", flag:true},
        {text:".", flag:false}
      ]},
    quiz:[
      {q:"Which of these is an ambiguous requirement phrase?", opts:["\u201cPassword must be at least 8 characters\u201d","\u201cThe page should feel appropriately fast\u201d","\u201cReturn HTTP 404 if the resource is missing\u201d","\u201cField is required and cannot be blank\u201d"], correct:1, exp:"\u201cAppropriately fast\u201d has no measurable definition — it's ambiguous."},
      {q:"What should a tester do when they find an untestable requirement?", opts:["Silently assume the most likely meaning","Skip testing that requirement entirely","Raise a clarifying question with the team", "Delete it from the document"], correct:2, exp:"Raising a clarifying question is the correct, professional response."},
      {q:"A requirement is testable when...", opts:["It sounds professional","You can write a clear pass/fail check for it","It's written by a senior engineer","It's shorter than one sentence"], correct:1, exp:"Testability means you can define a clear pass/fail check from it."}
    ]
  },
  {
    id:"c7", num:7, title:"User Stories", eyebrow:"Sector: Agile Artifacts",
    badge:"Story Reader",
    story:"The Handler switches formats. <b>\u201cRequirements aren't always formal documents. In Agile teams, they often look like this.\u201d</b>",
    objectives:["Read the As a / I want / So that format","Identify the persona, action, and value in a user story","Distinguish a well-formed story from a vague one"],
    explainHTML:`
      <p>A <strong>user story</strong> follows the pattern: <em>\u201cAs a [persona], I want [action], so that [value/goal].\u201d</em></p>
      <p>The persona tells you <em>who</em>, the action tells you <em>what</em> they want to do, and the value tells you <em>why</em> it matters — which is often the most important part for a tester, because it reveals what \u201csuccess\u201d actually looks like.</p>`,
    tip:"If the \u201cso that\u201d (the value) is missing, ask why the story matters before you start testing it — you need to know what \u201cdone right\u201d looks like.",
    mistake:"Testing only the literal words of a story while ignoring the underlying user goal it exists to serve.",
    example:"\u201cAs a returning shopper, I want to save items to a wishlist, so that I can buy them later without searching again.\u201d",
    activity:{ type:"fillblank", instructions:"Complete this NimbusCart user story using the word bank.",
      bank:["returning shopper","save items to a wishlist","buy them later without searching again"],
      sentence:["As a","BLANK1",", I want to","BLANK2",", so that I can","BLANK3","."],
      answers:{BLANK1:"returning shopper", BLANK2:"save items to a wishlist", BLANK3:"buy them later without searching again"}},
    quiz:[
      {q:"In a user story, the \u201cso that\u201d clause represents...", opts:["The persona","The technical implementation","The value or goal behind the request","The bug severity"], correct:2, exp:"\u201cSo that\u201d explains why the story matters — the value delivered."},
      {q:"Why is the value/goal important for a tester?", opts:["It isn't important","It reveals what 'success' actually looks like for the feature","It tells you the deadline","It replaces the need for acceptance criteria"], correct:1, exp:"Knowing the goal helps testers judge whether the feature truly succeeds, not just whether it runs."},
      {q:"\u201cAs a user, I want the app to work\u201d is a...", opts:["Well-formed, testable story","Vague story missing a clear action and value","A perfect example to copy","A bug report"], correct:1, exp:"This story has no specific action or value — too vague to test meaningfully."}
    ]
  },
  {
    id:"c8", num:8, title:"Acceptance Criteria", eyebrow:"Sector: Agile Artifacts",
    badge:"Criteria Judge",
    story:"The Handler taps the folder. <b>\u201cBefore you write a single test case, you need to know the finish line. This is it.\u201d</b>",
    objectives:["Define acceptance criteria","Distinguish clear/testable criteria from vague ones","Recognize Given/When/Then style criteria"],
    explainHTML:`
      <p><strong>Acceptance criteria</strong> define the specific conditions a feature must satisfy to be considered \u201cdone.\u201d They're often written in <em>Given/When/Then</em> format: <em>Given</em> a starting context, <em>When</em> an action happens, <em>Then</em> an expected result occurs.</p>`,
    tip:"Acceptance criteria are the direct source for your first test cases — always trace a test case back to a specific criterion.",
    mistake:"Writing test cases before acceptance criteria exist or are clarified — this leads to guessing what \u201ccorrect\u201d even means.",
    example:"\u201cGiven an item is in stock, when a user clicks 'Add to Cart', then the item appears in the cart with the correct price and quantity.\u201d",
    activity:{ type:"decision",
      instructions:"For the feature \u201cAdd to Cart\u201d, pick the best-written acceptance criterion.",
      scenario:"Which of these acceptance criteria is written clearly enough to test directly?",
      options:[
        {label:"The Add to Cart button should work well.", correct:false, feedback:"Too vague — 'work well' isn't testable. No defined trigger or expected result."},
        {label:"Given an in-stock item, when the user clicks Add to Cart, then the item appears in the cart with correct price and quantity.", correct:true, feedback:"Correct — clear context, action, and measurable expected result."},
        {label:"Users should like the shopping cart experience.", correct:false, feedback:"This describes a feeling, not a testable, observable outcome."}
      ]},
    quiz:[
      {q:"Acceptance criteria are best used to...", opts:["Replace the need for requirements entirely","State what must be true for the feature to be done","List the technical steps the developers will follow to build the feature","Only document bugs after release"], correct:1, exp:"Acceptance criteria define done-ness and directly inform test case writing."},
      {q:"The Given/When/Then format represents...", opts:["Severity/Priority/Status","Starting context / action / expected result","Three types of bugs","Three phases of the SDLC"], correct:1, exp:"Given = context, When = action, Then = expected result."},
      {q:"Why write test cases from acceptance criteria rather than guessing?", opts:["It's required by law","It keeps test cases traceable to an agreed definition of 'done'","It makes tests run faster","It removes the need for a test plan"], correct:1, exp:"Traceability to criteria keeps testing objective and aligned with what was actually agreed on."}
    ]
  },
  {
    id:"c9", num:9, title:"Test Scenarios", eyebrow:"Sector: Test Design",
    badge:"Scenario Scout",
    story:"The Handler leans back. <b>\u201cZoom out before you zoom in. Don't write detailed steps yet — first, tell me what needs testing, broadly.\u201d</b>",
    objectives:["Define a test scenario","Write scenarios that trace back to requirements/acceptance criteria","Understand scenario vs test case granularity"],
    explainHTML:`
      <p>A <strong>test scenario</strong> is a high-level statement of <em>what</em> to test — broader and less detailed than a test case, which spells out exact steps.</p>
      <div class="example-box"><span class="tag">Rule of thumb</span>If you can summarize it in one sentence with no numbered steps, it's probably a scenario, not a test case.</div>`,
    tip:"Write your scenarios first, straight from the acceptance criteria — the detailed test cases come after, one scenario can expand into several test cases.",
    mistake:"Confusing a detailed, step-by-step test case with the broad idea being tested (a scenario) — they serve different purposes.",
    example:"Scenario: \u201cVerify a user can successfully add an in-stock item to the cart.\u201d This one scenario might expand into several detailed test cases later.",
    activity:{ type:"cards", instructions:"Tap each statement to tag it as a <b>Test Scenario</b> or a <b>Test Case</b>, then check your work.",
      tags:["Test Scenario","Test Case"],
      items:[
        {label:"Verify checkout works for a logged-in user", answer:"s1"},
        {label:"Step 1: Enter card number 4111111111111111. Step 2: Click Pay. Expected: order confirmation shown", answer:"s2"},
        {label:"Verify password reset works end-to-end", answer:"s1"},
        {label:"Step 1: Click Forgot Password. Step 2: Enter valid email. Expected: reset link email received", answer:"s2"}
      ]},
    quiz:[
      {q:"A test scenario is best described as...", opts:["A detailed numbered list of exact steps","A high-level statement of what to test","A bug report","A type of automation script"], correct:1, exp:"Scenarios are broad — the 'what', not the detailed 'how'."},
      {q:"One test scenario can typically expand into...", opts:["Exactly zero test cases","Exactly one test case only","Several more detailed test cases","A new SDLC phase"], correct:2, exp:"A broad scenario often breaks down into multiple specific test cases."},
      {q:"Which of these is written as a scenario, not a test case?", opts:["Step 1: type 'abc'. Step 2: click submit. Expected: error shown","Verify login fails with an invalid password","Enter 'test@test.com' in the email field","Click the blue Submit button and observe the result"], correct:1, exp:"This is a one-sentence, high-level statement — a scenario, not detailed steps."}
    ]
  },
  {
    id:"c10", num:10, title:"Test Cases", eyebrow:"Sector: Test Design",
    badge:"Case Architect",
    story:"The Handler hands you a blank template. <b>\u201cNow we get precise. This is the document a developer will actually use to understand what you found.\u201d</b>",
    objectives:["Understand the anatomy of a formal test case","Know what each field of a test case should contain","Write expected results that are specific and verifiable"],
    explainHTML:`
      <p>A formal test case typically contains:</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">ID / Title</div><div class="v">A unique, descriptive name</div></div>
        <div class="callout"><div class="k">Preconditions</div><div class="v">What must be true before starting</div></div>
        <div class="callout"><div class="k">Steps</div><div class="v">The exact actions to perform, in order</div></div>
        <div class="callout"><div class="k">Expected Result</div><div class="v">What should happen if it's correct</div></div>
        <div class="callout"><div class="k">Actual Result / Status</div><div class="v">What really happened, and Pass/Fail</div></div>
      </div>`,
    tip:"Expected result should be specific enough that two different testers would independently agree on pass/fail.",
    mistake:"Writing vague expected results like \u201cshould work correctly\u201d — that's not verifiable by anyone else.",
    example:"Precondition: user is on the login page with a valid account. Steps: enter valid email/password, click Login. Expected: user lands on their dashboard within 2 seconds.",
    activity:{ type:"order", instructions:"Put the sections of a formal test case into the correct structural order.",
      items:["Title","Preconditions","Steps","Expected Result","Actual Result / Status"]},
    quiz:[
      {q:"Which comes first in a well-structured test case?", opts:["Expected Result","Preconditions","Actual Result","Status"], correct:1, exp:"Preconditions set the stage before the steps are executed."},
      {q:"A strong expected result should be...", opts:["Vague, so it covers more cases","Specific enough that two testers would agree","Written after the bug is found","Broad enough to stay valid when the design changes"], correct:1, exp:"Verifiability requires specificity — vague results can't be judged consistently."},
      {q:"Preconditions in a test case describe...", opts:["The final pass/fail result","What must already be true before the test starts","The developer who wrote the code","The bug's severity"], correct:1, exp:"Preconditions define the required starting state."}
    ]
  },
  {
    id:"c11", num:11, title:"Test Data", eyebrow:"Sector: Test Design",
    badge:"Data Wrangler",
    story:"The Handler drops a spreadsheet on the table. <b>\u201cEvery test case needs fuel — the right data. Pick badly, and your 'passing' tests mean nothing.\u201d</b>",
    objectives:["Understand what test data is","Identify valid, invalid, and boundary test data","Connect test data to equivalence partitioning and boundary value analysis"],
    explainHTML:`
      <p><strong>Test data</strong> is the actual input values used to execute a test case. Good testers deliberately choose:</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">Valid data</div><div class="v">Expected, in-range input the system should accept</div></div>
        <div class="callout"><div class="k">Invalid data</div><div class="v">Input the system should correctly reject</div></div>
        <div class="callout"><div class="k">Boundary data</div><div class="v">Input right at the edge of an accepted range</div></div>
      </div>`,
    tip:"Always test with at least one valid, one invalid, and one boundary value — never rely on the happy path alone.",
    mistake:"Only testing \u201chappy path\u201d data (expected, valid input) and skipping invalid or boundary cases where real bugs often hide.",
    example:"For an age field accepting 18\u201365: 30 is valid data, 200 is invalid data, and exactly 18 or 65 are boundary data.",
    activity:{ type:"sorting", instructions:"Put each example into the correct category: Valid, Invalid, or Boundary.",
      buckets:["Valid","Invalid","Boundary"],
      items:[
        {label:"Age = 30 (field accepts 18-65)", bucket:0},
        {label:"Age = 200 (field accepts 18-65)", bucket:1},
        {label:"Age = 18 (field accepts 18-65)", bucket:2},
        {label:"Password = 'abc123!' (min 8 chars required)", bucket:1},
        {label:"Password = 'MyPass2024!' (min 8 chars required)", bucket:0},
        {label:"Quantity = 0 (cart requires min 1 item)", bucket:2}
      ]},
    quiz:[
      {q:"Boundary data is best described as...", opts:["Data far outside any accepted range","Data right at the edge of an accepted range","Only invalid data","Data chosen at random"], correct:1, exp:"Boundary values sit exactly at the edge of what's accepted."},
      {q:"Why should testers avoid only using 'happy path' valid data?", opts:["Valid data is always wrong","Real bugs often hide in invalid and boundary cases","Invalid data is illegal to test","It's faster to only use valid data"], correct:1, exp:"Edge cases and invalid input frequently expose bugs that valid data won't."},
      {q:"For a field accepting values 1-100, which is a boundary value?", opts:["50","1","-5","1000"], correct:1, exp:"1 sits exactly at the edge of the accepted range."}
    ]
  },
  {
    id:"c12", num:12, title:"Executing Test Cases", eyebrow:"Sector: Test Execution",
    badge:"Execution Officer",
    story:"The Handler stands up. <b>\u201cTest cases are written. Now it's time to actually run them, recruit.\u201d</b>",
    objectives:["Understand the test execution process","Compare actual results to expected results objectively","Know the standard test statuses"],
    explainHTML:`
      <p>Executing a test case means: setting up the preconditions, following the steps exactly, and comparing the <strong>actual</strong> result to the documented <strong>expected</strong> result. Then you record a status:</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">Pass</div><div class="v">Actual matched expected</div></div>
        <div class="callout"><div class="k">Fail</div><div class="v">Actual did not match expected</div></div>
        <div class="callout"><div class="k">Blocked</div><div class="v">Couldn't be executed due to a dependency</div></div>
        <div class="callout"><div class="k">Not Executed</div><div class="v">Not yet attempted</div></div>
      </div>`,
    tip:"Record results the moment you observe them — memory fades fast partway through a long test suite.",
    mistake:"Marking a test \u201cPass\u201d without actually comparing the real, observed result to the documented expected result line by line.",
    example:"You execute a login test case with valid credentials, but the app hangs before showing the dashboard — that's a clear Fail, not a Pass.",
    activity:{ type:"decision",
      instructions:"Judge this execution result correctly.",
      scenario:"You execute the registration test case. Expected result: 'An error message appears when passwords don't match.' Actual result: no error message appears at all when passwords are mismatched. What's the correct status?",
      options:[
        {label:"Pass — the form still submitted", correct:false, feedback:"Incorrect — the expected result (an error message) never appeared. This doesn't match."},
        {label:"Fail — actual result doesn't match expected result", correct:true, feedback:"Correct — the documented expected behavior (an error message) didn't happen, so this is a Fail."},
        {label:"Blocked — can't be determined", correct:false, feedback:"Incorrect — nothing prevented execution here; you have a clear actual result to compare."}
      ]},
    quiz:[
      {q:"A test case should be marked 'Blocked' when...", opts:["It passed successfully","A dependency prevents execution entirely","The tester disagrees with the requirement","The developer hasn't reviewed it yet"], correct:1, exp:"'Blocked' means execution literally couldn't happen due to some external dependency."},
      {q:"What's the correct process during execution?", opts:["Record the status first, then fill in the actual result at the end of the day","Follow the steps, compare the results, then record","Mark everything 'Pass' unless it crashes","Guess the result without running it"], correct:1, exp:"A careful actual-vs-expected comparison is the core of execution."},
      {q:"Why record results immediately after observing them?", opts:["It's required by law","Details fade from memory during a long run","The test tool deletes unsaved results when the session ends","It speeds up automation"], correct:1, exp:"Immediate recording avoids relying on fading memory later."}
    ]
  },
  {
    id:"c13", num:13, title:"Bug Reports", eyebrow:"Sector: Documentation",
    badge:"Report Doctor",
    story:"The Handler pulls up an old, terrible bug report on screen. <b>\u201cLook at this mess. A developer wasted an hour just figuring out what this even meant. Let's fix that habit now.\u201d</b>",
    objectives:["Write a complete, professional bug report","Include all necessary fields","Avoid the most common vague-report mistakes"],
    explainHTML:`
      <p>A professional bug report includes: a clear <strong>title</strong>, environment details, <strong>steps to reproduce</strong>, <strong>expected</strong> vs <strong>actual</strong> result, and (once assessed) severity and priority.</p>`,
    tip:"A great bug title alone should let a developer guess roughly what's wrong before reading the rest of the report.",
    mistake:"Filing reports like \u201cIt doesn't work\u201d with no steps to reproduce — nearly impossible for a developer to act on.",
    example:"Bad: \u201cCheckout is broken.\u201d Good: \u201cCheckout: Order total shows $0.00 after applying a valid discount code (steps attached).\u201d",
    activity:{ type:"reqreview", instructions:"This is a real bug report a teammate submitted. Click the parts that are missing or too vague to be useful.",
      segments:[
        {text:"Title: ", flag:false, static:true},
        {text:"App is broken", flag:true},
        {text:". \nSteps to reproduce: ", flag:false, static:true},
        {text:"None provided", flag:true},
        {text:". \nExpected result: ", flag:false, static:true},
        {text:"It should work", flag:true},
        {text:". \nActual result: ", flag:false, static:true},
        {text:"Total shows $0.00 after applying discount code SAVE10 at checkout", flag:false}
      ]},
    quiz:[
      {q:"Why do vague bug titles slow developers down?", opts:["They don't — titles don't matter","A clear title gives a rough idea of the issue before reading further","Titles are only for QA, never seen by developers","Vague titles are actually preferred"], correct:1, exp:"A specific title helps a developer triage and understand the issue faster."},
      {q:"What's missing from a bug report that just says 'It doesn't work'?", opts:["Nothing — it's complete","Steps, expected result and actual result","The developer's name","The root cause, and the line of code that needs to change"], correct:1, exp:"Without reproduction steps and expected/actual results, the report is unusable."},
      {q:"A good bug report's expected result should describe...", opts:["What the tester personally prefers","What the requirement/spec says should happen","The developer's opinion","Nothing — it's optional"], correct:1, exp:"Expected result should be grounded in the requirement or spec, not personal preference."}
    ]
  },
  {
    id:"c14", num:14, title:"Defect Life Cycle", eyebrow:"Sector: Bug Tracking",
    badge:"Lifecycle Tracker",
    story:"The Handler opens a case tracker. <b>\u201cFiling the bug isn't the end of its story, recruit. It's just the beginning.\u201d</b>",
    objectives:["Name the defect life cycle states","Explain what triggers each state transition","Understand why bugs sometimes get Reopened"],
    explainHTML:`
      <p>A defect moves through a standard set of states from discovery to resolution. Click through the diagram to see each stage.</p>`,
    tip:"\u201cReopened\u201d isn't a failure on your part — it means your retest caught a fix that didn't actually work, which is exactly your job.",
    mistake:"Closing a bug without retesting it, just because a developer said \u201cfixed\u201d in a comment.",
    example:"A bug marked 'Fixed' gets retested by QA; the original issue is gone but a new one appeared nearby — so it's Reopened with a note, not silently closed.",
    activity:{ type:"diagram", instructions:"Click through each state in the defect life cycle to see what happens there.",
      nodes:[
        {label:"New", detail:"The bug has just been reported and hasn't been reviewed yet."},
        {label:"Assigned", detail:"A developer has been assigned to investigate and fix it."},
        {label:"In Progress", detail:"The developer is actively working on a fix."},
        {label:"Fixed", detail:"The developer believes the issue is resolved and ready for retest."},
        {label:"Retest", detail:"QA re-executes the original steps to confirm the fix actually works."},
        {label:"Closed / Reopened", detail:"If the retest passes, the bug is Closed. If it fails, it's Reopened and sent back."}
      ]},
    quiz:[
      {q:"What happens in the Retest state?", opts:["The bug is deleted","QA re-executes the original steps to confirm the fix works","The developer writes new code without testing","The bug is automatically closed"], correct:1, exp:"Retest is QA's independent confirmation that the fix actually resolves the issue."},
      {q:"When should a bug move to 'Reopened'?", opts:["When a similar bug is found in a different part of the product","When a retest shows the problem is still there","Immediately after it's filed","Never — bugs can't be reopened"], correct:1, exp:"Reopened means the retest failed — the original problem persists."},
      {q:"Why shouldn't a tester close a bug just because a developer says 'fixed'?", opts:["Developers are never trustworthy","A fix is a claim until a retest confirms it","It's faster to skip retesting","Only the product owner is allowed to close a bug after the release"], correct:1, exp:"Independent verification via retest is a core QA responsibility before closing."}
    ]
  },
  {
    id:"c15", num:15, title:"Severity vs Priority", eyebrow:"Sector: Bug Tracking",
    badge:"Severity Sorter",
    story:"The Handler deepens the topic from the introduction module. <b>\u201cYou've heard the definitions. Now let's see if you can actually classify bugs under pressure.\u201d</b>",
    objectives:["Classify severity (impact) and priority (urgency) independently","Recognize all four combinations of severity and priority","Avoid assuming they always move together"],
    explainHTML:`
      <p><strong>Severity</strong> measures how badly a bug damages the system. <strong>Priority</strong> measures how urgently it should be fixed. They're independent — a bug can be high on one and low on the other.</p>`,
    tip:"A typo on the homepage is low severity, but could become high priority right before a big investor demo.",
    mistake:"Assuming severity and priority always move together — they frequently don't.",
    example:"A rarely-used admin report that crashes is high severity (it breaks completely) but low priority (almost nobody uses it, so it can wait).",
    activity:{ type:"quadrant", instructions:"Put each bug scenario into the correct quadrant of the Severity \u00d7 Priority grid.",
      quadrants:["High Severity / High Priority","High Severity / Low Priority","Low Severity / High Priority","Low Severity / Low Priority"],
      items:[
        {label:"Payment processing completely fails for all users", quadrant:0},
        {label:"Rarely-used admin report crashes, affects 2 internal users", quadrant:1},
        {label:"Typo on homepage right before an investor demo tomorrow", quadrant:2},
        {label:"Minor color mismatch on a settings page nobody visits", quadrant:3},
        {label:"Login is completely broken for every user, right now", quadrant:0},
        {label:"Slightly misaligned icon on an internal test-only page", quadrant:3}
      ]},
    quiz:[
      {q:"Severity measures...", opts:["How urgently a bug should be fixed","How badly a bug damages the system","How many testers reported it","The bug's ID number"], correct:1, exp:"Severity is about impact/damage, not urgency."},
      {q:"Priority measures...", opts:["How badly a bug damages the system","How urgently a bug should be fixed","The programming language used","The bug's file size"], correct:1, exp:"Priority is about urgency of the fix."},
      {q:"A bug that's high severity but low priority would be...", opts:["Impossible — this combination can't exist","A rarely-used feature that completely crashes, but almost nobody uses it","A minor typo seen by every user constantly","Always fixed immediately"], correct:1, exp:"High damage + low usage/urgency = high severity, low priority."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"reqreview", label:"Stage 1 — Requirement Analysis",
    intro:"A raw requirement for NimbusCart's registration form just landed on your desk. Flag anything ambiguous or untestable before writing a single test.",
    cfg:{ segments:[
      {text:"New users must be able to register with an email and password. ", flag:false},
      {text:"The form should respond quickly", flag:true},
      {text:" and show ", flag:false},
      {text:"a helpful message", flag:true},
      {text:" if the passwords don't match. Passwords must be at least 8 characters.", flag:false}
    ]}},
  { key:"decision", label:"Stage 2 — Choose the Best Test Scenario",
    intro:"Pick the best-written test scenario for the registration feature.",
    cfg:{ scenario:"Which scenario is written at the right level, and clearly traceable to the requirement?",
      options:[
        {label:"Verify registration fails with a clear error when passwords don't match", correct:true, feedback:"Correct — clear, testable, and traces directly to the requirement."},
        {label:"Check that registration is nice", correct:false, feedback:"Too vague — 'nice' isn't testable or traceable to anything specific."},
        {label:"Step 1: type 'abc'. Step 2: type '123'. Step 3: click Register.", correct:false, feedback:"This is step-by-step detail — a test case, not a high-level scenario."}
      ]}},
  { key:"fillblank", label:"Stage 3 — Write the Test Case",
    intro:"Complete this test case for the password-mismatch scenario.",
    cfg:{ bank:["Password and Confirm Password fields do not match","An error message appears explaining the mismatch","the Register page is loaded"],
      sentence:["Precondition:","BLANK1",". Steps: enter a password, then enter a different value in Confirm Password, then click Register. Expected Result:","BLANK2","."],
      answers:{BLANK1:"the Register page is loaded", BLANK2:"An error message appears explaining the mismatch"}}},
  { key:"decision2", label:"Stage 4 — Execute and Judge the Result",
    intro:"You execute your test case against the live NimbusCart registration form.",
    cfg:{ scenario:"Actual result observed: no error message appears anywhere when the passwords don't match, and the form just does nothing when you click Register. What's the correct status?",
      options:[
        {label:"Pass — the form didn't crash", correct:false, feedback:"Incorrect — the expected error message never appeared. Not crashing isn't the same as passing."},
        {label:"Fail — actual result doesn't match the documented expected result", correct:true, feedback:"Correct. Time to identify and document this defect."},
        {label:"Not Executed — skip it for now", correct:false, feedback:"Incorrect — you already executed it and observed a clear result."}
      ]}},
  { key:"bugspot", label:"Stage 5 — Identify the Defect",
    intro:"Click on the parts of the registration form where the bug is actually visible.",
    cfg:{ uiHTML:`<div class="mu-t">NimbusCart: create account</div><div class="mu-field"><label>Email</label><div class="mu-input">agent@nimbuscart.com</div></div><div class="mu-field"><label>Password</label><div class="mu-input">••••••••</div></div><div class="mu-field"><label>Confirm password</label><div class="mu-input">•••••••••••</div></div><span class="mu-btn">Register</span><div class="mu-ok">Account created. Welcome!</div>`,
      hotspots:[{sel:".mu-ok"}], done:"Confirmed: the passwords differ, yet the form accepted them. Logged as evidence." } },
  { key:"quadrant2", label:"Stage 6 — Assign Severity & Priority",
    intro:"Classify this bug correctly.",
    cfg:{ scenario:"Registration silently fails with zero feedback whenever passwords don't match — meaning some users may be stuck unable to sign up at all, right before a major NimbusCart marketing push. How should this be classified?",
      options:[
        {label:"High Severity / High Priority — blocks a core user flow with no workaround, right before a big launch", correct:true, feedback:"Correct — this breaks core functionality (high severity) and needs fixing immediately given the timing (high priority)."},
        {label:"Low Severity / Low Priority — it's just a missing message", correct:false, feedback:"Incorrect — silently blocking registration is a serious functional failure, not a cosmetic issue."},
        {label:"High Severity / Low Priority — can wait until next quarter", correct:false, feedback:"Severity is right, but with a major push coming up, this is urgent — priority should be high too."}
      ]}},
  { key:"report", label:"Stage 7 — Submit the Bug Report",
    intro:"Choose the professionally written bug report for this defect.",
    cfg:{ scenario:"Which bug report is ready to submit?",
      options:[
        {label:"Title: Registration broken. Steps: none. Expected: it should work.", correct:false, feedback:"Too vague across every field — not actionable for a developer."},
        {label:"Title: Registration silently fails with no error on password mismatch. Steps: 1) Open Register page 2) Enter mismatched passwords 3) Click Register. Expected: clear error message shown. Actual: no message, form does nothing. Severity: High. Priority: High.", correct:true, feedback:"Correct — specific title, clear steps, precise expected vs actual, and justified severity/priority."},
        {label:"Title: bug. Steps: try to register. Expected: n/a. Actual: n/a.", correct:false, feedback:"Missing all the detail a developer would need to reproduce or fix this."}
      ]}}
];

return {
  lead: "Your second assignment as a QA OPS recruit. This module turns everything you learned in the introduction module into a real, practical toolkit.",
  brief: "by the end of this module you'll be able to explain verification vs validation, static vs dynamic testing, the seven testing principles, analyze requirements and user stories, write real test scenarios and test cases, execute tests properly, and produce professional bug reports with correct severity and priority.",
  outcomes: ["16 hands-on chapters, each with a unique interactive exercise","Progressively realistic QA tasks, just like a real software company","A full Final Boss mission testing a real NimbusCart feature end-to-end"],
  chapters: CHAPTERS,
  final: { title: "The NimbusCart Registration Mission", stages: BOSS_STAGES,
    debrief: "You analyzed the requirement, wrote a scenario and test case, executed it, identified the defect, classified it correctly, and filed a professional bug report — exactly like a working QA Engineer." }
};
});
