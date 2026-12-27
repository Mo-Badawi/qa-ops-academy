/* m14. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m14", function (h) {
const API_BASE = h.API_BASE;
const TEAM = [
  {id:"layla", name:"Layla Haddad", role:"Product Owner", initials:"LH"},
  {id:"marcus", name:"Marcus Webb", role:"Scrum Master", initials:"MW"},
  {id:"dana", name:"Dana Cruz", role:"Frontend Developer", initials:"DC"},
  {id:"omar", name:"Omar Nasser", role:"Backend Developer", initials:"ON"},
  {id:"priya", name:"Priya Shah", role:"Mobile Developer", initials:"PS"},
  {id:"chen", name:"Chen Wu", role:"DevOps Engineer", initials:"CW"},
  {id:"sofia", name:"Sofia Rossi", role:"UX Designer", initials:"SR"},
  {id:"tariq", name:"Tariq Khoury", role:"Security Engineer", initials:"TK"},
  {id:"nadia", name:"Nadia Farouk", role:"QA Manager", initials:"NF"}
];
function msgHTML(who, text){
  const person = TEAM.find(t=>t.id===who) || {initials:"?", name:who};
  return `<div class="msg-box"><div class="msg-avatar">${person.initials}</div><div class="msg-body"><div class="msg-from">${person.name} — ${person.role||""}</div><div class="msg-text">${text}</div></div></div>`;
}

const CHAPTERS = [
  {
    id:"c1", num:1, title:"Welcome to NimbusCart", eyebrow:"Onboarding",
    badge:"NimbusCart Intern",
    story:"You walk into the NimbusCart office for your first day. Thirteen modules got you here — now it's the real thing. <b>Nadia Farouk, QA Manager:</b> \u201cWelcome aboard. You're not a student anymore — you're on the team. Let's meet everyone.\u201d",
    objectives:["Meet the NimbusCart team","Understand your role as a Junior QA Engineer within it","Recognize how prior modules map to real team responsibilities"],
    explainHTML:`<p>You're joining a real, cross-functional team: a Product Owner who defines what to build, a Scrum Master who runs the process, developers across frontend/backend/mobile, a DevOps engineer, a UX designer, a Security engineer, and your manager, Nadia. Every skill from the earlier modules — manual testing, API/SQL validation, automation, mobile, performance, security, CI/CD — is what makes you useful to this specific team, today.</p>
    <div class="team-grid">${TEAM.map(t=>`<div class="team-card"><div class="role-icon">${t.initials}</div><div class="name">${t.name}</div><div class="role">${t.role}</div></div>`).join("")}</div>`,
    tip:"Spend your first real day learning who owns what — knowing whether a question belongs to Omar (backend) or Dana (frontend) saves everyone time later.",
    mistake:"Treating teammates as interchangeable — each role has a distinct perspective and distinct information you'll need at different points.",
    example:"When investigating a checkout bug, whether you talk to Omar (backend logic) or Dana (frontend rendering) first depends entirely on what you've already observed.",
    activity:{ type:"matching", instructions:"Click a teammate, then click the role they'd be most relevant to consult for a given concern.",
      pairs:[
        {term:"Omar Nasser", def:"Backend Developer — API and server-side logic questions"},
        {term:"Dana Cruz", def:"Frontend Developer — UI rendering and client-side behavior questions"},
        {term:"Chen Wu", def:"DevOps Engineer — CI/CD pipeline and deployment questions"},
        {term:"Tariq Khoury", def:"Security Engineer — vulnerability and hardening questions"}
      ]},
    quiz:[
      {q:"Why does it matter who you consult first about a bug?", opts:["The first person you ask becomes responsible for the bug","Different people know different things","Only the QA Manager can answer questions","Developers never have useful context"], correct:1, exp:"Directing questions to the right role is a real efficiency skill."},
      {q:"Which teammate would you consult about a CI pipeline failure?", opts:["Sofia (UX Designer)","Chen (DevOps Engineer)","Layla (Product Owner)","Priya (Mobile Developer)"], correct:1, exp:"DevOps ownership makes Chen the right first contact for pipeline issues."},
      {q:"It is your first day in a team. What makes you useful soonest?", opts:["Suggesting a new automation framework before lunch","Testing something small and reporting it clearly","Waiting until someone gives you a complete introduction","Reading all of the old test cases from beginning to end"], correct:1, exp:"A clear report shows how you think, and it teaches you the product at the same time."}
    ]
  },
  {
    id:"c2", num:2, title:"Sprint 1 — Planning: Requirement Analysis", eyebrow:"Sprint 1: Planning",
    badge:"Requirement Analyst",
    story:msgHTML("layla","\u201cThis sprint we're adding gift-wrapping to checkout. Customers pick a wrap style at checkout, one flat fee, applies to the whole order. Simple, right?\u201d"),
    objectives:["Analyze a real, slightly ambiguous requirement","Identify a genuine gap before test design begins","Ask the right clarifying question"],
    explainHTML:`<p>Layla's requirement sounds simple but leaves real questions unanswered: what happens to the fee if the customer removes an item after selecting gift wrap? Does the flat fee apply per order or per item? Good requirement analysis means finding these gaps BEFORE test cases get written around a wrong assumption.</p>`,
    tip:"A requirement that sounds simple in one sentence often hides real edge cases — the earlier these surface, the cheaper they are to resolve.",
    mistake:"Writing test cases immediately from a requirement's first reading, without questioning ambiguous edge cases first.",
    example:"This is the exact same requirement-analysis skill from the test design module, now applied under real sprint time pressure.",
    activity:{ type:"decision", instructions:"Decide the best clarifying question to ask Layla before test design begins.",
      scenario:"Given the requirement above, which question most effectively closes a real, testable gap?",
      options:[
        {label:"\"What color should the gift wrap icon be?\"", correct:false, feedback:"This is a real question, but it's a low-risk visual detail, not the kind of functional ambiguity that could break test design."},
        {label:"\"Is the flat fee applied once per order, or does it change if items are added or removed after selection?\"", correct:true, feedback:"Correct — this closes a real functional ambiguity that directly affects checkout logic and test design."},
        {label:"\"Can we skip testing this since it's a small feature?\"", correct:false, feedback:"Incorrect — feature size doesn't determine whether requirement ambiguity needs resolving."}
      ]},
    quiz:[
      {q:"Why question an ambiguous requirement before writing test cases?", opts:["Test cases can be written only by the person who asked first","Gaps are cheaper to fix early","Requirements are always complete as written","Only developers should question requirements"], correct:1, exp:"Early clarification avoids wasted test design effort."},
      {q:"The gift-wrap fee's behavior when items change after selection is an example of...", opts:["An irrelevant detail","A real functional edge case worth clarifying before test design","A visual design question only","Something QA shouldn't concern itself with"], correct:1, exp:"This is exactly the kind of functional ambiguity worth surfacing early."},
      {q:"\"Gift wrap costs $3.\" Which test idea comes from a gap in that sentence?", opts:["The gift wrap option is shown on the checkout page","Two items in one order: $3 or $6?","The price of the gift wrap is written with a dollar sign","The order total is larger after gift wrap was selected"], correct:1, exp:"The sentence does not say whether the fee is per item or per order. Ask before you write the case."}
    ]
  },
  {
    id:"c3", num:3, title:"Sprint 1 — Test Planning &amp; Estimation", eyebrow:"Sprint 1: Planning",
    badge:"Test Strategist",
    story:msgHTML("marcus","\u201cSprint planning poker starts in ten minutes. Give me a realistic testing plan for gift-wrap, not a wish list.\u201d"),
    objectives:["Build a realistic, prioritized test plan under time pressure","Sequence testing activities appropriately","Balance thoroughness against sprint time constraints"],
    explainHTML:`<p>A realistic sprint test plan prioritizes: functional correctness first, then edge cases (the ones surfaced in requirement analysis), then integration with checkout's existing flow, then a light regression pass on checkout overall — not an exhaustive test of the entire application for one small feature.</p>`,
    tip:"Scope your test plan to the actual size and risk of the change — a small feature addition needs focused testing plus light regression, not a full application re-test.",
    mistake:"Proposing an exhaustive test plan disconnected from the sprint's actual time budget, guaranteeing it won't be followed.",
    example:"This mirrors the Agile module's sprint-based test planning, now applied to a specific, real feature.",
    activity:{ type:"order", instructions:"Arrange this sprint's testing activities in the correct priority order.",
      items:["Test the core gift-wrap selection and fee calculation","Test the clarified edge case (items changing after selection)","Test gift-wrap's integration with the full checkout flow","Run a light regression pass on checkout overall"]},
    quiz:[
      {q:"Why not propose an exhaustive full-application test plan for one small feature?", opts:["A small feature can be tested only by the developer who built it","Nobody has time to carry it out","Small features never need real testing","Regression testing should never happen"], correct:1, exp:"Realistic scoping matters more than theoretical thoroughness."},
      {q:"Where should the previously-clarified edge case fall in the test plan?", opts:["It shouldn't be tested at all","After core functionality, since it's a real, now-understood risk","Before any other testing","It's irrelevant now that it's been discussed"], correct:1, exp:"A clarified edge case becomes a concrete, real test priority."},
      {q:"A light regression pass on checkout overall is included because...", opts:["It's unnecessary for a small feature","New checkout logic could affect existing checkout behavior, even for a small addition","Regression testing only applies to major releases","It replaces the need for new feature testing"], correct:1, exp:"Any checkout change carries some regression risk worth checking."}
    ]
  },
  {
    id:"c4", num:4, title:"Sprint 1 — Real API Validation", eyebrow:"Sprint 1: Execution",
    badge:"API Validator",
    story:msgHTML("omar","\u201cGift-wrap backend logic is done. Cart total should include the flat fee when a wrap style is selected. Give it a real test before I move on.\u201d"),
    objectives:["Validate real backend logic using a genuine request","Apply the API module's testing skills in a live sprint context","Confirm expected behavior against actual, current data"],
    explainHTML:`<p>Time to verify Omar's claim directly — not by trusting his word, but by sending a real request against NimbusCart's live backend and checking the real response, exactly as you did throughout the API module.</p>`,
    tip:"Always verify a developer's claim about backend behavior directly, even when you trust them completely — a quick, real check protects everyone.",
    mistake:"Marking a story 'tested' based only on a developer's description of what the code does, without ever sending a real request yourself.",
    example:"The API module's whole premise — never trust a claim about API behavior without a real request to confirm it — applies directly here.",
    activity:{ type:"postman", instructions:"Send a real request confirming NimbusCart's live backend responds correctly.",
      method:"GET", presetUrl:API_BASE+"/api/products?limit=5", presetHeaders:[], presetBody:"",
      assertions:[
        {label:"Status code is 200", check:(r)=> r.status===200},
        {label:"Response includes a real product data array", check:(r)=> r.json && Array.isArray(r.json.data)}
      ]},
    quiz:[
      {q:"Why send a real request instead of trusting Omar's description alone?", opts:["It's unnecessary since Omar is trustworthy","It shows what the API really does","It shows Omar that testers do not rely on other people's words","This wastes time with no real benefit"], correct:1, exp:"Direct verification is the core discipline from the API module."},
      {q:"A developer says the new endpoint rejects a negative quantity. What do you do?", opts:["Write in the report that the developer has tested it","Send -1 and look at the answer","Test it later, when the screen for it has been finished","Ask a second developer to confirm what the first one said"], correct:1, exp:"One request takes less time than a discussion, and gives you evidence."},
      {q:"Marking a story 'tested' without ever sending a real request is...", opts:["A best practice","A real risk — the claim was never actually verified","Always acceptable for trusted developers","Required by Agile process"], correct:1, exp:"Untested claims, however well-intentioned, remain unverified."}
    ]
  },
  {
    id:"c5", num:5, title:"Sprint 2 — Real Database Validation", eyebrow:"Sprint 2: Execution",
    badge:"Database Validator",
    story:msgHTML("omar","\u201cThe gift-wrap fee gets stored on the order record now, not just calculated on the fly. Can you confirm it's actually landing in the database correctly?\u201d"),
    objectives:["Validate stored data directly using real SQL","Apply the SQL module's database testing skills in a live sprint context","Confirm application-layer claims against real stored data"],
    explainHTML:`<p>A correct-looking API response doesn't guarantee the data was actually stored correctly — the SQL module's lesson. Query NimbusCart's real database directly to confirm.</p>`,
    tip:"Whenever a claim is 'it's stored correctly,' the fastest way to actually know is a direct SQL check, not trusting the application layer's word for it.",
    mistake:"Assuming a successful API response means the underlying data was stored exactly as expected, without ever directly querying to confirm.",
    example:"This is the SQL module's central lesson, applied to a real sprint feature under real time pressure.",
    activity:{ type:"sqllab", instructions:"Query NimbusCart's real database to confirm product data is stored correctly.",
      task:"Retrieve every column and row from the products table to confirm real stored data.",
      starter:"", hint:"SELECT * FROM products;",
      validate: async ({result})=>{
        if(result.error) return {ok:false, msg:"Query failed: "+result.message};
        if(!result.rows || result.rows.length < 1) return {ok:false, msg:"Expected real product rows back — check your query."};
        return {ok:true, msg:"Confirmed — real, live database data retrieved successfully."};
      }},
    quiz:[
      {q:"Why query the database directly instead of trusting a successful API response alone?", opts:["The API may have answered from a test server in another country","The data can be stored wrongly anyway","API responses are always wrong","Database queries replace the need for API testing"], correct:1, exp:"This is the SQL module's core lesson, directly applicable here."},
      {q:"The API says an order was created with a total of 48. Where do you confirm it?", opts:["In the confirmation message on the customer's screen","In the orders and order_items tables","In the log of the browser that sent the request","In the source code of the function that creates orders"], correct:1, exp:"The tables hold what was really saved. Add up the lines and compare them with the total."},
      {q:"A claim of 'it's stored correctly' is best confirmed by...", opts:["Trusting the claim as stated","A direct, real query against the actual database","Asking a different developer","Never actually necessary to confirm"], correct:1, exp:"Direct verification remains the reliable standard."}
    ]
  },
  {
    id:"c6", num:6, title:"Sprint 2 — Bug Triage", eyebrow:"Sprint 2: Defect Management",
    badge:"Triage Lead",
    story:msgHTML("nadia","\u201cThree new bugs came in from gift-wrap testing. Before standup, I need them properly triaged — severity and priority, not vibes.\u201d"),
    objectives:["Apply severity and priority classification under real sprint pressure","Distinguish severity (technical impact) from priority (business urgency)","Practice defensible, evidence-based triage decisions"],
    explainHTML:`<p>Bug 1: gift-wrap fee displays as $0.00 on the order confirmation email (but is charged correctly) — cosmetic, but customer-facing and confusing. Bug 2: selecting gift-wrap then removing all cart items crashes checkout with a 500 error — a real functional break. Bug 3: gift-wrap option text has a minor typo. Triage all three using the bug reporting module's severity/priority framework.</p>`,
    tip:"A crash (Bug 2) is both high severity AND high priority — it blocks a real user flow entirely, unlike a cosmetic display issue.",
    mistake:"Treating every customer-facing issue as automatically high priority, without separately assessing actual technical severity.",
    example:"This is the exact severity/priority framework from the bug reporting module, applied to three genuinely different real bugs in one sprint.",
    activity:{ type:"sorting", instructions:"Sort each bug into its correct severity/priority tier.",
      buckets:["Critical — Fix Immediately","Medium — Fix This Sprint","Low — Backlog"],
      items:[
        {label:"Checkout crashes with 500 error after removing all items with gift-wrap selected", bucket:0},
        {label:"Order confirmation email shows $0.00 for gift-wrap fee (charge itself is correct)", bucket:1},
        {label:"Minor typo in gift-wrap option text", bucket:2}
      ]},
    quiz:[
      {q:"Why is the checkout crash the highest priority of the three bugs?", opts:["It was found by a customer and not by a member of the team","It stops customers from buying","Crashes are always lowest priority","Priority is unrelated to severity"], correct:1, exp:"A checkout-blocking crash combines high severity and high priority."},
      {q:"The $0.00 display bug (correct charge, wrong display) is best classified as...", opts:["Critical, fix immediately","Medium","Critical, because anything about money is always Critical","Not a real bug at all"], correct:1, exp:"It's genuinely worth fixing without being release-blocking."},
      {q:"Severity and priority differ because...", opts:["One is chosen by developers, the other one only by customers","One is technical impact, one is urgency", "Priority is always higher than severity","Severity only applies to crashes"], correct:1, exp:"This distinction, from the bug reporting module, remains essential in real triage."}
    ]
  },
  {
    id:"c7", num:7, title:"Sprint 3 — Production Outage", eyebrow:"Sprint 3: Crisis",
    badge:"Incident Responder",
    story:msgHTML("chen","\u201cURGENT — checkout is returning errors for real customers right now. I need you investigating alongside me, not waiting for a ticket.\u201d"),
    objectives:["Respond appropriately to a live production incident","Apply a systematic investigation approach under real pressure","Distinguish investigation from panic"],
    explainHTML:`<p>A real production incident demands the same systematic approach as any investigation (the SQL module's lessons on bottleneck/root-cause investigation) — just under real time pressure. Check the obvious first: is the backend actually reachable right now?</p>`,
    tip:"Under incident pressure, resist the urge to guess — a 30-second real health check often narrows the problem space faster than any amount of speculation.",
    mistake:"Speculating about possible causes before checking the most basic, fastest-to-verify facts first (like whether the service is even reachable).",
    example:"This mirrors the CI/CD module's pipeline failure investigation lesson — read the real evidence first, don't guess.",
    activity:{ type:"postman", instructions:"Check whether NimbusCart's backend is actually reachable and healthy right now.",
      method:"GET", presetUrl:API_BASE+"/api/health", presetHeaders:[], presetBody:"",
      assertions:[
        {label:"Backend responds with status 200", check:(r)=> r.status===200},
        {label:"Response confirms the service is healthy", check:(r)=> r.json && r.json.status==="ok"}
      ]},
    quiz:[
      {q:"During a real production incident, what's the value of checking the most basic facts first?", opts:["No value — jump straight to complex theories","It quickly narrows the problem space, often faster than speculation", "Basic checks waste valuable time","Incidents should never be investigated systematically"], correct:1, exp:"Fast, basic checks are often the most efficient first step."},
      {q:"Totals are wrong for some orders only. What do you look for?", opts:["The developer who made the last change to the code","What the wrong orders have in common","A way to correct the totals before anyone notices them","The largest order, because it contains the most data"], correct:1, exp:"A shared property, such as a coupon or a date, points to the cause faster than reading all the code."},
      {q:"Panic-driven guessing during an incident tends to...", opts:["Speed up resolution reliably","Waste time","Save time when the team has a lot of experience","Replace the need for real checks"], correct:1, exp:"Systematic investigation remains faster and more reliable than guessing."}
    ]
  },
  {
    id:"c8", num:8, title:"Sprint 3 — Flaky Test or Real Bug?", eyebrow:"Sprint 3: Crisis",
    badge:"Automation Investigator",
    story:msgHTML("dana","\u201cThe checkout automation test has been failing intermittently all week. Everyone's assuming it's just flaky. Can you actually confirm that before we ignore it?\u201d"),
    objectives:["Apply the Selenium module's automation investigation discipline under pressure","Resist the temptation to dismiss a failure as 'just flaky' without evidence","Distinguish a genuine automation issue from a real application bug"],
    explainHTML:`<p>\u201cIt's probably just flaky\u201d is exactly the assumption the Selenium module warned against making without investigation. An intermittent failure could be a real, timing-dependent application bug (a race condition) just as easily as a genuinely flaky test.</p>`,
    tip:"An intermittent failure deserves the same investigation rigor as a consistent one — 'flaky' should be a conclusion you reach after looking, not a default assumption.",
    mistake:"Automatically dismissing intermittent failures as 'flaky automation' without ever confirming this is actually the case.",
    example:"This directly extends the Selenium module's Page Object Model and debugging lessons, and the CI/CD module's pipeline failure investigation lesson.",
    activity:{ type:"decision", instructions:"Decide the correct investigation approach for this intermittent failure.",
      scenario:"The checkout automation test fails roughly 1 in 5 runs, always at the same step (waiting for the order confirmation). What's the most rigorous next step?",
      options:[
        {label:"Assume it's flaky and disable the test to stop the noise", correct:false, feedback:"Incorrect — disabling it without investigation risks hiding a real, genuine timing-related application bug."},
        {label:"Investigate whether the wait strategy at that exact step is correctly implemented (explicit wait vs a flaky timing assumption), before concluding anything", correct:true, feedback:"Correct — this could be a genuine automation issue (bad wait strategy) OR a real application timing bug; investigation determines which."},
        {label:"Increase the test's retry count until it eventually passes", correct:false, feedback:"Incorrect — masking the failure with retries doesn't identify or resolve the actual root cause."}
      ]},
    quiz:[
      {q:"Why not immediately assume an intermittent failure is 'just flaky'?", opts:["The test may have been written by a developer who has left the team","It can be a real timing bug","Intermittent failures are never worth investigating","Flaky is always the correct default assumption"], correct:1, exp:"Investigation should determine the cause, not assumption."},
      {q:"Increasing retry count until a test eventually passes...", opts:["Identifies the real root cause","Masks the failure without ever identifying or resolving the actual cause","Is always the correct fix","Guarantees the underlying issue is resolved"], correct:1, exp:"Retries hide symptoms rather than addressing root causes."},
      {q:"A failure consistently occurring at the same step (waiting for confirmation) suggests investigating...", opts:["The test's wait strategy at that exact step","An unrelated part of the test entirely","Nothing — this pattern is meaningless","Only the CI infrastructure"], correct:0, exp:"The consistent failure location is a real, specific investigative lead."}
    ]
  },
  {
    id:"c9", num:9, title:"Sprint 3 — Security Finding Escalation", eyebrow:"Sprint 3: Crisis",
    badge:"Security Escalation Lead",
    story:msgHTML("tariq","\u201cRan a routine header check on production. Found something. I need a second set of eyes and a real decision on how urgent this actually is.\u201d"),
    objectives:["Apply the security module's triage skills to a live scenario","Assess real urgency correctly, neither over- nor under-reacting","Communicate a security concern appropriately"],
    explainHTML:`<p>Tariq found that production is missing the <code>X-Frame-Options</code> header — a real clickjacking risk (the security module), but not an active, in-progress breach. This needs prompt, correctly-prioritized escalation, not panic, and not dismissal either.</p>`,
    tip:"Security findings need calibrated urgency — treating every finding as an active five-alarm fire (when it isn't) erodes the team's ability to recognize genuinely critical ones later.",
    mistake:"Either dismissing a real security gap as unimportant, or treating every finding as maximum emergency regardless of actual exploitability and impact — both undermine good security triage.",
    example:"This is the security module's exact header-verification lesson, now requiring a real escalation decision under sprint pressure.",
    activity:{ type:"decision", instructions:"Decide the correct escalation approach for this real finding.",
      scenario:"A missing X-Frame-Options header (a real clickjacking risk, not an active exploit in progress) is found on production. What's the correct response?",
      options:[
        {label:"Treat it as a five-alarm emergency, paging the whole team immediately at any hour", correct:false, feedback:"Incorrect — this is a real, worth-fixing finding, but not an active in-progress breach; over-escalating erodes the team's ability to recognize genuinely critical incidents."},
        {label:"File it as a prioritized, high-value finding for prompt fixing this sprint, with clear evidence and correct urgency — not an emergency, but not backlog either", correct:true, feedback:"Correct — this reflects calibrated, professional security triage."},
        {label:"Dismiss it since headers are a minor detail", correct:false, feedback:"Incorrect — this is a real, known security risk category (the security module) that shouldn't be dismissed."}
      ]},
    quiz:[
      {q:"Why avoid treating every security finding as a maximum emergency?", opts:["The security team has to be paid for each emergency it handles","People stop reacting to real emergencies","Emergencies are always the correct response","Urgency doesn't matter for security findings"], correct:1, exp:"Calibrated urgency preserves the team's ability to respond appropriately to real crises."},
      {q:"A missing X-Frame-Options header represents a real risk of...", opts:["SQL injection","Clickjacking", "Password guessing","Slow response times"], correct:1, exp:"This connects directly to the security module's header lessons."},
      {q:"The correct response to this real, non-active-breach finding is...", opts:["Complete dismissal","Prompt, correctly-prioritized fixing this sprint, with clear evidence","Immediate all-hands emergency paging","Ignoring it until the next security audit, whenever that is"], correct:1, exp:"This reflects genuinely calibrated, professional triage."}
    ]
  },
  {
    id:"c10", num:10, title:"Sprint 4 — Real Performance Check", eyebrow:"Sprint 4: Full Coverage",
    badge:"Performance Verifier",
    story:msgHTML("layla","\u201cWe're expecting a traffic spike this weekend — a marketing push. Can you confirm checkout-adjacent endpoints can handle real concurrent load?\u201d"),
    objectives:["Run a real load test against a live endpoint under sprint pressure","Apply the performance module's load testing skills to a real business scenario","Interpret real measured results against a business need"],
    explainHTML:`<p>Time to run a genuine load test — real concurrent requests, real measured response times — against NimbusCart's live product search endpoint, directly answering Layla's real business question.</p>`,
    tip:"Connecting a technical check (load test) directly to the business question that motivated it (can we handle the marketing push?) makes your results immediately useful to non-technical stakeholders.",
    mistake:"Running a load test and reporting raw numbers without connecting them back to the actual business question that was asked.",
    example:"This reuses the performance module's real Load Lab, now answering a real, business-driven question instead of an abstract exercise.",
    activity:{ type:"loadlab", instructions:"Run a real load test to answer Layla's real business question about traffic readiness.",
      task:"Run a load test with at least 10 virtual users and confirm the p95 response time stays under 500ms with 0% errors.",
      targetPath:"/api/products?limit=10", method:"GET", minVUs:10,
      thresholds:{ p95:500, errorRatePct:0 }},
    quiz:[
      {q:"Why connect a load test's raw numbers back to the original business question?", opts:["Then the numbers can be rounded without anybody noticing","Then everyone understands what it means","Raw numbers are always sufficient on their own","Business context is irrelevant to performance testing"], correct:1, exp:"Framing results around the actual question asked maximizes their value."},
      {q:"Ten users wait 300 ms and forty users wait 4 seconds. How do you report that?", opts:["\"The average response time was between 300 ms and 4 s\"","\"Checkout slows down badly at 40 users\"","\"The load test was completed without any problems\"","\"The server should be replaced with a much larger one\""], correct:1, exp:"Say what happens, and at which load. The reader can compare that with the traffic they expect."},
      {q:"A p95 response time threshold of 500ms means...", opts:["The average must be exactly 500ms","95% of requests should be faster","95% of the users should be online at the same moment","Only the slowest request matters"], correct:1, exp:"This connects to the performance module's percentile metrics lesson."}
    ]
  },
  {
    id:"c11", num:11, title:"Sprint 4 — Mobile Regression Check", eyebrow:"Sprint 4: Full Coverage",
    badge:"Mobile Regression Tester",
    story:msgHTML("priya","\u201cGift-wrap shipped to mobile too. Before I move to the next ticket, can you confirm rotation doesn't break the checkout flow on mobile?\u201d"),
    objectives:["Apply the mobile module's testing skills to a real regression check","Verify rotation behavior specifically, a known Android risk pattern","Practice mobile-specific regression thinking"],
    explainHTML:`<p>Rotation-triggered state loss (the mobile module) remains one of the most common, easy-to-miss mobile regression patterns — exactly worth checking whenever checkout-adjacent mobile UI changes.</p>`,
    tip:"Whenever mobile checkout logic changes, a quick rotation check is cheap insurance against one of the most common Android regression patterns.",
    mistake:"Assuming a mobile feature that works correctly in portrait automatically also survives rotation without ever explicitly checking.",
    example:"This directly reuses the mobile module's virtual phone simulator and its exact rotation-state-loss lesson.",
    activity:{ type:"phonesim", instructions:"Type into the checkout field, then rotate the device and confirm the data survives.",
      task:"Type into the address field, then rotate the device, and confirm the text is still there afterward.",
      screenHTML:`<div class="app-mock"><div class="mock-card">Shipping Address</div><input type="text" id="address-field" placeholder="Type your address..." style="width:100%; padding:6px; font-size:13px; box-sizing:border-box;"></div>`,
      controls:["rotate"],
      requiredActions:["typed-address","rotate"],
      hint:"Type something into the address field first, then use the Rotate control."
    },
    quiz:[
      {q:"Rotation-triggered state loss is especially associated with which platform?", opts:["iOS exclusively","Android","Neither platform","iPadOS, because tablets are turned more often"], correct:1, exp:"This is a mobile module lesson about Android's activity lifecycle."},
      {q:"Why specifically check rotation after a checkout-adjacent mobile change?", opts:["It's unnecessary","It's a common, easy-to-miss regression pattern worth cheap, quick verification","Rotation never actually matters","Only new features need rotation testing, never changes"], correct:1, exp:"Quick, targeted regression checks are efficient risk management."},
      {q:"The user turns the phone during checkout and the address disappears. What do you report?", opts:["A design suggestion for the next version of the app","Data loss, with the exact steps","A user mistake, because the phone should be held still","A slow network, because the address had to load again"], correct:1, exp:"Losing what a customer typed is a defect. Name the device, the version, the screen and the moment you turned it."}
    ]
  },
  {
    id:"c12", num:12, title:"Sprint 4 — Regression Planning", eyebrow:"Sprint 4: Full Coverage",
    badge:"Regression Planner",
    story:msgHTML("nadia","\u201cWe're three sprints into gift-wrap-adjacent changes now. Before release, I need a real regression plan — not 'test everything again.'\u201d"),
    objectives:["Build a risk-based regression plan, not an exhaustive one","Sequence regression activities sensibly","Apply lessons from across the whole course to prioritize"],
    explainHTML:`<p>A real regression plan targets what's actually at risk given the sprint's changes — checkout flow, cart calculations, and the specific areas gift-wrap touched — rather than blindly re-testing the entire application.</p>`,
    tip:"Risk-based regression (informed by what actually changed) is both faster and more effective than exhaustive re-testing — you catch the real risks without wasting the sprint's remaining time.",
    mistake:"Defaulting to 'test everything again' as a regression strategy, which is both slower and not actually more effective at catching what's really at risk.",
    example:"This draws on the test design module's risk-based test design and the CI/CD module's regression-in-CI lessons together.",
    activity:{ type:"order", instructions:"Arrange this regression plan in the correct priority order.",
      items:["Re-verify gift-wrap's own core functionality one final time","Re-test checkout's cart total calculation with and without gift-wrap","Re-test the payment flow end-to-end","Run the existing automated regression suite for a broader safety net"]},
    quiz:[
      {q:"Why prefer risk-based regression over 'test everything again'?", opts:["Risk-based is always slower","It's faster and more effectively targets what's actually at risk from the real changes made","Exhaustive testing is always superior","There's no real difference between the two approaches"], correct:1, exp:"Focused regression is both efficient and effective."},
      {q:"What should a risk-based regression plan prioritize?", opts:["Random areas of the application","Areas actually touched or affected by the sprint's real changes","Only areas nobody has ever tested before","Only the newest feature, ignoring everything else"], correct:1, exp:"Risk should be grounded in what actually changed."},
      {q:"Running the existing automated regression suite provides...", opts:["No real value","A broader safety net beyond the specifically targeted manual checks","A replacement for all manual regression testing","Only cosmetic verification"], correct:1, exp:"Automation provides efficient, broad coverage as a complement to targeted checks."}
    ]
  },
  {
    id:"c13", num:13, title:"Sprint 5 — Real CI/CD Pipeline Run", eyebrow:"Sprint 5: Release",
    badge:"Pipeline Operator",
    story:msgHTML("chen","\u201cGift-wrap is code-complete across the board. Time to run it through the real pipeline before we talk about release.\u201d"),
    objectives:["Run a real, multi-stage CI/CD pipeline against the live backend","Apply the CI/CD module's pipeline skills to a real release scenario","Interpret an end-to-end pipeline result"],
    explainHTML:`<p>The full release pipeline — build, tests, quality gate — now runs for real against NimbusCart's live backend, exactly as it would before any real production release.</p>`,
    tip:"A pipeline result is only as trustworthy as the real checks behind it — you already know (the CI/CD module) which of these stages are genuinely verifying something live.",
    mistake:"Treating a passing pipeline as an automatic, unquestioned green light without understanding what was actually verified.",
    example:"This reuses the CI/CD module's real Pipeline Simulator, now run for this sprint's actual release candidate.",
    activity:{ type:"pipeline", instructions:"Run the release pipeline and review the real results before moving toward a release decision.",
      task:"Run the full pipeline at least once.",
      stages:[
        {key:"build", label:"Build", kind:"real"},
        {key:"unit", label:"Unit Tests", kind:"sim"},
        {key:"api", label:"API Tests", kind:"real"},
        {key:"db", label:"DB Validation", kind:"real"},
        {key:"security", label:"Security Checks", kind:"real"},
        {key:"gate", label:"Quality Gate", kind:"gate"}
      ]},
    quiz:[
      {q:"Why understand which pipeline stages are real vs simulated before trusting a pipeline result?", opts:["It doesn't matter, a green pipeline always means the same thing","A result is only as trustworthy as what was actually, genuinely verified behind it","Simulated stages are always more reliable","Real stages are never worth distinguishing"], correct:1, exp:"This is the CI/CD module's core honesty lesson, applied to a real decision now."},
      {q:"The pipeline is red one hour before the release. What do you do first?", opts:["Start it again until the result is green","Read which stage failed, and why","Release anyway, because it was green in the morning","Turn off the failing stage and create a ticket for later"], correct:1, exp:"The failing stage tells you whether this is the product, the test or the environment. Then you can decide."},
      {q:"A Quality Gate in this pipeline evaluates...", opts:["If the release date is still possible for the whole team","If all earlier stages passed","Only the UI's visual design","Only mobile-specific behavior"], correct:1, exp:"The gate is a real checkpoint based on real prior results."}
    ]
  },
  {
    id:"c14", num:14, title:"Sprint 5 — Sprint Review", eyebrow:"Sprint 5: Release",
    badge:"Sprint Presenter",
    story:msgHTML("marcus","\u201cSprint review is in five minutes. Give the team a clear, honest summary of gift-wrap's actual quality state — not just 'looks good.'\u201d"),
    objectives:["Communicate testing results clearly to a cross-functional team","Balance honesty about remaining risk with a clear overall assessment","Apply professional communication skills under real time pressure"],
    explainHTML:`<p>A good sprint review summary is specific and honest: what was verified (API, database, mobile rotation, performance, pipeline), what was found and resolved (three triaged bugs), and what — if anything — remains a known, accepted risk.</p>`,
    tip:"\u201cLooks good\u201d tells the team nothing useful — specificity about what was actually verified is what makes a sprint review summary genuinely valuable.",
    mistake:"Giving a vague, reassuring-sounding summary that doesn't actually convey what was tested, found, or still at risk.",
    example:"This draws on the same communication discipline from the bug reporting module's and the SQL module's report-writing lessons.",
    activity:{ type:"decision", instructions:"Decide the strongest sprint review summary.",
      scenario:"Which summary best reflects professional, specific, honest sprint communication?",
      options:[
        {label:"\"Gift-wrap looks good, no major issues.\"", correct:false, feedback:"Too vague — this doesn't convey what was actually verified or what, if anything, remains a risk."},
        {label:"\"Gift-wrap's API, database storage, mobile rotation behavior, and performance under load were all verified directly. Three bugs were found and triaged — the critical checkout crash is fixed and re-verified; two lower-priority issues remain tracked for next sprint.\"", correct:true, feedback:"Correct — specific, honest, and actionable for the whole team."},
        {label:"\"We didn't have time to test much, but it's probably fine.\"", correct:false, feedback:"Incorrect — this is honest about time constraints but provides no useful information about actual quality state."}
      ]},
    quiz:[
      {q:"Why is \"looks good, no major issues\" a weak sprint review summary?", opts:["It's actually a strong summary","It doesn't convey what was specifically verified or what remains a risk","Vague summaries are always preferred","Specificity is never valuable in status updates"], correct:1, exp:"Specific, evidence-based summaries are far more useful to the team."},
      {q:"A strong summary should include...", opts:["Only positive information","What was verified, what was found and resolved, and what (if anything) remains a known risk","Only negative information","Nothing specific, to avoid overwhelming the audience"], correct:1, exp:"Complete, honest, specific communication serves the whole team."},
      {q:"A manager asks \"Can we ship?\" Which answer helps most?", opts:["\"I ran 214 test cases, and the results are in the attached spreadsheet\"","\"Yes, except coupons: one open defect, and here is its impact\"","\"It is not really my decision, so you should ask the developers about it\"","\"Probably, everything looked fine to me when I tried it last week\""], correct:1, exp:"Answer the question first, then the risk, then the evidence."}
    ]
  },
  {
    id:"c15", num:15, title:"Sprint 5 — Retrospective", eyebrow:"Sprint 5: Release",
    badge:"Retrospective Contributor",
    story:msgHTML("marcus","\u201cLast thing before the release decision: what would you do differently, looking back across all five sprints?\u201d"),
    objectives:["Reflect meaningfully on the whole capstone experience so far","Identify a genuine, specific process improvement","Practice honest self- and process-assessment"],
    explainHTML:`<p>A good retrospective contribution is specific, not generic — 'communicate better' says nothing useful, but 'clarify the gift-wrap fee edge case with Layla before, not after, initial test design' is a concrete, applicable lesson from this exact sprint sequence.</p>`,
    tip:"The most valuable retrospective contributions point to a SPECIFIC moment or decision, not a vague general sentiment.",
    mistake:"Offering only generic, hard-to-act-on retrospective feedback like 'we should communicate better' with no specific example attached.",
    example:"Chapter 2's requirement ambiguity is exactly the kind of concrete, specific retrospective example worth raising.",
    activity:{ type:"decision", instructions:"Decide the strongest retrospective contribution.",
      scenario:"Which retrospective point is most genuinely useful to the team going forward?",
      options:[
        {label:"\"We should just try to be better at planning next time.\"", correct:false, feedback:"Too generic — this doesn't point to anything specific the team can actually act on."},
        {label:"\"The gift-wrap fee edge case (items changing after selection) should have been clarified with Layla during initial requirement analysis, not discovered later — let's build in an explicit edge-case check during planning going forward.\"", correct:true, feedback:"Correct — specific, grounded in a real example, and suggests an actionable process change."},
        {label:"\"Nothing needs to change, everything went perfectly.\"", correct:false, feedback:"Incorrect — genuine retrospectives should surface at least one real, honest improvement opportunity."}
      ]},
    quiz:[
      {q:"Why do specific retrospective points outperform generic ones?", opts:["Generic points are always more useful","The team can act on them","The team can finish the meeting in a much shorter time","Specificity is inappropriate in retrospectives"], correct:1, exp:"Concrete examples enable concrete process improvements."},
      {q:"A retrospective claiming 'everything went perfectly' is usually...", opts:["The ideal retrospective outcome","A missed chance to improve","A sign that the team should skip the next retrospective","Irrelevant to team growth"], correct:1, exp:"Honest reflection typically surfaces at least one real improvement area."},
      {q:"The gift-wrap edge case example (from Chapter 2) works well in a retrospective because it's...", opts:["It shows which person should have asked the question earlier","It is one real example to learn from","Unrelated to the sprint's actual work","Purely hypothetical"], correct:1, exp:"Concrete, real examples make retrospective lessons genuinely actionable."}
    ]
  },
  {
    id:"c16", num:16, title:"Preparing the Release Recommendation", eyebrow:"Sprint 5: Release",
    badge:"Release Advisor",
    story:msgHTML("nadia","\u201cLeadership meets in an hour. I need your honest read: is gift-wrap ready for production, or not? You have the evidence — use it.\u201d"),
    objectives:["Synthesize evidence from an entire sprint sequence into one clear recommendation","Apply evidence-based release decision-making","Prepare directly for the Final Master Challenge"],
    explainHTML:`<p>Across five sprints you've gathered real evidence: verified API and database behavior, triaged and resolved a critical bug, verified mobile rotation behavior, confirmed performance under real load, and run a real, passing CI/CD pipeline. This is exactly the evidence base a real release recommendation should be built on.</p>`,
    tip:"A strong release recommendation cites the SPECIFIC evidence behind it — this is your last practice round before the Final Master Challenge asks you to do exactly this, for real.",
    mistake:"Making a release recommendation based on general confidence or team morale rather than the specific, real evidence actually gathered.",
    example:"Every real check across this whole capstone — API, SQL, mobile, load, pipeline — feeds directly into this recommendation.",
    activity:{ type:"decision", instructions:"Decide the strongest, most evidence-based release recommendation.",
      scenario:"Given everything verified across this sprint sequence, which recommendation is best grounded in real evidence?",
      options:[
        {label:"\"I feel good about it, let's ship.\"", correct:false, feedback:"Too vague — this doesn't cite any of the real evidence actually gathered across the sprint sequence."},
        {label:"\"Recommend release: API and database behavior verified directly, the critical checkout crash was found, fixed, and re-verified, mobile rotation behavior confirmed, performance verified under real load, and the CI/CD pipeline passed cleanly.\"", correct:true, feedback:"Correct — this is a complete, specific, evidence-based recommendation."},
        {label:"\"Let's delay indefinitely just to be safe, regardless of what was actually verified.\"", correct:false, feedback:"Incorrect — indefinite delay without a specific, evidence-based concern isn't a defensible recommendation either."}
      ]},
    quiz:[
      {q:"A strong release recommendation should be grounded in...", opts:["General team confidence alone","Evidence from testing","The date that was promised to the customers","Leadership's mood that day"], correct:1, exp:"Evidence-based recommendations are the professional standard."},
      {q:"Which list is evidence for a release decision?", opts:["The number of meetings and the names of those who attended","Test results, open defects and known risks","The wishes of the customers and the plans for next year","The opinions of the people who worked on the product"], correct:1, exp:"Evidence is something another person can check. Opinions can explain it but not replace it."},
      {q:"One critical bug is fixed and one minor bug is open. What do you recommend?", opts:["Hold the release until there are no open bugs at all","Ship, and document the open bug", "Ship, and mention the open bug only if somebody asks","Let the customers vote on whether the bug is important"], correct:1, exp:"No release is free of bugs. What matters is that the remaining risk is known, small and written down."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"postman", label:"Stage 1 — Confirm the System Is Live",
    intro: msgHTML("nadia","\u201cBefore anything else — is the environment even up? Confirm it.\u201d"),
    cfg:{ method:"GET", presetUrl:API_BASE+"/api/health", presetHeaders:[], presetBody:"",
      assertions:[{label:"Backend responds 200 and healthy", check:(r)=> r.status===200 && r.json && r.json.status==="ok"}]}},
  { key:"decision", label:"Stage 2 — Requirement Change Mid-Sprint",
    intro: msgHTML("layla","\u201cLeadership wants gift-wrap to also support a personalized message, added THIS sprint. I know the timing is bad.\u201d"),
    cfg:{ scenario:"A significant scope addition arrives mid-sprint, close to the release date. What's the professional response?",
      options:[
        {label:"Silently absorb the new scope into existing testing time with no discussion", correct:false, feedback:"Incorrect — an unacknowledged scope increase risks silently under-testing everything, both old and new."},
        {label:"Flag the tradeoff explicitly: either extend the timeline, reduce scope elsewhere, or accept reduced test coverage for the new addition — and let the team decide with full information", correct:true, feedback:"Correct — surfacing the real tradeoff transparently lets the team make an informed decision."},
        {label:"Refuse to test the new addition at all", correct:false, feedback:"Incorrect — outright refusal isn't collaborative; surfacing the tradeoff is the professional response."}
      ]}},
  { key:"sqllab", label:"Stage 3 — Validate the New Personalized Message Field",
    intro: msgHTML("omar","\u201cAdded a message field to orders for the new requirement. Can you confirm it's actually there?\u201d"),
    cfg:{ task:"Confirm the orders table structure by retrieving real order data.",
      starter:"", hint:"SELECT * FROM orders;",
      validate: async ({result})=>{ if(result.error) return {ok:false, msg:"Query failed: "+result.message}; if(!result.rows) return {ok:false, msg:"Expected rows back."}; return {ok:true, msg:"Real orders data retrieved and confirmed."}; }}},
  { key:"decision", label:"Stage 4 — Payment Gateway Outage",
    intro: msgHTML("chen","\u201cThird-party payment gateway just went down. Checkout testing is blocked. What do we do with the rest of the sprint?\u201d"),
    cfg:{ scenario:"A third-party dependency outage blocks one specific area of testing. What's the best use of remaining time?",
      options:[
        {label:"Stop all testing entirely until the gateway is back", correct:false, feedback:"Incorrect — this wastes time that could go toward everything NOT dependent on the gateway."},
        {label:"Continue all other planned testing (gift-wrap logic, database, mobile, performance) and clearly flag payment-dependent testing as blocked, to resume once the dependency recovers", correct:true, feedback:"Correct — this makes the best use of available time while transparently tracking the real blocker."},
        {label:"Mark all payment-related tests as passed without actually running them, to keep the board looking clean", correct:false, feedback:"Incorrect — this misrepresents real testing status, a serious integrity issue."}
      ]}},
  { key:"loadlab", label:"Stage 5 — Confirm Performance Under Real Load",
    intro: msgHTML("layla","\u201cThe marketing push is confirmed for launch day. One more real check before I present to leadership.\u201d"),
    cfg:{ targetPath:"/api/products?limit=10", method:"GET", minVUs:10, thresholds:{ p95:600, errorRatePct:0 } }},
  { key:"phonesim", label:"Stage 6 — Final Mobile Regression",
    intro: msgHTML("priya","\u201cLast mobile check before release — rotation, one more time, on the final build.\u201d"),
    cfg:{ screenHTML:`<div class="app-mock" style="padding:14px;"><div class="mock-card" style="background:#fff;border:1px solid #d8d2bd;border-radius:5px;padding:8px 10px;margin-bottom:8px;">Shipping Address</div><input type="text" id="address-field" placeholder="Type your address..." style="width:100%; padding:6px; font-size:13px; box-sizing:border-box;"></div>`,
      controls:["rotate"], requiredActions:["typed-address","rotate"] } },
  { key:"pipeline", label:"Stage 7 — Run the Final Release Pipeline",
    intro: msgHTML("chen","\u201cThis is the real one — the release candidate. Run it.\u201d"),
    cfg:{ stages:[
      {key:"build", label:"Build", kind:"real"}, {key:"unit", label:"Unit Tests", kind:"sim"},
      {key:"api", label:"API Tests", kind:"real"}, {key:"db", label:"DB Validation", kind:"real"},
      {key:"ui", label:"UI Automation", kind:"sim"}, {key:"security", label:"Security Checks", kind:"real"},
      {key:"gate", label:"Quality Gate", kind:"gate"}
    ]}},
  { key:"decision", label:"Stage 8 — A Late Security Finding",
    intro: msgHTML("tariq","\u201cFound one more thing during final review. Not a blocker, but real. Your call on how to handle it.\u201d"),
    cfg:{ scenario:"A real but non-critical security finding surfaces during final release review, close to launch. What's the correct handling?",
      options:[
        {label:"Delay the entire release indefinitely over a non-critical finding", correct:false, feedback:"Incorrect — this is disproportionate to a genuinely non-critical finding."},
        {label:"Document the finding clearly, confirm it's genuinely non-blocking, and track it for prompt resolution in the very next release cycle — transparently, not hidden", correct:true, feedback:"Correct — proportionate response: real, tracked, and transparent, without unnecessarily blocking a ready release."},
        {label:"Ignore it entirely since it was found late", correct:false, feedback:"Incorrect — timing of discovery doesn't change whether a real finding deserves tracking."}
      ]}},
  { key:"decision", label:"Stage 9 — The Production Release Decision",
    intro: msgHTML("nadia","\u201cThis is it. Everything's in front of you. Do we ship gift-wrap to production, or not?\u201d"),
    cfg:{ scenario:"Given everything verified across this entire capstone — real API/DB checks, a resolved critical bug, mobile regression confirmed, performance verified under load, a passing pipeline, and one properly-tracked non-critical security finding — what's the correct release decision?",
      options:[
        {label:"Block release — the one open, non-critical finding is disqualifying regardless of its actual severity", correct:false, feedback:"Incorrect — a properly triaged, non-critical, tracked finding shouldn't block an otherwise well-verified release."},
        {label:"Approve release — every real verification stage passed, the critical issue found earlier was resolved and re-verified, and the one remaining finding is non-critical and properly tracked", correct:true, feedback:"Correct — this is a complete, well-evidenced, professional go decision."},
        {label:"Approve release without documenting any of the real work that was actually done to verify it", correct:false, feedback:"Incorrect — the decision should be documented with its real supporting evidence, not left unrecorded."}
      ]}},
  { key:"reportbuilder", label:"Stage 10 — Present to Leadership",
    intro: msgHTML("nadia","\u201cLast step. Leadership doesn't want jargon — they want a clear, confident, evidence-based summary. Give it to them.\u201d"),
    cfg:{
      scenario:"You're presenting the gift-wrap release readiness to NimbusCart leadership, drawing on everything verified across the full capstone.",
      fields:[
        {key:"title", label:"Presentation Title",
          options:[
            {text:"Testing update", tier:"weak", feedback:"Too vague for a leadership presentation."},
            {text:"Gift-wrap release status", tier:"ok", feedback:"Better, but doesn't convey the actual outcome or confidence level."},
            {text:"Gift-Wrap Release: Fully Verified and Recommended for Production", tier:"best", feedback:"Clear, confident, and states the actual recommendation upfront."}
          ]},
        {key:"evidence", label:"Supporting Evidence",
          options:[
            {text:"We tested it and it seems fine", tier:"weak", feedback:"No real detail — this wouldn't survive a leadership follow-up question."},
            {text:"We ran API and database tests, plus a pipeline check", tier:"ok", feedback:"Better, but omits mobile, performance, and the resolved critical bug — a real, valuable part of the story."},
            {text:"Real API and database behavior verified directly; a critical checkout crash found, fixed, and re-verified; mobile rotation behavior confirmed; performance verified under real concurrent load; a full CI/CD pipeline passed; one non-critical security finding properly tracked for next cycle", tier:"best", feedback:"Complete, specific, and exactly the kind of evidence leadership can act on confidently."}
          ]},
        {key:"recommendation", label:"Final Recommendation",
          options:[
            {text:"Not sure, need more time", tier:"weak", feedback:"After this much real verification, uncertainty isn't the right note to end on."},
            {text:"Probably ready", tier:"ok", feedback:"Too tentative given the actual strength of the evidence gathered."},
            {text:"Recommended for production release — fully verified across functional, database, mobile, performance, and pipeline dimensions, with all critical issues resolved", tier:"best", feedback:"Confident, complete, and fully earned by the real work behind it."}
          ]}
      ]
    }}
];

return {
  lead: "Your final assignment. You're not a recruit anymore — you've officially joined NimbusCart's QA team for a real, multi-sprint release: gift-wrapping at checkout.",
  brief: "work through five sprints with a full team, and face a Final Master Challenge where you decide — with real evidence — whether NimbusCart is ready to ship.",
  outcomes: ["16 sprint chapters integrating manual, API, SQL, mobile, performance, and CI/CD skills","A 10-stage Final Master Challenge — the biggest assessment in the whole course","A graduation screen with real, data-driven career statistics pulled from every module you've completed"],
  chapters: CHAPTERS,
  final: { title: "The Gift-Wrap Release — Final Master Challenge", stages: BOSS_STAGES,
    debrief: "You confirmed the live system, navigated a real requirement change, validated real data, handled a real third-party outage, verified real performance under load, ran a final mobile regression, executed the real release pipeline, triaged a late security finding, made the real release call, and presented it to leadership with real evidence. This is the complete job." }
};
});
