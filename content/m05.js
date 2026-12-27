/* m05. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m05", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Why Agile Exists", eyebrow:"Sector: Agile Foundations",
    badge:"Agile Recruit",
    story:"The Handler opens the Agile module. <b>\u201cEvery team you'll ever join runs some flavor of Agile. Time to understand why it won.\u201d</b>",
    objectives:["Understand the pain points that traditional heavyweight processes caused","Explain why Agile emerged as a response","Recognize what Agile actually optimizes for"],
    explainHTML:`
      <p>Before Agile, most software followed rigid, sequential processes: gather all requirements, design everything, build everything, then test everything at the end. Problems discovered late — often months in — were extremely expensive to fix, and by the time software shipped, business needs had often already changed.</p>
      <p>Agile emerged to optimize for <strong>fast feedback</strong> and <strong>adaptability</strong>: build in small increments, get real feedback constantly, and adjust course before a small problem becomes a massive, expensive one.</p>`,
    tip:"Agile isn't about moving fast recklessly — it's about shortening the feedback loop so mistakes get caught while they're still cheap.",
    mistake:"Assuming Agile just means 'no planning' or 'no documentation' — it actually means planning and documenting continuously, in smaller cycles, not all upfront.",
    example:"A team building a year-long project the old way might not show a customer anything until month 10 — by then, priorities may have already shifted.",
    activity:{ type:"sorting", instructions:"Sort each statement into Traditional Pain Point or Agile Benefit.",
      buckets:["Traditional Pain Point","Agile Benefit"],
      items:[
        {label:"Customer sees nothing until the very end of a long project", bucket:0},
        {label:"Small increments deliver working software every few weeks", bucket:1},
        {label:"Requirements are locked in at the very start and rarely revisited", bucket:0},
        {label:"Teams adapt plans based on constant real feedback", bucket:1},
        {label:"Problems discovered late are extremely costly to fix", bucket:0},
        {label:"Issues get caught early because feedback loops are short", bucket:1}
      ]},
    quiz:[
      {q:"What core problem did Agile emerge to solve?", opts:["Teams writing too much code","Problems were discovered late, at high cost","Teams could not agree on which programming language to use","Excessive automation"], correct:1, exp:"Agile shortens feedback loops so problems surface (and get fixed) while still cheap."},
      {q:"Agile primarily optimizes for...", opts:["Working without any plan at all","Fast feedback and adaptability","Eliminating all documentation","Skipping testing"], correct:1, exp:"Agile favors short, adaptive cycles over rigid, all-upfront planning."},
      {q:"Which is a myth about Agile?", opts:["It uses short iterative cycles","It welcomes changing requirements","It means no planning or documentation at all","It emphasizes working software and feedback"], correct:2, exp:"Agile still plans and documents — just continuously, in smaller increments, not all upfront."}
    ]
  },
  {
    id:"c2", num:2, title:"Waterfall vs Agile", eyebrow:"Sector: Agile Foundations",
    badge:"Model Comparator",
    story:"The Handler lays two timelines side by side. <b>\u201cSame goal, opposite shapes. Learn to spot which one you're in.\u201d</b>",
    objectives:["Compare Waterfall's sequential phases to Agile's iterative cycles","Identify which model fits which project context","Recognize hybrid approaches exist too"],
    explainHTML:`
      <p><strong>Waterfall</strong> moves through fixed sequential phases — requirements, design, build, test, deploy — each completed before the next begins. <strong>Agile</strong> repeats short cycles (Sprints), each delivering a working increment with built-in feedback.</p>
      <p>Waterfall can suit projects with truly fixed, well-understood requirements (some regulated hardware/safety systems). Most modern software, where requirements evolve, benefits from Agile's adaptability.</p>`,
    tip:"Neither model is universally 'better' — the right choice depends on how much the requirements are likely to change.",
    mistake:"Assuming Agile has zero structure just because it isn't Waterfall — Scrum, for example, has a very defined structure of its own.",
    example:"A team building a life-safety medical device with strict regulatory sign-offs might lean Waterfall; a team building a consumer app iterating on user feedback leans Agile.",
    activity:{ type:"cards", instructions:"Tag each statement as describing Waterfall or Agile, then check your work.", tags:["Waterfall","Agile"],
      items:[
        {label:"Each phase completes fully before the next begins", answer:"s1"},
        {label:"Work happens in short, repeating cycles called Sprints", answer:"s2"},
        {label:"Customer feedback typically arrives only at the very end", answer:"s1"},
        {label:"Working software is delivered incrementally, with regular feedback", answer:"s2"}
      ]},
    quiz:[
      {q:"Waterfall's defining characteristic is...", opts:["Short, repeating iterative cycles","Each phase finishes before the next begins","Requirements are reviewed again at the end of every iteration","Constant requirement changes"], correct:1, exp:"Waterfall is strictly sequential — phase by phase."},
      {q:"Agile is best suited to projects where...", opts:["Requirements are perfectly fixed and will never change","Requirements are likely to evolve and benefit from regular feedback","No planning is wanted at all","Regulatory sign-off happens only once, at the very end"], correct:1, exp:"Agile's adaptability shines when requirements evolve based on real feedback."},
      {q:"Does Agile have structure?", opts:["Yes, but only the daily meeting is defined and the rest is left open","Yes, frameworks define roles, events and artifacts","Only if a team chooses to add some","Structure is only found in Waterfall"], correct:1, exp:"Agile frameworks like Scrum are highly structured, just structured differently than Waterfall."}
    ]
  },
  {
    id:"c3", num:3, title:"The Agile Manifesto", eyebrow:"Sector: Agile Foundations",
    badge:"Manifesto Scholar",
    story:"The Handler: <b>\u201cFour values. Twelve principles. Memorize the spirit, not just the words.\u201d</b>",
    objectives:["Recall the four Agile values","Understand what each value emphasizes over its alternative","See how these values shape day-to-day team behavior"],
    explainHTML:`
      <p>The Agile Manifesto states four core values — each says the left side is valued <em>more</em>, not that the right side has zero value:</p>`,
    tip:"The Manifesto never says 'no processes, no tools, no documentation, no plans' — it says prioritize the left side when the two are in tension.",
    mistake:"Quoting 'individuals and interactions over processes and tools' to justify skipping useful process entirely — that's a misreading of the value.",
    example:"A team facing a tension between a rigid tool workflow and actually talking through a tricky bug chooses the conversation — that's the Manifesto in action.",
    activity:{ type:"flashcards", instructions:"Flip each card to see one of the four Agile values explained.",
      cards:[
        {front:"Individuals and interactions", back:"...over processes and tools. Real conversation solves problems tools alone can't."},
        {front:"Working software", back:"...over comprehensive documentation. Proof the software works matters more than exhaustive paperwork."},
        {front:"Customer collaboration", back:"...over contract negotiation. Ongoing partnership beats rigid upfront contracts."},
        {front:"Responding to change", back:"...over following a plan. Adapting to new information beats rigidly sticking to an old plan."}
      ]},
    quiz:[
      {q:"'Working software over comprehensive documentation' means...", opts:["Documentation should never be written","Proof the software actually works is valued more than exhaustive paperwork, though documentation still has value","Only demos matter, nothing else","Comprehensive documentation is required before any code is written"], correct:1, exp:"The value is a relative priority, not an absolute rejection of documentation."},
      {q:"The Agile values describe...", opts:["Absolute rules with zero exceptions","What to favor when two things are in tension","A complete replacement for all processes","Which documents and tools a team must remove before it starts"], correct:1, exp:"Each value states a preference, not an outright rejection of the other side."},
      {q:"'Responding to change over following a plan' emphasizes...", opts:["Accepting every request as soon as a stakeholder makes it","Adjusting when new information arrives","Ignoring the customer","Following the original plan no matter what"], correct:1, exp:"Plans still exist in Agile — they're just expected to adapt as new information arrives."}
    ]
  },
  {
    id:"c4", num:4, title:"Scrum Framework", eyebrow:"Sector: Scrum",
    badge:"Framework Navigator",
    story:"The Handler: <b>\u201cScrum is the most common way teams actually put Agile values into practice. Learn its shape.\u201d</b>",
    objectives:["Understand Scrum as a lightweight framework built on Agile values","See the Sprint as Scrum's central heartbeat","Preview Scrum's three pillars: Roles, Events, Artifacts"],
    explainHTML:`
      <p><strong>Scrum</strong> is a lightweight framework for delivering value iteratively. Everything in Scrum revolves around the <strong>Sprint</strong> — a fixed, short time-box (commonly 1\u20134 weeks) that repeats continuously. Scrum is built on three pillars: <strong>Roles</strong> (who does what), <strong>Events</strong> (structured touchpoints), and <strong>Artifacts</strong> (tracked work products) — each covered in the chapters ahead.</p>`,
    tip:"Everything in Scrum eventually connects back to the Sprint — when in doubt about where a concept fits, ask 'how does this relate to the Sprint cycle?'",
    mistake:"Treating Scrum as just 'Agile' generically — Scrum is one specific, well-defined framework for putting Agile values into practice, not a synonym for Agile itself.",
    example:"A 2-week Sprint at NimbusCart repeats continuously: plan it, work it, review it, reflect on it, then start the next one.",
    activity:{ type:"diagram", instructions:"Click through the Sprint cycle to see how it repeats.",
      nodes:[
        {label:"Product Backlog", detail:"The full, prioritized list of everything that could be built."},
        {label:"Sprint Planning", detail:"The team selects and commits to a slice of backlog work for this Sprint."},
        {label:"The Sprint", detail:"A fixed time-box (commonly 1-4 weeks) where the team builds and tests the committed work."},
        {label:"Sprint Review", detail:"The team demos completed work and gathers stakeholder feedback."},
        {label:"Sprint Retrospective", detail:"The team reflects on how they worked, and improves the process itself."},
        {label:"Next Sprint Begins", detail:"The cycle repeats, informed by the last Sprint's feedback and retrospective."}
      ]},
    quiz:[
      {q:"Scrum's central heartbeat is...", opts:["The annual planning meeting","The Sprint — a fixed, short, repeating time-box","The Product Backlog alone","A single one-time kickoff meeting"], correct:1, exp:"Everything in Scrum revolves around the repeating Sprint cycle."},
      {q:"Scrum's three pillars are...", opts:["Speed, Cost, Quality","Roles, Events, Artifacts","Design, Development, Testing","Planning, Building, Shipping"], correct:1, exp:"Scrum is structured around Roles, Events, and Artifacts."},
      {q:"Is 'Scrum' a synonym for 'Agile'?", opts:["No, Agile is a lighter version of Scrum meant for smaller teams","No, Scrum is one framework for Agile values","No — Scrum came before Agile","Yes, but only for small teams"], correct:1, exp:"Agile is a set of values/principles; Scrum is one specific framework implementing them."}
    ]
  },
  {
    id:"c5", num:5, title:"Scrum Roles", eyebrow:"Sector: Scrum",
    badge:"Role Specialist",
    story:"The Handler: <b>\u201cThree roles. Learn exactly what each one owns, so you know who to talk to.\u201d</b>",
    objectives:["Define the Product Owner, Scrum Master, and Developers","Know what each role owns and doesn't own","Understand where QA typically fits"],
    explainHTML:`
      <p>The <strong>Product Owner</strong> owns the Product Backlog and maximizes product value — deciding <em>what</em> gets built and in what order. The <strong>Scrum Master</strong> owns the process, coaching the team and removing blockers — they don't manage people. <strong>Developers</strong> (which typically includes QA Engineers) own turning backlog items into a working, tested Increment each Sprint.</p>`,
    tip:"QA typically sits within the Developers role in Scrum — testing isn't a separate phase handed off to a separate team, it's part of the whole team's shared work.",
    mistake:"Assuming the Scrum Master is the team's 'boss' — the role is a facilitator and blocker-remover, not a manager who assigns tasks.",
    example:"When a blocker comes up in Daily Scrum, it's the Scrum Master's job to help remove it — not to tell the Developers exactly how to do their work.",
    activity:{ type:"matching", instructions:"Click a role, then click its correct responsibility.",
      pairs:[
        {term:"Product Owner", def:"Owns the Product Backlog and maximizes value"},
        {term:"Scrum Master", def:"Coaches the team and removes blockers"},
        {term:"Developers", def:"Turn backlog items into a working, tested Increment"},
        {term:"QA Engineer (within Developers)", def:"Ensures quality throughout the Sprint, not just at the end"}
      ]},
    quiz:[
      {q:"Who decides what gets built and in what order?", opts:["The Scrum Master","The Product Owner","A separate QA manager","The customer directly, with no team involvement"], correct:1, exp:"The Product Owner owns the backlog and its priority order."},
      {q:"The Scrum Master's role is best described as...", opts:["The team's manager who assigns tasks","A facilitator who coaches the team and removes blockers","The person who writes all the code","The person who decides the product roadmap"], correct:1, exp:"Scrum Master facilitates and removes obstacles, without managing people directly."},
      {q:"Where does QA typically fit in Scrum?", opts:["As a completely separate team outside Scrum","Within the Developers role, as part of the whole team's shared work","QA doesn't exist in Scrum","Only the Scrum Master does QA work"], correct:1, exp:"QA Engineers are part of the cross-functional Developers group in Scrum."}
    ]
  },
  {
    id:"c6", num:6, title:"Scrum Events", eyebrow:"Sector: Scrum",
    badge:"Event Tracker",
    story:"The Handler: <b>\u201cFive touchpoints, every Sprint, like clockwork. Learn the shape before we go deep on each one.\u201d</b>",
    objectives:["Name all five Scrum events","Place them correctly across the Sprint timeline","Preview why each one matters to QA"],
    explainHTML:`
      <p>Scrum defines five events: <strong>the Sprint</strong> itself (the container for everything else), <strong>Sprint Planning</strong> (start), <strong>Daily Scrum</strong> (repeated daily), <strong>Sprint Review</strong> (end, external feedback), and <strong>Sprint Retrospective</strong> (end, internal process feedback).</p>`,
    tip:"Sprint Review looks outward (stakeholder feedback on the product); Sprint Retrospective looks inward (team feedback on how they worked) — don't mix them up.",
    mistake:"Treating Daily Scrum as a status report to a manager — it's actually a quick team sync to plan the next 24 hours and surface blockers.",
    example:"A 2-week Sprint: Planning on day 1, a Daily Scrum every morning, then Review and Retrospective back-to-back on the final day.",
    activity:{ type:"order", instructions:"Arrange these events in the order they occur across a single Sprint.",
      items:["Sprint Planning","Daily Scrum (repeated)","The Sprint (work happens)","Sprint Review","Sprint Retrospective"]},
    quiz:[
      {q:"Which event happens every single day of the Sprint?", opts:["Sprint Review","Sprint Retrospective","Daily Scrum","Sprint Planning"], correct:2, exp:"Daily Scrum is a short daily sync, repeated throughout the Sprint."},
      {q:"Sprint Review is mainly about...", opts:["The team reflecting on their own process","Demoing completed work and gathering external stakeholder feedback","Assigning next Sprint's tasks","Filing bug reports"], correct:1, exp:"Sprint Review looks outward, toward the product and stakeholders."},
      {q:"Sprint Retrospective is mainly about...", opts:["Demoing the product to customers","Improving how the team works together","Planning the next Sprint's backlog","Reviewing the finished product with stakeholders and users"], correct:1, exp:"Retrospective looks inward, at the team's own working process."}
    ]
  },
  {
    id:"c7", num:7, title:"Scrum Artifacts", eyebrow:"Sector: Scrum",
    badge:"Artifact Archivist",
    story:"The Handler: <b>\u201cThree tracked work products. Each answers a different question about where the work stands.\u201d</b>",
    objectives:["Define the Product Backlog","Define the Sprint Backlog","Define the Increment"],
    explainHTML:`
      <p>The <strong>Product Backlog</strong> is the full, ordered list of everything that could ever be built for the product. The <strong>Sprint Backlog</strong> is the slice of that list the team committed to for the current Sprint, plus their plan to deliver it. The <strong>Increment</strong> is the actual, working, tested product resulting from the Sprint — it must meet the team's Definition of Done.</p>`,
    tip:"The Increment must always be in a usable, tested state — even if the team chooses not to release it externally yet.",
    mistake:"Confusing the Product Backlog (the whole, ever-growing wishlist) with the Sprint Backlog (this Sprint's small, committed slice of it).",
    example:"NimbusCart's Product Backlog has hundreds of ideas; this Sprint's Backlog is the dozen items the team actually committed to build and test this cycle.",
    activity:{ type:"matching", instructions:"Click an artifact, then click its correct definition.",
      pairs:[
        {term:"Product Backlog", def:"The full, ordered list of everything that could be built"},
        {term:"Sprint Backlog", def:"This Sprint's committed slice, plus the plan to deliver it"},
        {term:"Increment", def:"The working, tested product resulting from the Sprint"}
      ]},
    quiz:[
      {q:"The Product Backlog is...", opts:["Only this Sprint's committed work","The ordered list of all possible work","A synonym for the Increment","The list of defects that were left open by earlier Sprints"], correct:1, exp:"Product Backlog is the complete, ever-evolving wishlist for the product."},
      {q:"The Increment must always be...", opts:["Released to customers immediately, no exceptions","In a usable, tested state, meeting the Definition of Done","Only a design mockup","Documentation only, no working code"], correct:1, exp:"The Increment is real, working, tested software — release timing is a separate decision."},
      {q:"The Sprint Backlog differs from the Product Backlog because it's...", opts:["Exactly the same thing","The items chosen for this Sprint, with a plan","Only used by the Product Owner","A copy of the Product Backlog that also has estimates in hours"], correct:1, exp:"Sprint Backlog is the focused, committed subset for the current cycle."}
    ]
  },
  {
    id:"c8", num:8, title:"User Stories (Agile Deep Dive)", eyebrow:"Sector: Requirements in Agile",
    badge:"Story Craftsman",
    story:"The Handler: <b>\u201cYou've written these before. Now let's make sure they're actually good ones.\u201d</b>",
    objectives:["Recall the As a/I want/So that format in an Agile context","Apply the INVEST criteria to judge story quality","Understand story splitting for large stories"],
    explainHTML:`
      <p>A well-formed Agile user story should be <strong>INVEST</strong>: <strong>I</strong>ndependent, <strong>N</strong>egotiable, <strong>V</strong>aluable, <strong>E</strong>stimable, <strong>S</strong>mall, <strong>T</strong>estable. A story too large to estimate or complete within a Sprint should be <strong>split</strong> into smaller, still-valuable stories.</p>`,
    tip:"If a story can't be estimated with any confidence, it's usually a sign the story is too big or too vague — split it or clarify it before committing.",
    mistake:"Committing to a story in Sprint Planning that's clearly too large to realistically finish in one Sprint, instead of splitting it first.",
    example:"\u201cAs a shopper, I want a full checkout redesign\u201d is too big. Split into smaller stories: \u201cAs a shopper, I want to see a cart summary before payment\u201d is Sprint-sized.",
    activity:{ type:"fillblank", instructions:"Complete this INVEST-compliant NimbusCart user story using the word bank.",
      bank:["returning shopper","see my saved payment methods at checkout","complete my purchase faster next time"],
      sentence:["As a","BLANK1",", I want to","BLANK2",", so that I can","BLANK3","."],
      answers:{BLANK1:"returning shopper", BLANK2:"see my saved payment methods at checkout", BLANK3:"complete my purchase faster next time"}},
    quiz:[
      {q:"In INVEST, the 'S' stands for...", opts:["Specific","Small","Scheduled","Simple"], correct:1, exp:"Small means the story fits comfortably within a single Sprint."},
      {q:"Why split a large story into smaller ones?", opts:["To make it harder to estimate","So each part delivers value within one Sprint","So that every developer on the team gets the same number of tasks","To hide scope from the Product Owner"], correct:1, exp:"Splitting keeps stories Sprint-sized while preserving value in each piece."},
      {q:"'Testable' in INVEST means...", opts:["The story can be verified against a clear pass/fail condition","The story must include automated tests","Only QA can read the story","The story has no acceptance criteria"], correct:0, exp:"Testable means there's a clear way to confirm the story is done correctly."}
    ]
  },
  {
    id:"c9", num:9, title:"Acceptance Criteria (Agile Deep Dive)", eyebrow:"Sector: Requirements in Agile",
    badge:"Criteria Craftsman",
    story:"The Handler: <b>\u201cA story tells you the goal. Acceptance criteria tell you exactly when you've hit it.\u201d</b>",
    objectives:["Reinforce Given/When/Then structure in an Agile context","Write acceptance criteria collaboratively with the Product Owner","Use acceptance criteria to seed test cases"],
    explainHTML:`
      <p>In Agile teams, acceptance criteria are usually written collaboratively — Product Owner, Developers, and QA together — during backlog refinement, before the story ever reaches Sprint Planning.</p>`,
    tip:"If a story arrives at Sprint Planning with no acceptance criteria, that's a signal it isn't actually ready to be pulled into the Sprint yet.",
    mistake:"Writing acceptance criteria alone, after the fact, instead of collaborating with the Product Owner and team during refinement — leading to mismatched expectations.",
    example:"\u201cGiven a shopper has items in their cart, when they apply a valid discount code, then the total updates and a confirmation message appears\u201d is clear and collaboratively agreed.",
    activity:{ type:"decision", instructions:"Choose the best-written acceptance criterion for this story.",
      scenario:"Story: 'As a shopper, I want to remove an item from my cart.' Which acceptance criterion is clearest?",
      options:[
        {label:"The remove feature should work well.", correct:false, feedback:"Too vague — 'work well' isn't testable."},
        {label:"Given an item is in the cart, when the shopper clicks Remove, then the item disappears and the subtotal updates accordingly.", correct:true, feedback:"Correct — clear context, action, and measurable expected result."},
        {label:"Shoppers should be happy with the cart.", correct:false, feedback:"This describes a feeling, not an observable, testable outcome."}
      ]},
    quiz:[
      {q:"Acceptance criteria in Agile are best written...", opts:["Alone, by QA, after the story is already coded","Collaboratively, with the Product Owner and team, during refinement","Only by the Scrum Master","Never — Agile doesn't use acceptance criteria"], correct:1, exp:"Collaborative authoring during refinement keeps expectations aligned early."},
      {q:"A story with no acceptance criteria at Sprint Planning suggests...", opts:["It's perfectly fine to commit to it anyway","It likely isn't actually ready to be pulled into the Sprint yet","It should be assigned the highest priority","It needs more story points, nothing else"], correct:1, exp:"Missing acceptance criteria is a Definition of Ready red flag."},
      {q:"Acceptance criteria are useful because they...", opts:["Replace the need for a Product Backlog","Directly seed the first test cases for the story","Are only relevant to designers","Have no relationship to testing"], correct:1, exp:"Acceptance criteria give testers a direct, agreed-upon basis for test cases."}
    ]
  },
  {
    id:"c10", num:10, title:"Definition of Ready & Definition of Done", eyebrow:"Sector: Quality Gates",
    badge:"Gatekeeper",
    story:"The Handler: <b>\u201cTwo checklists. One decides what enters a Sprint. The other decides what leaves it.\u201d</b>",
    objectives:["Define Definition of Ready (DoR)","Define Definition of Done (DoD)","Distinguish which gate each checklist controls"],
    explainHTML:`
      <p>The <strong>Definition of Ready</strong> is the checklist a story must pass before it's pulled into a Sprint (clear acceptance criteria, estimated, small enough, dependencies identified). The <strong>Definition of Done</strong> is the checklist a story must pass before it's considered complete (coded, tested, reviewed, documented, deployed to the right environment).</p>`,
    tip:"DoD should include real QA criteria — 'code complete' alone is not the same as 'done'; testing and verification belong in the checklist too.",
    mistake:"Treating 'the code is written' as equivalent to 'the story is Done' — without testing and verification, it isn't actually Done.",
    example:"A story that's coded but has zero test coverage and no QA sign-off fails the Definition of Done, even if the developer considers their part finished.",
    activity:{ type:"sorting", instructions:"Sort each checklist item into Definition of Ready (before the Sprint) or Definition of Done (before completion).",
      buckets:["Definition of Ready","Definition of Done"],
      items:[
        {label:"Acceptance criteria are clearly written and agreed", bucket:0},
        {label:"Code has been tested and QA has signed off", bucket:1},
        {label:"The story is small enough to fit in one Sprint", bucket:0},
        {label:"The feature has been code-reviewed and merged", bucket:1},
        {label:"Dependencies on other teams are identified", bucket:0},
        {label:"Documentation is updated for the new feature", bucket:1}
      ]},
    quiz:[
      {q:"Definition of Ready controls...", opts:["What leaves the Sprint as complete","What can be pulled into a Sprint in the first place","Only bug severity","Only the Sprint Review agenda"], correct:1, exp:"DoR is the entry gate into a Sprint."},
      {q:"Definition of Done should include...", opts:["Only 'the code is written'","Real QA/testing criteria, not just code completion","Only the developer's personal opinion","Nothing related to testing"], correct:1, exp:"A proper DoD requires verification, not just code completion."},
      {q:"A story that's coded but completely untested...", opts:["Meets the Definition of Done","Does not meet the Definition of Done", "Automatically meets the Definition of Ready instead","Is irrelevant to either definition"], correct:1, exp:"Without testing/verification, the story isn't actually Done."}
    ]
  },
  {
    id:"c11", num:11, title:"Sprint Planning", eyebrow:"Sector: Scrum Events",
    badge:"Planning Participant",
    story:"The Handler: <b>\u201cThis is where the Sprint gets its shape. QA has real input here — use it.\u201d</b>",
    objectives:["Understand the purpose of Sprint Planning","Know how work is selected based on value and effort","Recognize QA's role in shaping realistic Sprint commitments"],
    explainHTML:`
      <p>In Sprint Planning, the team selects Product Backlog items to pull into the Sprint, weighing <strong>value</strong> (how much it matters) against <strong>effort</strong> (how much work it takes, including testing effort). QA should speak up here — if a story needs significant test setup or carries high risk, that effort belongs in the conversation.</p>`,
    tip:"Testing effort is real effort — QA should never be a silent afterthought during Sprint Planning's capacity discussion.",
    mistake:"Planning a Sprint based only on development effort, then discovering there's no realistic time left for proper testing before the Sprint ends.",
    example:"A high-value story with heavy testing needs (many edge cases, cross-browser checks) might get split or paired with lighter work to keep the Sprint realistic.",
    activity:{ type:"quadrant", instructions:"Put each candidate backlog item into the correct Value \u00d7 Effort quadrant to help decide what belongs in this Sprint.",
      quadrants:["High Value / Low Effort","High Value / High Effort","Low Value / Low Effort","Low Value / High Effort"],
      items:[
        {label:"Fix a checkout bug affecting many users (quick fix)", quadrant:0},
        {label:"Full search engine redesign (major win, big lift)", quadrant:1},
        {label:"Minor label wording tweak on a rarely-used page", quadrant:2},
        {label:"Rebuild an obscure legacy report nobody requested", quadrant:3},
        {label:"Add a small but well-requested wishlist quantity indicator", quadrant:0},
        {label:"Migrate the entire payment provider (large, important)", quadrant:1}
      ]},
    quiz:[
      {q:"Sprint Planning weighs backlog items by...", opts:["Alphabetical order only","Value against effort, including testing effort","Only the loudest stakeholder's opinion","Random selection"], correct:1, exp:"Value vs effort (including QA effort) guides what's realistic to commit to."},
      {q:"Why should QA speak up during Sprint Planning?", opts:["QA has no relevant input at this stage","Testing effort affects what the team can commit to","QA has to approve the plan before the Sprint is allowed to begin","Sprint Planning doesn't involve QA at all"], correct:1, exp:"Ignoring testing effort risks an unrealistic, undeliverable Sprint plan."},
      {q:"A high-value, high-effort item like a payment provider migration is...", opts:["Automatically rejected","Worth doing, with its size planned for", "Best split between two teams that work in separate Sprints","Always low priority"], correct:1, exp:"High value can justify high effort, as long as the team plans for it realistically."}
    ]
  },
  {
    id:"c12", num:12, title:"Daily Scrum", eyebrow:"Sector: Scrum Events",
    badge:"Standup Regular",
    story:"The Handler: <b>\u201cFifteen minutes, every day. Say what matters, skip the rest, and never hide a blocker.\u201d</b>",
    objectives:["Understand the purpose of Daily Scrum","Give a focused, useful update","Report blockers clearly and promptly"],
    explainHTML:`
      <p>Daily Scrum is a short (commonly 15-minute) sync for the team to plan the next 24 hours and surface anything blocking progress. It is <strong>not</strong> a status report to a manager — it's the team coordinating with itself.</p>`,
    tip:"A useful Daily Scrum update is short, specific, and always surfaces blockers immediately — don't quietly sit on one hoping it resolves itself.",
    mistake:"Turning Daily Scrum into a long, detailed status report aimed at impressing a manager, rather than a quick, useful team sync.",
    example:"\u201cI finished testing the cart update yesterday, today I'm testing checkout, and I'm blocked because the staging environment is down\u201d is a clear, useful update.",
    activity:{ type:"decision", instructions:"Choose the best way to report a real blocker during Daily Scrum.",
      scenario:"You're blocked because the staging environment has been down since yesterday, and you can't execute today's planned testing.",
      options:[
        {label:"Say nothing today and hope it's fixed by tomorrow", correct:false, feedback:"Silently sitting on a blocker delays the whole team getting help."},
        {label:"Clearly state you're blocked by the staging environment being down, and that you need help getting it restored", correct:true, feedback:"Correct — clear, immediate, and actionable for the team/Scrum Master to help resolve."},
        {label:"Give a long explanation of every test case you were going to run today", correct:false, feedback:"Too much detail for a 15-minute sync — state the blocker concisely instead."}
      ]},
    quiz:[
      {q:"Daily Scrum's real purpose is...", opts:["A formal status report to a manager","Plan the next 24 hours and surface blockers","Report progress to the Scrum Master, who then updates the plan","A retrospective on the whole Sprint"], correct:1, exp:"It's the team coordinating with itself, not reporting up a hierarchy."},
      {q:"How should a blocker be handled in Daily Scrum?", opts:["Kept quiet until it resolves itself","Stated clearly and immediately so the team can help","Only mentioned in Sprint Review","Emailed privately to the Product Owner instead"], correct:1, exp:"Immediate, clear surfacing lets the team act on it right away."},
      {q:"A good Daily Scrum update is...", opts:["Long and highly detailed","Short, specific, and focused on progress and blockers","Only about what you plan to do next week","Optional if you're busy"], correct:1, exp:"Concise, relevant updates keep the sync fast and useful for everyone."}
    ]
  },
  {
    id:"c13", num:13, title:"Sprint Review", eyebrow:"Sector: Scrum Events",
    badge:"Review Presenter",
    story:"The Handler: <b>\u201cStakeholders are watching. This is where QA's work becomes visible to people outside the team.\u201d</b>",
    objectives:["Understand the purpose of Sprint Review","Know what QA should contribute during the demo","Present testing results professionally"],
    explainHTML:`
      <p>Sprint Review is where the team demos the Increment to stakeholders and gathers feedback. QA's role includes confirming what was actually tested, being transparent about known issues, and helping stakeholders understand real product quality — not just a polished, cherry-picked demo.</p>`,
    tip:"Being upfront about known issues or untested edge cases during Sprint Review builds trust — hiding them erodes it the moment they're discovered later.",
    mistake:"Only showing the happy path during a demo and staying silent about known issues, giving stakeholders a falsely rosy picture of quality.",
    example:"A QA engineer notes during Sprint Review: \u201cThis flow is fully tested and verified; this edge case around international addresses is still open and tracked as a known issue.\u201d",
    activity:{ type:"cards", instructions:"Tag each Sprint Review behavior as Good QA Contribution or Not Appropriate, then check your work.", tags:["Good QA Contribution","Not Appropriate"],
      items:[
        {label:"Clearly stating which parts were tested and verified", answer:"s1"},
        {label:"Hiding a known bug so the demo looks perfect", answer:"s2"},
        {label:"Disclosing an open edge case still being investigated", answer:"s1"},
        {label:"Claiming everything is 'basically done' without specifics", answer:"s2"}
      ]},
    quiz:[
      {q:"Sprint Review's purpose is to...", opts:["Assign blame for missed work","Demo the Increment and gather stakeholder feedback","Plan next Sprint's backlog in detail","Replace the need for testing"], correct:1, exp:"It's a feedback-gathering demo, focused outward on the product."},
      {q:"QA's contribution to Sprint Review should include...", opts:["Only silence — QA doesn't participate","Transparency about what was tested and what known issues remain","Hiding all bugs to make the demo look perfect","Only discussing future Sprint plans"], correct:1, exp:"Honest transparency about testing coverage builds stakeholder trust."},
      {q:"Why is hiding known issues during a demo harmful?", opts:["It isn't harmful at all","Trust is lost when stakeholders find out later","It speeds up the Sprint Review","The Sprint must be cancelled when an issue is found after the demo"], correct:1, exp:"A falsely rosy picture damages trust when reality surfaces later."}
    ]
  },
  {
    id:"c14", num:14, title:"Sprint Retrospective", eyebrow:"Sector: Scrum Events",
    badge:"Retrospective Contributor",
    story:"The Handler: <b>\u201cThe team looks in the mirror. This is where QA helps the whole process get better, not just the product.\u201d</b>",
    objectives:["Understand the purpose of Sprint Retrospective","Contribute constructive, specific feedback","Use a Start/Stop/Continue framework"],
    explainHTML:`
      <p>Sprint Retrospective is where the team reflects on <em>how</em> they worked, not <em>what</em> they built. A common simple framework: what should we <strong>Start</strong> doing, <strong>Stop</strong> doing, and <strong>Continue</strong> doing.</p>`,
    tip:"Retrospective feedback lands best when it's specific and about the process, not a vague complaint or a personal attack on a teammate.",
    mistake:"Staying silent in Retrospective even when you have real, useful feedback — silence means the same process problems keep recurring, Sprint after Sprint.",
    example:"\u201cWe should Start writing acceptance criteria during refinement instead of during the Sprint itself\u201d is specific, actionable retrospective feedback.",
    activity:{ type:"sorting", instructions:"Sort each piece of feedback into Start, Stop, or Continue.",
      buckets:["Start","Stop","Continue"],
      items:[
        {label:"Start writing acceptance criteria during refinement, not mid-Sprint", bucket:0},
        {label:"Stop committing to stories that haven't met the Definition of Ready", bucket:1},
        {label:"Continue holding focused, on-time Daily Scrums", bucket:2},
        {label:"Stop skipping test environment checks before Sprint start", bucket:1},
        {label:"Start involving QA earlier in Sprint Planning discussions", bucket:0},
        {label:"Continue pairing developers and testers on complex stories", bucket:2}
      ]},
    quiz:[
      {q:"Sprint Retrospective focuses on...", opts:["What was built","How the team worked, and how to improve the process","Stakeholder feedback on the product","Assigning next Sprint's story points"], correct:1, exp:"Retrospective looks inward at the team's own working process."},
      {q:"Effective retrospective feedback is...", opts:["Detailed enough to show who caused each delay","Specific and about the process","Best kept private and never shared","Only about things that went wrong"], correct:1, exp:"Specific, actionable, process-focused feedback drives real improvement."},
      {q:"Why speak up in Retrospective even with minor feedback?", opts:["The Scrum Master must record a comment from each person","Silence lets the same problems return","Retrospective doesn't matter","Only the Scrum Master should talk"], correct:1, exp:"Unvoiced issues tend to repeat Sprint after Sprint."}
    ]
  },
  {
    id:"c15", num:15, title:"Introduction to Jira", eyebrow:"Sector: Tooling",
    badge:"Jira Initiate",
    story:"The Handler: <b>\u201cEvery Scrum concept you just learned lives inside a tool. Meet Jira.\u201d</b>",
    objectives:["Understand what Jira is used for","See how Jira maps to Scrum concepts","Bust common myths about Jira"],
    explainHTML:`
      <p><strong>Jira</strong> is an issue-tracking tool most Agile teams use to manage backlogs, Sprints, and individual work items (issues). Concepts you already know map directly: the Product Backlog is a list of issues, a Sprint is a time-boxed collection of issues, and a Sprint Board visualizes issue status.</p>`,
    tip:"Jira is a tool that supports Scrum — the framework and mindset come first, the tool just makes tracking it easier at scale.",
    mistake:"Believing that using Jira automatically makes a team 'Agile' — the tool doesn't create good practices by itself; the team's actual behavior does.",
    example:"A team can use Jira perfectly and still not really be Agile if they never actually inspect and adapt based on feedback — the tool alone isn't the point.",
    activity:{ type:"reqreview", instructions:"Click the parts of this paragraph about Jira that are actually myths, not facts.",
      segments:[
        {text:"Jira is a tool many Agile teams use to track backlogs, Sprints, and individual work items. ", flag:false},
        {text:"Using Jira automatically makes a team Agile", flag:true},
        {text:". Jira concepts map to Scrum concepts you already know, like backlogs and Sprints. ", flag:false},
        {text:"Jira replaces the need for a Scrum Master entirely", flag:true},
        {text:".", flag:false}
      ]},
    quiz:[
      {q:"Jira is best described as...", opts:["A replacement for the Scrum framework itself","A tool that helps teams track backlogs, Sprints, and issues","A programming language","A testing framework"], correct:1, exp:"Jira is tooling that supports tracking, not a framework replacement."},
      {q:"Does using Jira automatically make a team 'Agile'?", opts:["Yes, automatically","No — actual team behavior and mindset matter more than the tool alone","Only if the team pays for the premium tier","Yes, but only for large teams"], correct:1, exp:"Genuine Agile practice comes from behavior, not merely using a particular tool."},
      {q:"In Jira, a Sprint Board typically visualizes...", opts:["Company financial data","The status of issues within the current Sprint","Only closed issues from last year","HR records"], correct:1, exp:"Sprint Boards show the live status of the current Sprint's work items."}
    ]
  },
  {
    id:"c16", num:16, title:"Jira Projects &amp; Issue Types", eyebrow:"Sector: Tooling",
    badge:"Issue Type Expert",
    story:"The Handler: <b>\u201cEverything in Jira lives inside a Project, and every piece of work has a Type. Learn the vocabulary.\u201d</b>",
    objectives:["Understand what a Jira Project is","Name the standard issue types","Know when to use each issue type"],
    explainHTML:`
      <p>A <strong>Project</strong> in Jira is a container for a product or team's work. Within it, work is tracked as <strong>issues</strong> of different types: <strong>Epic</strong> (a large body of work spanning multiple stories), <strong>Story</strong> (a user-facing feature), <strong>Task</strong> (non-user-facing work), <strong>Bug</strong> (a defect), and <strong>Sub-task</strong> (a smaller piece of a larger issue).</p>`,
    tip:"Picking the right issue type matters for reporting — a bug filed as a 'Task' can quietly skip a team's defect-tracking metrics entirely.",
    mistake:"Filing every kind of work as a 'Task' regardless of what it actually is, which quietly breaks a team's ability to track bugs, stories, and epics separately.",
    example:"\u201cRedesign the checkout experience\u201d is an Epic; \u201cAs a shopper, I want a cart summary before payment\u201d is a Story within it; \u201cDiscount code doesn't reduce total\u201d is a Bug.",
    activity:{ type:"matching", instructions:"Click an issue type, then click its correct definition.",
      pairs:[
        {term:"Epic", def:"A large body of work spanning multiple stories"},
        {term:"Story", def:"A user-facing feature or requirement"},
        {term:"Task", def:"Non-user-facing work, like infrastructure setup"},
        {term:"Bug", def:"A defect where behavior doesn't match expectations"},
        {term:"Sub-task", def:"A smaller piece of a larger issue"}
      ]},
    quiz:[
      {q:"An Epic is best described as...", opts:["A single small bug fix","A large body of work made of related stories","A daily standup note","A story that could not be finished within a single Sprint"], correct:1, exp:"Epics group multiple related stories under one larger initiative."},
      {q:"Why does choosing the correct issue type matter?", opts:["The issue type decides who is allowed to comment on it","Wrong types distort reports and metrics","It only affects the issue's color","Jira requires payment per issue type"], correct:1, exp:"Reporting and metrics rely on issues being categorized correctly."},
      {q:"A defect where actual behavior doesn't match expected behavior should be filed as a...", opts:["Epic","Task","Bug","Sub-task"], correct:2, exp:"That's the definition of a Bug issue type."}
    ]
  },
  {
    id:"c17", num:17, title:"Jira Workflows", eyebrow:"Sector: Tooling",
    badge:"Workflow Tracker",
    story:"The Handler: <b>\u201cEvery issue moves through defined states. Learn the path — including the detour.\u201d</b>",
    objectives:["Understand what a Jira workflow is","Name common workflow states","Recognize the Blocked branch"],
    explainHTML:`
      <p>A Jira <strong>workflow</strong> defines the states an issue can move through and the allowed transitions between them. A common workflow: <strong>To Do \u2192 In Progress \u2192 In Review \u2192 Done</strong>, with a <strong>Blocked</strong> state an issue can enter from anywhere if something external stops progress.</p>`,
    tip:"Move issues promptly as their real state changes — a stale workflow status is just as misleading in Jira as it is in a plain bug tracker.",
    mistake:"Leaving an issue sitting in 'In Progress' long after work has actually stalled or moved to Blocked, hiding the team's real status from everyone else.",
    example:"A story gets moved to Blocked when it's waiting on a third-party API fix — and moved back to In Progress the moment that dependency clears.",
    activity:{ type:"diagram", instructions:"Click through each state of a standard Jira workflow.",
      nodes:[
        {label:"To Do", detail:"The issue is ready to be picked up but work hasn't started yet."},
        {label:"In Progress", detail:"Someone is actively working on it right now."},
        {label:"Blocked", detail:"Work has stopped because of an external dependency — can be entered from most other states."},
        {label:"In Review", detail:"Work is complete and awaiting code review or QA verification."},
        {label:"Done", detail:"The issue meets the Definition of Done and is fully complete."}
      ]},
    quiz:[
      {q:"A Jira workflow defines...", opts:["The order in which the team should pick issues from the backlog","The states of an issue and the moves between them","Only who can view an issue","The color scheme of the board"], correct:1, exp:"Workflows define valid states and transitions for issues."},
      {q:"The 'Blocked' state typically means...", opts:["The issue is finished","Work has stopped due to an external dependency","The issue was rejected permanently","The issue is ready to start"], correct:1, exp:"Blocked signals an external obstacle is preventing progress."},
      {q:"Why keep workflow status current?", opts:["Jira locks an issue when its status has not changed for a Sprint","An old status misleads the rest of the team","Only managers look at status","Jira updates it automatically regardless"], correct:1, exp:"Accurate, current status keeps the whole team correctly informed."}
    ]
  },
  {
    id:"c18", num:18, title:"Creating &amp; Managing Bugs in Jira", eyebrow:"Sector: Tooling",
    badge:"Jira Bug Filer",
    story:"The Handler: <b>\u201cEverything you learned about professional bug reports — now file it exactly like this, inside Jira.\u201d</b>",
    objectives:["Create a complete Jira bug issue with all key fields","Apply Priority correctly within Jira","Use Assignee and Labels appropriately"],
    explainHTML:`
      <p>A well-formed Jira bug issue includes a specific <strong>Summary</strong>, the correct <strong>Issue Type</strong> (Bug), a <strong>Priority</strong>, an <strong>Assignee</strong> when known, and a clear <strong>Description</strong> with reproduction steps, expected, and actual results — everything you already practiced in the bug reporting module, now inside real tooling.</p>`,
    tip:"Use Labels consistently (like 'checkout' or 'regression') — they make filtering and dashboards genuinely useful later, but only if the whole team applies them the same way.",
    mistake:"Filing a bug in Jira with a vague Summary and no Priority set, forcing someone else to triage it from scratch before anyone can act on it.",
    example:"A well-formed Jira bug: Summary 'Checkout: SAVE10 discount code does not reduce order total', Priority High, Assignee unset until triaged, Description with full repro steps.",
    activity:{ type:"reportbuilder", instructions:"Complete a professional Jira bug issue for this NimbusCart defect. Choose the strongest option for every field.",
      scenario:"Bug: the Wishlist page shows a broken thumbnail image for every item after a recent update.",
      fields:[
        {key:"summary", label:"Summary",
          options:[
            {text:"Images broken", tier:"weak", feedback:"Too vague — doesn't say where or what specifically."},
            {text:"Wishlist thumbnails are broken", tier:"ok", feedback:"Better, but doesn't mention when this started or the scope (every item)."},
            {text:"Wishlist: all item thumbnails show broken image icon after recent update", tier:"best", feedback:"Specific about location, scope, and timing."}
          ]},
        {key:"type", label:"Issue Type",
          options:[
            {text:"Task", tier:"weak", feedback:"Incorrect type — this hides it from bug-tracking metrics entirely."},
            {text:"Story", tier:"weak", feedback:"Incorrect — this is a defect, not a new user-facing feature request."},
            {text:"Bug", tier:"best", feedback:"Correct — this is a defect where behavior doesn't match expectations."}
          ]},
        {key:"priority", label:"Priority",
          options:[
            {text:"Low", tier:"weak", feedback:"Understated — this affects every item on a customer-facing page."},
            {text:"Medium", tier:"ok", feedback:"Closer, but this is a visible, widespread issue affecting the whole page."},
            {text:"High", tier:"best", feedback:"Correct — a broken visual affecting every item on a customer-facing page needs prompt attention."}
          ]},
        {key:"description", label:"Description",
          options:[
            {text:"Images don't show up", tier:"weak", feedback:"No reproduction steps or specifics at all."},
            {text:"Go to Wishlist, images are broken", tier:"ok", feedback:"Missing exact steps and the expected vs actual result."},
            {text:"Steps: 1) Log in 2) Go to Wishlist 3) Observe item thumbnails. Expected: each item's thumbnail image displays correctly. Actual: every item shows a broken image icon instead.", tier:"best", feedback:"Precise, numbered, and includes expected vs actual."}
          ]}
      ]},
    quiz:[
      {q:"Why does Issue Type matter when filing a bug in Jira?", opts:["It doesn't matter at all","It keeps the bug visible in defect reports","It only changes the issue's color","It gives the bug a higher priority than any other open work"], correct:1, exp:"Correct issue typing keeps reporting and metrics accurate."},
      {q:"Labels in Jira are most useful when...", opts:["Used randomly by each person differently","Applied consistently across the team, enabling reliable filtering later","Never used at all","Only used by the Product Owner"], correct:1, exp:"Consistent labeling is what makes filters and dashboards actually useful."},
      {q:"A complete Jira bug Description should include...", opts:["Just a one-word summary of the feeling","Reproduction steps and both expected and actual results","Only the assignee's name","Nothing — the Summary field is enough"], correct:1, exp:"A full Description carries the same professional bug report standards from the bug reporting module."}
    ]
  },
  {
    id:"c19", num:19, title:"Filters, Dashboards &amp; Test Management", eyebrow:"Sector: Tooling",
    badge:"Insights Analyst",
    story:"The Handler: <b>\u201cHundreds of issues pile up fast. Learn to surface exactly what matters, when it matters.\u201d</b>",
    objectives:["Understand the purpose of filters and dashboards","See how test management connects to Jira tracking","Reinforce the RTM concept inside a tracked, tooled workflow"],
    explainHTML:`
      <p><strong>Filters</strong> let a team query issues by criteria (assignee, status, label, priority). <strong>Dashboards</strong> combine multiple filtered views into an at-a-glance summary. <strong>Test management</strong> tools and practices — including the Requirement Traceability Matrix from the test design module — often connect directly to Jira issues, linking test cases to the stories and bugs they verify.</p>`,
    tip:"A well-built dashboard should answer a real question at a glance — like 'how many High priority bugs are still open this Sprint?' — not just look busy.",
    mistake:"Building filters and dashboards nobody actually checks regularly — a dashboard only has value if it answers a question the team actually needs answered.",
    example:"A 'This Sprint's Open Bugs by Priority' filter lets the whole team instantly see if any High priority defects are still blocking Sprint completion.",
    activity:{ type:"memory", instructions:"Flip two cards to match each term with its definition.",
      pairs:[
        {term:"Filter", def:"A saved query surfacing issues by specific criteria"},
        {term:"Dashboard", def:"A combined, at-a-glance view built from multiple filters"},
        {term:"Test Management", def:"Practices and tools for planning, tracking, and reporting on testing"},
        {term:"Traceability Link", def:"A connection between a test case and the requirement it verifies"}
      ]},
    quiz:[
      {q:"A Jira filter's main purpose is to...", opts:["Hide issues from people outside the project team","Find issues that match set criteria","Change an issue's type permanently","Replace the need for a Sprint Board"], correct:1, exp:"Filters query and surface issues based on chosen criteria."},
      {q:"A dashboard should...", opts:["Look impressive but answer no real question","Answer a real, actionable question the team needs at a glance","Only be viewed once, at project kickoff","Replace individual issue tracking entirely"], correct:1, exp:"Useful dashboards exist to answer specific, real, recurring questions."},
      {q:"How does test management connect to Jira?", opts:["It doesn't — they're unrelated","Test cases and traceability links can connect directly to tracked Jira issues","Only developers use test management tools","Test management replaces the Product Backlog"], correct:1, exp:"Test management practices like traceability link naturally into issue tracking."}
    ]
  },
  {
    id:"c20", num:20, title:"Mini Sprint Simulation", eyebrow:"Sector: Practice Run",
    badge:"Sprint Veteran",
    story:"The Handler: <b>\u201cOne more practice run before the real Sprint. Show me you know the shape of the whole cycle.\u201d</b>",
    objectives:["Sequence a complete Sprint workflow from refinement to retrospective","Connect every concept from this module into one coherent cycle","Prepare for the full Final Boss Sprint simulation"],
    explainHTML:`
      <p>The complete cycle you've learned: <strong>Backlog Refinement \u2192 Sprint Planning \u2192 Daily Scrum \u2192 Testing \u2192 Bug Reporting \u2192 Retest \u2192 Sprint Review \u2192 Sprint Retrospective</strong>.</p>`,
    tip:"When a real Sprint feels chaotic, this sequence is your anchor — it tells you what should be happening right now, and what comes next.",
    mistake:"Skipping straight from Planning to Testing without the daily rhythm of standups and steady bug reporting in between — Sprints are a continuous process, not two isolated events.",
    example:"A well-run Sprint touches every stage of this cycle, every time — nothing here is optional busywork.",
    activity:{ type:"order", instructions:"Arrange the full Sprint cycle in the correct order.",
      items:["Backlog Refinement","Sprint Planning","Daily Scrum","Testing","Bug Reporting","Retest","Sprint Review","Sprint Retrospective"]},
    quiz:[
      {q:"What typically happens right before Sprint Planning?", opts:["Sprint Retrospective of the same Sprint","Backlog Refinement","Sprint Review of the same Sprint","Retest"], correct:1, exp:"Refinement prepares and clarifies backlog items before they're planned into a Sprint."},
      {q:"Where does 'Retest' fall in the cycle?", opts:["Before any bugs are found","After Bug Reporting, once a fix is ready to verify","At the very start of the Sprint","It isn't part of the cycle"], correct:1, exp:"Retest verifies a fix after a bug has been reported and addressed."},
      {q:"Why does Daily Scrum happen throughout the Sprint, not just once?", opts:["Each event in Scrum has to be repeated at least once every 24 hours","Work changes daily, so the plan needs daily checks","It replaces Sprint Review","It only matters in the first week"], correct:1, exp:"Daily coordination keeps the whole team aligned throughout the entire Sprint, not just at its edges."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"quadrant", label:"Stage 1 — Review Backlog & Select Sprint Work",
    intro:"Sprint 14 is about to be planned. Sort these candidate backlog items by Value and Effort to help decide what belongs in this Sprint.",
    cfg:{ quadrants:["High Value / Low Effort","High Value / High Effort","Low Value / Low Effort","Low Value / High Effort"],
      items:[
        {label:"Fix a widely-reported checkout total rounding bug (quick fix)", quadrant:0},
        {label:"Full redesign of the order-history page (rarely used)", quadrant:3},
        {label:"Add saved payment methods for returning shoppers", quadrant:1},
        {label:"Tiny label wording correction on an internal admin page", quadrant:2}
      ]}},
  { key:"decision-ac", label:"Stage 2 — Analyze the User Story & Verify Acceptance Criteria",
    intro:"This Sprint's key story: 'As a shopper, I want to save a payment method, so that I can check out faster next time.'",
    cfg:{ scenario:"Which acceptance criterion is clear and testable enough to build test cases from?",
      options:[
        {label:"The payment saving feature should work nicely.", correct:false, feedback:"Too vague to test objectively."},
        {label:"Given a shopper completes checkout with a new card and opts to save it, when they return to checkout later, then the saved card appears as a selectable payment option.", correct:true, feedback:"Correct — clear context, action, and measurable expected result."},
        {label:"Shoppers will like this feature.", correct:false, feedback:"Describes a feeling, not an observable, testable outcome."}
      ]}},
  { key:"decision-ready", label:"Stage 3 — Check the Definition of Ready",
    intro:"Before committing this story to the Sprint, check it against the Definition of Ready.",
    cfg:{ scenario:"The story has clear acceptance criteria, is estimated, and is small enough for one Sprint — but a dependency on a third-party payment API change hasn't been confirmed yet. Is this story Ready?",
      options:[
        {label:"Yes — pull it into the Sprint as-is", correct:false, feedback:"An unconfirmed critical dependency is a real risk to Sprint completion — this isn't fully Ready yet."},
        {label:"No — the unconfirmed dependency should be resolved or explicitly flagged as a risk before full commitment", correct:true, feedback:"Correct — Definition of Ready includes identifying dependencies, not just writing acceptance criteria."},
        {label:"It doesn't matter — dependencies are never relevant to Definition of Ready", correct:false, feedback:"Incorrect — dependency identification is specifically part of a solid Definition of Ready."}
      ]}},
  { key:"reportbuilder", label:"Stage 4 — Execute Testing & Report a Defect in Jira",
    intro:"While testing the saved payment feature, you find a real defect. File it professionally.",
    cfg:{
      scenario:"Bug: a saved payment method with an expired card is still shown as selectable at checkout, with no expiration warning.",
      fields:[
        {key:"summary", label:"Summary",
          options:[
            {text:"Payment bug", tier:"weak", feedback:"Too vague — no specifics."},
            {text:"Expired cards show up wrong", tier:"ok", feedback:"Better, but still missing the exact observed behavior."},
            {text:"Saved Payments: expired card remains selectable at checkout with no expiration warning", tier:"best", feedback:"Specific and immediately clear."}
          ]},
        {key:"type", label:"Issue Type",
          options:[
            {text:"Story", tier:"weak", feedback:"Incorrect — this is a defect, not a new feature request."},
            {text:"Task", tier:"weak", feedback:"Incorrect — this hides it from bug-tracking metrics."},
            {text:"Bug", tier:"best", feedback:"Correct — this is a defect in existing behavior."}
          ]},
        {key:"priority", label:"Priority",
          options:[
            {text:"Low", tier:"weak", feedback:"Understated — this could let a real transaction fail at checkout."},
            {text:"Medium", tier:"ok", feedback:"Closer, but a silently broken payment path deserves urgent attention."},
            {text:"High", tier:"best", feedback:"Correct — this risks a broken checkout experience with no warning to the user."}
          ]},
        {key:"description", label:"Description",
          options:[
            {text:"Expired cards don't work right", tier:"weak", feedback:"No steps, no expected/actual detail."},
            {text:"Save an expired card, it still shows up", tier:"ok", feedback:"Missing exact steps and the expected vs actual result."},
            {text:"Steps: 1) Save a payment method with an expired date 2) Return to checkout 3) Observe the saved payment list. Expected: expired cards are flagged or hidden. Actual: the expired card appears as a normal, selectable option with no warning.", tier:"best", feedback:"Precise, numbered, and includes expected vs actual."}
          ]}
      ]
    }},
  { key:"decision-standup", label:"Stage 5 — Daily Standup: Report a Blocker",
    intro:"The next morning, you're still waiting on the payments team to confirm how expired cards should be handled.",
    cfg:{ scenario:"What's the right way to raise this during Daily Scrum?",
      options:[
        {label:"Say nothing and keep testing other things quietly", correct:false, feedback:"Silently sitting on a blocker delays getting the team's help."},
        {label:"Clearly state you're blocked waiting on the payments team's decision on expired-card handling, and ask for help getting an answer", correct:true, feedback:"Correct — clear, immediate, and actionable for the team to help unblock."},
        {label:"Give a long walkthrough of every test case you ran yesterday", correct:false, feedback:"Too much detail for a short daily sync — state the blocker concisely."}
      ]}},
  { key:"decision-retest", label:"Stage 6 — Retest the Fixed Bug",
    intro:"The developer marks the expired-card bug as Fixed. You retest it.",
    cfg:{ scenario:"Actual result during retest: expired cards are now hidden from the saved payment list entirely, exactly as expected. What's the correct status?",
      options:[
        {label:"Fail — something might still be wrong somewhere", correct:false, feedback:"Incorrect — the actual result now matches the expected result; there's no basis to fail it."},
        {label:"Pass — actual result matches the documented expected result", correct:true, feedback:"Correct — the retest confirms the fix works as intended."},
        {label:"Blocked — can't be determined", correct:false, feedback:"Incorrect — you have a clear, observable result to compare against expectations."}
      ]}},
  { key:"decision-dod", label:"Stage 7 — Verify the Definition of Done",
    intro:"The saved payment story is retested and passing. Check it against the Definition of Done before calling it complete.",
    cfg:{ scenario:"Code is merged and reviewed, the fix is retested and passing, but the feature documentation hasn't been updated yet. Does this story meet the Definition of Done?",
      options:[
        {label:"Yes — testing passed, that's the only thing that matters", correct:false, feedback:"Definition of Done typically includes documentation, not just passing tests."},
        {label:"No — documentation is part of this team's Definition of Done and hasn't been completed yet", correct:true, feedback:"Correct — DoD is a full checklist; missing any agreed item means it isn't Done yet."},
        {label:"It doesn't matter — documentation is never part of Definition of Done", correct:false, feedback:"Incorrect — teams commonly include documentation as part of their DoD checklist."}
      ]}},
  { key:"decision-review", label:"Stage 8 — Present QA Results at Sprint Review",
    intro:"It's time to present your QA results to stakeholders during Sprint Review.",
    cfg:{ scenario:"What's the most appropriate way to present your findings?",
      options:[
        {label:"Only show the happy path and stay quiet about the expired-card bug you found and fixed", correct:false, feedback:"Hiding relevant findings, even resolved ones, undermines the transparency stakeholders need to trust the demo."},
        {label:"Clearly summarize what was tested, note the expired-card issue that was found and verified fixed, and confirm the story now meets the Definition of Done", correct:true, feedback:"Correct — transparent, specific, and grounded in the actual DoD outcome."},
        {label:"Say everything is 'basically fine' without any specifics", correct:false, feedback:"Too vague to be useful or trustworthy to stakeholders."}
      ]}}
];

return {
  lead: "Your fifth assignment as a QA OPS recruit. Learn how real Agile teams work, and how to operate confidently inside Jira as a Junior QA Engineer.",
  brief: "by the end of this module you'll understand why Agile works, how Scrum's roles/events/artifacts fit together, how QA contributes at every Scrum event, and how to track backlogs, Sprints, and bugs professionally inside Jira.",
  outcomes: ["20 hands-on chapters, each with a unique interactive exercise","A full interactive Jira-style bug filing exercise","A realistic Final Boss mission running an entire Sprint as the team's QA Engineer"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart Sprint 14 — Full QA Simulation", stages: BOSS_STAGES,
    debrief: "You reviewed the backlog, verified acceptance criteria, checked the Definition of Ready, tested the feature, filed a professional Jira bug, handled a standup blocker, retested the fix, verified the Definition of Done, and presented honest QA results at Sprint Review — a complete Sprint, run exactly like a working Agile QA Engineer." }
};
});
