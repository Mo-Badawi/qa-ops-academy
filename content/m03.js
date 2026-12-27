/* m03. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m03", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Test Design", eyebrow:"Sector: Design Discipline",
    badge:"Blueprint Recruit",
    story:"The Handler opens the test design module. <b>\u201cYou've tested. Now you learn to design the testing itself — before a single click happens.\u201d</b>",
    objectives:["Define test design","Place test design between requirement analysis and execution","Recognize test design's deliverables"],
    explainHTML:`
      <p><strong>Test design</strong> is the deliberate process of turning requirements into scenarios, test cases, and test data — before execution begins. It's the blueprint phase, like an architect's drawings before construction starts.</p>
      <p>Good test design often catches structural gaps a rushed, undocumented pass at the app would miss entirely — because writing a precise test case forces you to confront exactly what "correct" means.</p>`,
    tip:"The best testers spend real time in design before they ever touch the app — time here saves far more time in execution and rework.",
    mistake:"Jumping straight to clicking around the app without first designing what you're going to test and why.",
    example:"A team that designed test cases first discovered a missing requirement — guest checkout — before a single line of code was written for it, simply because writing the test case exposed the gap.",
    activity:{ type:"cards", instructions:"Tag each activity as <b>Test Design</b> or <b>Test Execution</b>, then check your work.", tags:["Test Design","Test Execution"],
      items:[
        {label:"Writing a test case for the login feature", answer:"s1"},
        {label:"Clicking Login with valid credentials and recording the result", answer:"s2"},
        {label:"Deciding what test data to use for password reset", answer:"s1"},
        {label:"Comparing the actual result to the expected result", answer:"s2"}
      ]},
    quiz:[
      {q:"Test design happens...", opts:["After execution, to document what was found","Before execution, to plan what and how to test","Only after release","Only by developers"], correct:1, exp:"Test design is the planning phase that happens before execution."},
      {q:"Why does test design catch gaps early?", opts:["It doesn't — only execution finds gaps","It forces you to say exactly what correct means","It lets you run the test before the feature has been specified or built","It's purely documentation with no analytical value"], correct:1, exp:"The discipline of writing precise test cases surfaces gaps in the requirements themselves."},
      {q:"Which is a test design activity, not execution?", opts:["Recording a Pass/Fail status","Comparing actual to expected result","Deciding what test data a test case will use","Clicking through the live application"], correct:2, exp:"Choosing test data is part of designing the test, before it's ever run."}
    ]
  },
  {
    id:"c2", num:2, title:"Understanding Requirements", eyebrow:"Sector: Design Discipline",
    badge:"Requirement Reader",
    story:"The Handler hands over a full requirement document. <b>\u201cRead this properly. Not just what's written — what's implied, and what's deliberately left out.\u201d</b>",
    objectives:["Read a requirement document methodically","Distinguish stated, implied, and out-of-scope behavior","Know when silence in a requirement needs a question, not an assumption"],
    explainHTML:`
      <p>Careful requirement reading separates three things: <strong>stated behavior</strong> (explicitly written), <strong>implied behavior</strong> (what a reasonable user would expect even if unwritten), and <strong>explicitly out-of-scope</strong> items.</p>
      <p>Testers must verify stated behavior, reasonably probe implied behavior, and respect what's genuinely out of scope — without inventing scope that was never agreed to.</p>`,
    tip:"If a requirement says \u201cfor registered users,\u201d ask directly what should happen for guests — don't assume either way.",
    mistake:"Treating \u201cnot mentioned\u201d the same as \u201cout of scope.\u201d Silence in a requirement is not the same as an explicit exclusion.",
    example:"A requirement for \u201cone-click reorder\u201d never mentions what happens if the original item is now out of stock — that's an implied edge case worth testing, not something to silently skip.",
    activity:{ type:"reqreview", instructions:"Click the phrases in this requirement that leave implied behavior unaddressed or unclear.",
      segments:[
        {text:"Registered users can reorder a previous purchase with one click. ", flag:false},
        {text:"The system should handle out-of-stock items sensibly", flag:true},
        {text:". Guest users ", flag:false},
        {text:"are not mentioned in this requirement", flag:true},
        {text:", and reorders always use the original shipping address.", flag:false}
      ]},
    quiz:[
      {q:"An 'implied' requirement is...", opts:["Something explicitly written in the spec","Something a reasonable user would expect even though it's unwritten","Something explicitly excluded from scope","A type of automation script"], correct:1, exp:"Implied behavior is reasonable expectation that isn't spelled out in writing."},
      {q:"If a requirement never mentions guest users, a tester should...", opts:["Assume guests are automatically excluded","Assume guests are automatically included","Ask a clarifying question rather than assume either way","Ignore guest users permanently"], correct:2, exp:"Silence isn't the same as an explicit exclusion — clarify, don't guess."},
      {q:"Why is careful requirement reading valuable before writing tests?", opts:["It isn't — testers should skip straight to execution","It surfaces implied edge cases and ambiguities before they become missed bugs","It replaces the need for test cases","It only matters for non-functional requirements"], correct:1, exp:"Careful reading catches gaps before they turn into untested edge cases."}
    ]
  },
  {
    id:"c3", num:3, title:"Functional vs Non-Functional Requirements", eyebrow:"Sector: Requirements",
    badge:"Requirement Classifier",
    story:"The Handler: <b>\u201cTwo categories, recruit. One is what it does. The other is how well it does it.\u201d</b>",
    objectives:["Define functional requirements","Define non-functional requirements","Test each type with the appropriate approach"],
    explainHTML:`
      <p><strong>Functional requirements</strong> describe specific behavior — what the system does. <strong>Non-functional requirements</strong> describe quality attributes — how well it does it: performance, security, usability, scalability, accessibility.</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">Functional</div><div class="v">\u201cUsers can add items to cart\u201d</div></div>
        <div class="callout"><div class="k">Non-Functional</div><div class="v">\u201cResponds within 2 seconds under normal load\u201d</div></div>
      </div>`,
    tip:"Non-functional requirements need different testing approaches — you can't verify \u201chandles 10,000 concurrent users\u201d the same way you verify \u201clogin button works.\u201d",
    mistake:"Only testing functional behavior and ignoring stated non-functional requirements like performance targets or accessibility standards.",
    example:"\u201cThe system must allow users to add items to cart\u201d is functional. \u201cThe system must remain usable by screen-reader users\u201d is non-functional.",
    activity:{ type:"matching", instructions:"Click a requirement statement, then click Functional or Non-Functional.",
      pairs:[
        {term:"Users can filter products by category", def:"Functional"},
        {term:"The site must load within 3 seconds on 4G", def:"Non-Functional"},
        {term:"Users can reset their password via email", def:"Functional"},
        {term:"The system must support 5,000 concurrent users", def:"Non-Functional"},
        {term:"All interactive elements must be keyboard-accessible", def:"Non-Functional"}
      ]},
    quiz:[
      {q:"A functional requirement describes...", opts:["How fast the system responds","Specific system behavior — what it does","Only security rules","Server hardware"], correct:1, exp:"Functional requirements define specific behavior."},
      {q:"Which is a non-functional requirement?", opts:["Users can add a product to their wishlist","The checkout page must load within 2 seconds","Users can search by product name","Admins can edit product listings"], correct:1, exp:"Load time is a performance (quality) attribute, not a specific behavior."},
      {q:"Why test non-functional requirements differently from functional ones?", opts:["You don't need to test them at all","They need other techniques, such as load tests","They can only be measured in production, after the release is finished","They're identical to functional requirements"], correct:1, exp:"Verifying quality attributes requires specialized approaches beyond standard functional checks."}
    ]
  },
  {
    id:"c4", num:4, title:"Test Scenarios", eyebrow:"Sector: Test Design",
    badge:"Scenario Engineer",
    story:"The Handler: <b>\u201cYou've heard this term before. Now let's turn it into a repeatable process, not a guess.\u201d</b>",
    objectives:["Follow a repeatable process for turning a requirement into scenarios","Write scenarios that stay traceable to the requirement","Avoid scenario bloat — keep scenarios high-level"],
    explainHTML:`
      <p>A reliable process: <strong>Read the requirement</strong> \u2192 <strong>identify the user goal</strong> \u2192 <strong>identify variations</strong> (valid, invalid, edge cases) \u2192 <strong>write one scenario per distinct testing idea</strong>.</p>`,
    tip:"A good scenario set covers the happy path plus the realistic ways it can go wrong — not just the ideal case.",
    mistake:"Writing scenarios that are actually detailed test cases in disguise, packed with specific steps instead of staying high-level.",
    example:"From \u201cusers can filter products by price range,\u201d scenarios might include: filtering with a valid range, filtering with min greater than max, and filtering with no results found.",
    activity:{ type:"order", instructions:"Put the steps of the scenario-writing process into the correct order.",
      items:["Read the Requirement","Identify the User Goal","Identify Variations (valid/invalid/edge)","Write One Scenario Per Idea"]},
    quiz:[
      {q:"What comes right after identifying the user goal?", opts:["Writing the final test report","Identifying valid, invalid, and edge-case variations","Executing the test","Filing a bug report"], correct:1, exp:"After understanding the goal, testers map out the variations worth testing."},
      {q:"A test scenario that includes exact numbered steps is actually...", opts:["A perfectly written scenario","Too detailed — that's really a test case","Too vague to use","A non-functional requirement"], correct:1, exp:"Detailed numbered steps belong in a test case, not a high-level scenario."},
      {q:"A strong scenario set includes...", opts:["One scenario for every field and button on the screen","The happy path plus realistic failures","Only invalid inputs","Random unrelated ideas"], correct:1, exp:"Good coverage balances the ideal case with realistic failure modes."}
    ]
  },
  {
    id:"c5", num:5, title:"Writing Professional Test Cases", eyebrow:"Sector: Test Design",
    badge:"Case Writer",
    story:"The Handler: <b>\u201cA scenario tells you what to test. Now write something a total stranger could execute exactly as you intended.\u201d</b>",
    objectives:["Write a complete test case from a scenario","Use precise, professional language","Ensure the test case is reproducible by anyone"],
    explainHTML:`
      <p>A professional test case leaves nothing to interpretation: precise preconditions, exact steps, and a measurable expected result — written so a stranger with zero context could execute it exactly as intended.</p>`,
    tip:"Write test cases so a stranger with no context could execute them exactly as you intended — that's the real test of quality.",
    mistake:"Leaving steps too vague, like \u201clog in,\u201d instead of specific: \u201center a valid email in the Email field, a valid password in the Password field, then click Login.\u201d",
    example:"From the scenario \u201cverify filtering with min greater than max,\u201d a full test case defines the exact price values entered and the exact expected message shown.",
    activity:{ type:"fillblank", instructions:"Complete this NimbusCart Shopping Cart test case using the word bank.",
      bank:["the cart contains one in-stock item","an error message appears stating the requested quantity exceeds available stock"],
      sentence:["Precondition:","BLANK1",". Steps: attempt to increase the item's quantity beyond available stock, then click Update. Expected Result:","BLANK2","."],
      answers:{BLANK1:"the cart contains one in-stock item", BLANK2:"an error message appears stating the requested quantity exceeds available stock"}},
    quiz:[
      {q:"A professional test case should be reproducible by...", opts:["Only the person who wrote it","A stranger with no prior context","Only senior QA engineers","Only developers"], correct:1, exp:"Reproducibility by anyone, with no missing context, is the goal."},
      {q:"Which step is written with the right level of precision?", opts:["'Sign in the way a normal user would, and make sure that everything works'","'Enter a valid email and password, then click Login'","'Do the login thing'","'Try to sign in somehow'"], correct:1, exp:"Precise, specific steps remove ambiguity for whoever executes the test."},
      {q:"Test cases are usually written from...", opts:["The source code of the feature that is being tested","A test scenario, made specific","Bug reports only","Marketing copy"], correct:1, exp:"Test cases turn a scenario's high-level idea into precise, executable steps."}
    ]
  },
  {
    id:"c6", num:6, title:"Test Case Components", eyebrow:"Sector: Test Design",
    badge:"Anatomy Specialist",
    story:"The Handler: <b>\u201cLet's dissect the anatomy properly this time. Every field in a test case has a purpose.\u201d</b>",
    objectives:["Name every standard test case field","Explain each field's purpose","Understand postconditions, not just preconditions"],
    explainHTML:`
      <p>A complete test case includes: <strong>ID/Title</strong>, <strong>Preconditions</strong>, <strong>Test Data</strong>, <strong>Steps</strong>, <strong>Expected Result</strong>, <strong>Postconditions</strong> (state after the test completes), <strong>Actual Result</strong>, <strong>Status</strong>, and often <strong>Priority</strong>.</p>`,
    tip:"Postconditions matter for chained tests — if Test Case B assumes an account already exists, Test Case A's postcondition should guarantee that state.",
    mistake:"Forgetting postconditions and accidentally writing test cases that depend on hidden, unstated state left behind by a previous test.",
    example:"A test case for \u201cdelete item from cart\u201d should document a clear postcondition: \u201ccart no longer contains the item.\u201d",
    activity:{ type:"matching", instructions:"Click a field name, then click its correct definition.",
      pairs:[
        {term:"Preconditions", def:"What must be true before the test starts"},
        {term:"Test Data", def:"The specific input values used"},
        {term:"Expected Result", def:"What should happen if the test passes"},
        {term:"Postconditions", def:"The system state after the test completes"},
        {term:"Status", def:"Pass, Fail, Blocked, or Not Executed"}
      ]},
    quiz:[
      {q:"Postconditions describe...", opts:["What must be true before the test starts","The system state after the test finishes","The exact steps to follow","The bug's severity"], correct:1, exp:"Postconditions capture the resulting state once execution is done."},
      {q:"Why do postconditions matter for chained tests?", opts:["They don't matter at all","A later test case may depend on the state a previous one leaves behind","They replace the need for preconditions","They're only relevant for automation"], correct:1, exp:"Test Case B might silently assume state that Test Case A's postcondition should guarantee."},
      {q:"Test Data, as a test case field, refers to...", opts:["The bug tracking tool used","The exact input values used in the run","The developer's name","The results that were recorded while the test was executed"], correct:1, exp:"Test Data is the concrete input values plugged into the steps."}
    ]
  },
  {
    id:"c7", num:7, title:"Writing Expected Results", eyebrow:"Sector: Test Design",
    badge:"Precision Writer",
    story:"The Handler: <b>\u201cThis field decides everything. If it's vague, your whole test case is worthless.\u201d</b>",
    objectives:["Write expected results that are specific and measurable","Avoid ambiguous language","Trace expected results back to the requirement"],
    explainHTML:`
      <p>Expected results should describe the literal, observable outcome — never vague phrases like \u201cproperly,\u201d \u201ccorrectly,\u201d or \u201cas expected.\u201d</p>
      <div class="example-box"><span class="tag">Weak vs strong</span>Weak: \u201cthe cart updates correctly.\u201d Strong: \u201cthe cart subtotal updates to $45.98 and the item count updates to 3.\u201d</div>`,
    tip:"Expected results should never contain the words \u201cproperly,\u201d \u201ccorrectly,\u201d or \u201cas expected\u201d — describe the literal outcome instead.",
    mistake:"Writing \u201cthe correct error appears\u201d instead of specifying the literal error message text or the exact observable behavior expected.",
    example:"Weak: \u201ccart updates correctly.\u201d Strong: \u201ccart subtotal updates to $45.98 and item count updates to 3.\u201d",
    activity:{ type:"decision", instructions:"Choose the best-written expected result for this test case.",
      scenario:"Test case: user removes an item from the cart. Which expected result is written correctly?",
      options:[
        {label:"The cart updates properly.", correct:false, feedback:"Too vague — 'properly' describes nothing observable."},
        {label:"The item disappears from the cart list, the subtotal decreases by the item's price, and the item count decreases by 1.", correct:true, feedback:"Correct — specific, measurable, and fully observable."},
        {label:"The cart behaves as expected.", correct:false, feedback:"This says nothing concrete — 'as expected' isn't a description of behavior."}
      ]},
    quiz:[
      {q:"A strong expected result should...", opts:["Use words like 'properly' and 'correctly' for clarity","Describe the literal, observable outcome with specific details","Be as short as possible, even if vague","Only state whether it passed or failed"], correct:1, exp:"Specificity and observability are what make an expected result usable."},
      {q:"Why avoid the word 'correctly' in an expected result?", opts:["It's grammatically incorrect","It doesn't describe any observable, verifiable outcome","It's too long","It's only a problem in negative test cases"], correct:1, exp:"'Correctly' doesn't specify what should actually be observed."},
      {q:"Expected results should trace back to...", opts:["The tester's personal opinion","The requirement or acceptance criteria","The developer's coding style","Nothing in particular"], correct:1, exp:"Expected results should be grounded in the agreed requirement, not personal judgment."}
    ]
  },
  {
    id:"c8", num:8, title:"Creating Effective Test Data", eyebrow:"Sector: Test Design",
    badge:"Data Architect",
    story:"The Handler: <b>\u201cReal users are messy. Your test data should be too.\u201d</b>",
    objectives:["Design a data set covering valid, invalid, and boundary cases together","Understand test data must be realistic, not arbitrary","Include unusual real-world cases, not just tidy samples"],
    explainHTML:`
      <p>Good test data mirrors real-world messiness: international characters, unusually long strings, empty fields, special characters — not just tidy samples like \u201cJohn Doe.\u201d</p>`,
    tip:"Good test data mirrors real-world messiness — international characters, very long names, empty fields — not just 'John Doe.'",
    mistake:"Reusing the same friendly, tidy sample data (\u201cJohn Doe\u201d, \u201ctest@test.com\u201d) for every test, missing the real-world edge cases that actually reveal bugs.",
    example:"Testing a name field with an apostrophe (\u201cO'Brien\u201d) or an unusually long string reveals bugs that tidy sample data never would.",
    activity:{ type:"sorting", instructions:"Sort each test data example into Valid, Invalid, or Boundary (field: quantity 1\u201310).",
      buckets:["Valid","Invalid","Boundary"],
      items:[
        {label:"Quantity = 5", bucket:0},
        {label:"Quantity = -3", bucket:1},
        {label:"Quantity = 10 (max allowed)", bucket:2},
        {label:"Quantity = 1 (min allowed)", bucket:2},
        {label:"Quantity = 'abc' (non-numeric)", bucket:1},
        {label:"Quantity = 7", bucket:0}
      ]},
    quiz:[
      {q:"Why include unusual real-world data like long strings or special characters?", opts:["It's not necessary — tidy data is enough","Real input is messy and breaks things tidy data does not","Long and unusual values make the test run faster on most databases","It's only relevant for security testing"], correct:1, exp:"Realistic, messy data uncovers bugs that clean, ideal data never would."},
      {q:"A well-designed test data set for a single field usually includes...", opts:["Only one valid example","Only invalid examples","A mix of valid, invalid, and boundary examples","No data — just click through the UI"], correct:2, exp:"Covering all three categories gives much stronger coverage than any one alone."},
      {q:"'O'Brien' as a name field test value is useful because...", opts:["It's a common name with no special meaning","It contains an apostrophe, a realistic edge case some systems mishandle","It's the longest possible name","It's invalid input"], correct:1, exp:"Special characters in real names are a classic source of real-world bugs."}
    ]
  },
  {
    id:"c9", num:9, title:"Positive vs Negative Test Cases", eyebrow:"Sector: Test Design",
    badge:"Balance Keeper",
    story:"The Handler: <b>\u201cTesting isn't only about proving things work. It's equally about proving things correctly fail.\u201d</b>",
    objectives:["Define positive testing","Define negative testing","Balance both in a healthy test suite"],
    explainHTML:`
      <p><strong>Positive testing</strong> confirms the system behaves correctly with valid input and expected use. <strong>Negative testing</strong> confirms the system correctly handles invalid input or misuse — rejecting it gracefully rather than breaking.</p>`,
    tip:"A mature test suite has a healthy mix of both — testing only the happy path leaves a huge blind spot for real-world misuse.",
    mistake:"Writing ten variations of the same positive test and only one negative test, creating a false sense of confidence in the feature's robustness.",
    example:"Positive: valid credentials log a user in successfully. Negative: SQL-injection-style input in the login field is safely rejected, not executed.",
    activity:{ type:"cards", instructions:"Tag each test case description as Positive or Negative, then check your work.", tags:["Positive","Negative"],
      items:[
        {label:"Verify a user can log in with valid credentials", answer:"s1"},
        {label:"Verify login is rejected with an incorrect password", answer:"s2"},
        {label:"Verify a valid discount code applies successfully", answer:"s1"},
        {label:"Verify an expired discount code is rejected with a clear message", answer:"s2"}
      ]},
    quiz:[
      {q:"Negative testing verifies that...", opts:["The system works with valid input","The system handles invalid input correctly","The system still works after a feature has been removed","The system is fast"], correct:1, exp:"Negative testing checks graceful handling of invalid input or misuse."},
      {q:"Why does a healthy suite need both positive and negative tests?", opts:["It doesn't — positive tests are sufficient","Testing only the happy path leaves a blind spot for real-world misuse","Negative tests are only for security specialists","Positive tests are unnecessary"], correct:1, exp:"Both types together give real confidence in how the system behaves under all conditions."},
      {q:"Which is a negative test case?", opts:["Verify checkout succeeds with a valid card","Verify checkout is rejected with an expired card, showing a clear error","Verify the homepage loads","Verify search returns matching results"], correct:1, exp:"This test confirms invalid input is correctly rejected — a negative test."}
    ]
  },
  {
    id:"c10", num:10, title:"Boundary Testing", eyebrow:"Sector: Test Design",
    badge:"Edge Hunter",
    story:"The Handler: <b>\u201cMost bugs don't live in the middle of a range. They live right at the edge.\u201d</b>",
    objectives:["Apply Boundary Value Analysis systematically","Test min, min-1, min+1, max, max-1, max+1","Understand why boundaries are bug hotspots"],
    explainHTML:`
      <p><strong>Boundary Value Analysis</strong> means deliberately testing values right at the edges of an accepted range — where off-by-one coding mistakes (using <code>&lt;=</code> instead of <code>&lt;</code>, for example) tend to hide.</p>
      <div class="example-box"><span class="tag">Rule of thumb</span>For a field accepting 1\u2013100, test at minimum: 0, 1, 2, 99, 100, 101.</div>`,
    tip:"For a field accepting 1-100, always test at minimum 6 values: 0, 1, 2, 99, 100, 101.",
    mistake:"Testing only the min and max values, and skipping the values just outside the boundary (min-1, max+1) — exactly where off-by-one bugs live.",
    example:"A quantity field capped at 10 accepted 11 anyway, due to a '<=' vs '<' coding mistake — only boundary testing at 11 would have caught it.",
    activity:{ type:"memory", instructions:"Flip two cards to match each boundary example with its label (field accepts 1\u201310).",
      pairs:[
        {term:"Quantity = 0", def:"Just Below Minimum"},
        {term:"Quantity = 1", def:"At Minimum"},
        {term:"Quantity = 10", def:"At Maximum"},
        {term:"Quantity = 11", def:"Just Above Maximum"}
      ]},
    quiz:[
      {q:"Boundary Value Analysis focuses testing on...", opts:["Random values across the whole range","Values right at and just outside the edges of an accepted range","Only the exact middle of the range","Only invalid string input"], correct:1, exp:"BVA deliberately targets the edges, where off-by-one bugs concentrate."},
      {q:"For a field accepting 1-10, which value tests 'just above maximum'?", opts:["1","5","10","11"], correct:3, exp:"11 sits just past the upper boundary of the accepted range."},
      {q:"Why do off-by-one bugs often hide at boundaries?", opts:["They don't — they're randomly distributed","A mistake like using <= instead of < directly affects boundary behavior","Boundaries are never coded","Boundary bugs only happen in negative testing"], correct:1, exp:"Comparison operator mistakes manifest exactly at the boundary values."}
    ]
  },
  {
    id:"c11", num:11, title:"Risk-Based Test Design", eyebrow:"Sector: Strategy",
    badge:"Risk Strategist",
    story:"The Handler: <b>\u201cYou can't test everything, recruit. So you'd better test what matters most, first.\u201d</b>",
    objectives:["Assess test priority using likelihood and impact","Focus limited testing time on high-risk areas first","Avoid spreading effort evenly regardless of importance"],
    explainHTML:`
      <p>Risk-based test design prioritizes by two factors: <strong>likelihood</strong> (how often this path gets used, or how likely a defect is) and <strong>impact</strong> (how bad the consequences would be if it broke). High-likelihood, high-impact areas get tested first and most thoroughly.</p>`,
    tip:"A rarely-used, low-impact feature can wait; a frequently-used, high-impact feature like checkout should always get tested first and most thoroughly.",
    mistake:"Spending equal testing time on every feature regardless of how critical or heavily used it actually is.",
    example:"Payment processing (high likelihood of use, high impact if broken) should always be prioritized over a rarely-visited settings page.",
    activity:{ type:"quadrant", instructions:"Put each feature into the correct quadrant of the Likelihood \u00d7 Impact grid.",
      quadrants:["High Likelihood / High Impact","High Likelihood / Low Impact","Low Likelihood / High Impact","Low Likelihood / Low Impact"],
      items:[
        {label:"Checkout / payment processing", quadrant:0},
        {label:"Homepage banner image display", quadrant:1},
        {label:"Annual tax-report export (rarely used, high stakes if wrong)", quadrant:2},
        {label:"Rarely-used internal admin theme toggle", quadrant:3},
        {label:"Product search bar", quadrant:0},
        {label:"Font size in the footer", quadrant:3}
      ]},
    quiz:[
      {q:"Risk-based test design prioritizes testing by...", opts:["Alphabetical order of features","Likelihood of use combined with impact if broken","Which feature was built first","Developer preference"], correct:1, exp:"Likelihood and impact together determine testing priority."},
      {q:"A high-likelihood, high-impact feature should be...", opts:["Tested last, since it's well understood","Tested first and most thoroughly","Skipped, since developers already tested it","Ignored unless a bug is reported"], correct:1, exp:"These are the highest-risk areas and deserve the most testing attention."},
      {q:"A rarely-used, low-impact feature can generally be...", opts:["Tested with the same intensity as checkout","Given lower testing priority given limited time","Ignored by QA entirely, always","Automated exclusively, never tested manually"], correct:1, exp:"Limited testing time is better spent where risk is highest."}
    ]
  },
  {
    id:"c12", num:12, title:"Requirement Traceability Matrix (RTM)", eyebrow:"Sector: Coverage Proof",
    badge:"Traceability Officer",
    story:"The Handler unveils a master document. <b>\u201cThis is how you prove nothing slipped through the cracks.\u201d</b>",
    objectives:["Define a Requirement Traceability Matrix","Understand its purpose: proving test coverage","Build a simple RTM"],
    explainHTML:`
      <p>An <strong>RTM</strong> is a table linking each requirement to the test case(s) that verify it. It proves coverage, and gives a fast way to see what would be affected if a requirement changes.</p>`,
    tip:"If a requirement has zero linked test cases in your RTM, that's a coverage gap — flag it immediately, before testing is considered done.",
    mistake:"Building the RTM only after testing is 'finished' instead of maintaining it throughout, as a live coverage-tracking tool.",
    example:"An RTM revealed that \u201cREQ-04: guest checkout\u201d had zero linked test cases — a real coverage gap the team fixed before release.",
    activity:{ type:"rtm", instructions:"Click a requirement, then click the test case that verifies it, to build the traceability links.",
      pairs:[
        {reqId:"REQ-01", reqLabel:"Users can add an in-stock item to cart", tcId:"TC-03", tcLabel:"Verify adding an in-stock item succeeds"},
        {reqId:"REQ-02", reqLabel:"Cart subtotal updates when quantity changes", tcId:"TC-01", tcLabel:"Verify subtotal updates on quantity change"},
        {reqId:"REQ-03", reqLabel:"Quantity cannot exceed available stock", tcId:"TC-02", tcLabel:"Verify quantity is capped at available stock"}
      ]},
    quiz:[
      {q:"An RTM's main purpose is to...", opts:["Replace test cases entirely","Show which requirements have test coverage","Record bug severity","Show which tester will run each test case, and when"], correct:1, exp:"RTMs prove coverage and expose gaps."},
      {q:"A requirement with zero linked test cases in the RTM means...", opts:["It doesn't need testing","There's a coverage gap that should be flagged","It's automatically low priority","The RTM is broken"], correct:1, exp:"A missing link is a real coverage gap worth immediate attention."},
      {q:"When should an RTM be maintained?", opts:["Only once, after all testing is finished","Continuously throughout the project, as a live tracking tool","Only before the project starts","Never — it's optional paperwork"], correct:1, exp:"An RTM is most useful when kept current as work progresses, not built retroactively."}
    ]
  },
  {
    id:"c13", num:13, title:"Executing Test Cases", eyebrow:"Sector: Execution Discipline",
    badge:"Disciplined Executor",
    story:"The Handler: <b>\u201cExecution discipline separates a professional from someone just clicking around.\u201d</b>",
    objectives:["Execute in a disciplined, repeatable order","Distinguish environment issues from real defects","Know when to pause execution and escalate"],
    explainHTML:`
      <p>Disciplined execution follows a consistent workflow: prepare the environment, verify preconditions, execute the steps exactly, compare actual to expected, then record the status.</p>`,
    tip:"If the test environment itself seems broken — the whole site is down, for example — pause and report an environment issue. Don't file 40 individual 'bugs' that are really one outage.",
    mistake:"Continuing to blindly execute an entire test suite after discovering the environment itself is broken, generating noisy, misleading results.",
    example:"An entire regression suite once 'failed' because a test database was accidentally wiped — not because of real product bugs. A quick pause would have saved the whole team hours.",
    activity:{ type:"diagram", instructions:"Click through each stage of a disciplined execution workflow.",
      nodes:[
        {label:"Prepare Environment", detail:"Confirm the test environment is stable and correctly configured before starting."},
        {label:"Verify Preconditions", detail:"Make sure the required starting state actually exists before running the steps."},
        {label:"Execute Steps", detail:"Follow the documented steps exactly, in order, without improvising."},
        {label:"Compare Result", detail:"Compare the actual observed result to the documented expected result, carefully."},
        {label:"Record Status", detail:"Log Pass, Fail, Blocked, or Not Executed with enough detail for others to trust it."}
      ]},
    quiz:[
      {q:"If the test environment itself appears broken, a tester should...", opts:["Keep executing and file individual bugs for every failure","Pause execution and report the environment issue directly","Ignore it and assume it will fix itself","Mark everything Pass to move on quickly"], correct:1, exp:"Pausing avoids generating dozens of misleading 'bugs' that are really one outage."},
      {q:"What's the correct order: verify preconditions, or execute steps first?", opts:["Execute steps first, then check preconditions","Verify preconditions first, then execute the steps","It never matters","Skip preconditions entirely to save time"], correct:1, exp:"Confirming the required starting state comes before running the steps."},
      {q:"Why avoid improvising during step execution?", opts:["Improvising is always fine and encouraged","Results stop being comparable between runs","The test management tool rejects results with extra steps","Documented steps are usually wrong anyway"], correct:1, exp:"Following the exact documented steps keeps results reliable and reproducible."}
    ]
  },
  {
    id:"c14", num:14, title:"Recording Results", eyebrow:"Sector:Execution Discipline",
    badge:"Record Keeper",
    story:"The Handler: <b>\u201cA result means nothing to anyone else until it's written down properly.\u201d</b>",
    objectives:["Record results with enough context for others to trust and act on them","Use standard statuses consistently","Note environment/version details that matter"],
    explainHTML:`
      <p>Every recorded result should be self-sufficient — someone with zero other context should be able to read it and understand exactly what happened, on which build, and why the status was assigned.</p>`,
    tip:"Always note the exact build/version tested — 'it failed' means something very different on version 1.2 versus version 1.3.",
    mistake:"Recording only 'Fail' with no notes, forcing someone else to re-run the whole test just to understand what actually happened.",
    example:"A well-recorded result: 'Fail \u2014 v2.3.1 \u2014 error toast never appeared; console showed a 500 error on /api/cart.'",
    activity:{ type:"flashcards", instructions:"Flip each card to see when that status should be used.",
      cards:[
        {front:"Pass", back:"Use when the actual result exactly matches the documented expected result."},
        {front:"Fail", back:"Use when the actual result does not match the expected result — document exactly what happened instead."},
        {front:"Blocked", back:"Use when a dependency (environment, another test, missing access) prevents execution entirely."},
        {front:"Not Executed", back:"Use when the test hasn't been attempted yet — never leave this status without a plan to revisit it."}
      ]},
    quiz:[
      {q:"A well-recorded 'Fail' result should include...", opts:["The name of the developer who has to fix it and a suggested deadline","The build tested and exactly what was observed","Nothing — the status alone is enough","Only the tester's name"], correct:1, exp:"Context like version and observed behavior make the result actionable for others."},
      {q:"'Blocked' status means...", opts:["The test passed with conditions","Something prevented the test from running","The test failed, and the bug is waiting for a developer","The tester forgot to run it"], correct:1, exp:"Blocked means execution literally couldn't proceed due to some external dependency."},
      {q:"Why record the exact version/build tested?", opts:["The version number tells the developer how severe the failure is","A result only has meaning for the build it came from", "Only automation needs version info","Version numbers are only for developers"], correct:1, exp:"Version context avoids ambiguity about which build the result actually applies to."}
    ]
  },
  {
    id:"c15", num:15, title:"Mini QA Project", eyebrow:"Sector: Practice Run",
    badge:"Independent Operative",
    story:"The Handler: <b>\u201cBefore the final mission, prove you can run the whole process yourself, start to finish, on something small.\u201d</b>",
    objectives:["Independently sequence the full test design process end-to-end","Connect every concept from this module into one coherent workflow","Use this pipeline as a default checklist"],
    explainHTML:`
      <p>The complete pipeline you've learned in this module: <strong>Requirement Analysis \u2192 Test Scenario \u2192 Test Case \u2192 Test Data \u2192 Execution \u2192 Record Result \u2192 RTM Update</strong>.</p>`,
    tip:"When in doubt about what to do next on a real project, this pipeline order is your default checklist.",
    mistake:"Skipping steps under time pressure — jumping straight from requirement to execution, skipping documented test cases entirely — exactly the shortcut that causes missed bugs later.",
    example:"A 'quick' untested change once shipped a broken wishlist button, because someone skipped writing even a single test case for it under a tight deadline.",
    activity:{ type:"order", instructions:"Arrange the full test design pipeline in the correct order.",
      items:["Requirement Analysis","Test Scenario","Test Case","Test Data","Execution","Record Result","RTM Update"]},
    quiz:[
      {q:"What comes immediately after writing a Test Case in this pipeline?", opts:["RTM Update","Test Data","Requirement Analysis","Test Scenario"], correct:1, exp:"Test data is designed for the test case before execution happens."},
      {q:"Why is skipping test cases under time pressure risky?", opts:["Skipped cases are counted as passed in most test management tools","Untested cases are where real bugs slip through","It saves time with no downside","Test cases are optional busywork"], correct:1, exp:"Skipping documented tests removes the safety net that catches real issues."},
      {q:"The full pipeline ends with...", opts:["Requirement Analysis","RTM Update","Test Scenario","Test Data"], correct:1, exp:"Updating the RTM closes the loop, confirming coverage after execution and recording."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"reqreview", label:"Stage 1 — Requirement Analysis",
    intro:"NimbusCart's Shopping Cart specification just landed on your desk. Flag anything ambiguous or untestable.",
    cfg:{ segments:[
      {text:"Users can add an in-stock item to their cart, and the cart subtotal updates in real time when quantity changes. ", flag:false},
      {text:"The interaction should feel smooth", flag:true},
      {text:". Quantity cannot go below 1 or above available stock. If a user tries to exceed available stock, the system should ", flag:false},
      {text:"handle it gracefully", flag:true},
      {text:".", flag:false}
    ]}},
  { key:"decision", label:"Stage 2 — Choose the Best Test Scenario",
    intro:"Pick the best-scoped, testable scenario for the Shopping Cart feature.",
    cfg:{ scenario:"Which scenario is correctly scoped and clearly testable?",
      options:[
        {label:"Verify quantity cannot be increased beyond available stock", correct:true, feedback:"Correct — specific, testable, and directly traceable to the requirement."},
        {label:"Check that the cart feels nice to use", correct:false, feedback:"Too vague — 'feels nice' isn't measurable or testable as written."},
        {label:"Step 1: click +. Step 2: click + again. Step 3: observe the count.", correct:false, feedback:"This is step-by-step detail — a test case, not a high-level scenario."}
      ]}},
  { key:"fillblank", label:"Stage 3 — Write the Test Case",
    intro:"Complete this test case for the 'exceeds available stock' scenario.",
    cfg:{ bank:["an item with 3 units in stock is in the cart","an error message appears stating only 3 units are available, and quantity stays at 3"],
      sentence:["Precondition:","BLANK1",". Steps: attempt to increase the item's quantity to 4, then click Update. Expected Result:","BLANK2","."],
      answers:{BLANK1:"an item with 3 units in stock is in the cart", BLANK2:"an error message appears stating only 3 units are available, and quantity stays at 3"}}},
  { key:"decision2", label:"Stage 4 — Choose the Best Expected Result",
    intro:"Pick the expected result written with the right level of precision.",
    cfg:{ scenario:"Which expected result is written precisely enough to verify objectively?",
      options:[
        {label:"The cart handles it correctly.", correct:false, feedback:"Too vague — 'correctly' describes no observable outcome."},
        {label:"An error message states 'Only 3 units available' and the quantity field remains at 3.", correct:true, feedback:"Correct — specific, observable, and independently verifiable."},
        {label:"Something happens to prevent the issue.", correct:false, feedback:"This describes nothing concrete enough to verify."}
      ]}},
  { key:"sorting", label:"Stage 5 — Prepare Test Data",
    intro:"Sort this test data for the quantity field (item has 3 units in stock).",
    cfg:{ buckets:["Valid","Invalid","Boundary"],
      items:[
        {label:"Quantity = 2", bucket:0},
        {label:"Quantity = -1", bucket:1},
        {label:"Quantity = 3 (at max stock)", bucket:2},
        {label:"Quantity = 4 (one above stock)", bucket:1}
      ]}},
  { key:"decision3", label:"Stage 6 — Execute and Judge the Result",
    intro:"You execute your test case against the live NimbusCart cart.",
    cfg:{ scenario:"Actual result observed: after attempting to set quantity to 4 (stock is 3), the cart silently accepts quantity 4 with no error shown at all. What's the correct status?",
      options:[
        {label:"Pass — the cart didn't crash", correct:false, feedback:"Incorrect — not crashing isn't the same as matching the documented expected result."},
        {label:"Fail — actual result doesn't match the documented expected result", correct:true, feedback:"Correct. This is a real defect: stock limits aren't being enforced."},
        {label:"Not Executed — try again later", correct:false, feedback:"Incorrect — you already executed it and observed a clear, concrete result."}
      ]}},
  { key:"rtm", label:"Stage 7 — Build the Requirement Traceability Matrix",
    intro:"Link each requirement to the test case that verifies it.",
    cfg:{ pairs:[
      {reqId:"REQ-01", reqLabel:"Users can add an in-stock item to cart", tcId:"TC-03", tcLabel:"Verify adding an in-stock item succeeds"},
      {reqId:"REQ-02", reqLabel:"Cart subtotal updates when quantity changes", tcId:"TC-01", tcLabel:"Verify subtotal updates on quantity change"},
      {reqId:"REQ-03", reqLabel:"Quantity cannot exceed available stock", tcId:"TC-02", tcLabel:"Verify quantity is capped at available stock"}
    ]}}
];

return {
  lead: "Your third assignment as a QA OPS recruit. Learn to design testing itself — scenarios, test cases, test data, and traceability — like a working QA Engineer.",
  brief: "by the end of this module you'll be able to analyze requirements, write professional test scenarios and test cases, design effective test data, apply boundary value analysis and risk-based prioritization, build a Requirement Traceability Matrix, and execute and record results like a real QA Engineer.",
  outcomes: ["15 hands-on chapters, each with a unique interactive exercise","A full Mini QA Project practicing the entire pipeline solo","A realistic Final Boss mission testing NimbusCart's Shopping Cart end-to-end, including an RTM"],
  chapters: CHAPTERS,
  final: { title: "The NimbusCart Shopping Cart Assignment", stages: BOSS_STAGES,
    debrief: "You analyzed the requirement, wrote a scenario, a test case, and an expected result, prepared test data, executed and judged the result, and built a full Requirement Traceability Matrix — the complete pipeline, start to finish." }
};
});
