/* m04. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m04", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Software Defects", eyebrow:"Sector: Defect Discipline",
    badge:"Defect Recruit",
    story:"The Handler opens the bug reporting module. <b>\u201cEverything you've learned points here, recruit — finding and documenting the defects themselves.\u201d</b>",
    objectives:["Define what a software defect is","Distinguish a real defect from personal preference","Understand why defect management is a formal discipline"],
    explainHTML:`
      <p>A <strong>defect</strong> is a flaw that causes software to behave differently than required or reasonably expected. Not everything a user dislikes is a defect — subjective taste isn't a defect unless it violates a documented requirement or a real usability/accessibility standard.</p>
      <p><strong>Defect management</strong> is the formal discipline of finding, documenting, tracking, and resolving these flaws systematically — not just \u201creporting stuff\u201d informally.</p>`,
    tip:"Always ask: 'does this violate a requirement or a reasonable expectation?' before calling something a defect.",
    mistake:"Filing 'bugs' that are actually just personal preference, cluttering the tracker and diluting attention from real defects.",
    example:"\u201cThe submit button is blue\u201d is not a defect. \u201cThe submit button doesn't submit the form when clicked\u201d is.",
    activity:{ type:"sorting", instructions:"Sort each statement into Is a Defect or Not Necessarily a Defect.",
      buckets:["Is a Defect","Not Necessarily a Defect"],
      items:[
        {label:"App crashes when tapping Save", bucket:0},
        {label:"I personally don't like the font", bucket:1},
        {label:"Order total shows the wrong sum", bucket:0},
        {label:"The color scheme isn't my favorite", bucket:1},
        {label:"A required field lets you submit the form blank", bucket:0},
        {label:"The company logo could be a bit bigger", bucket:1}
      ]},
    quiz:[
      {q:"A software defect is best defined as...", opts:["Anything a user personally dislikes","A flaw that makes behavior differ from what is required","Only a crash","Any request to change how a finished feature looks or behaves"], correct:1, exp:"A defect is grounded in requirements/reasonable expectations, not personal taste."},
      {q:"Which of these is a real defect?", opts:["The button color isn't my favorite","A required field accepts a blank submission","The logo could be bigger","The layout isn't my style"], correct:1, exp:"A required field that shouldn't accept blank input, but does, is a genuine functional defect."},
      {q:"Why is defect management treated as a formal discipline?", opts:["It isn't — any informal note works fine","Defects only get fixed at scale if they are tracked","It's only needed for very large companies","Tracking tools can find defects that testers and users have not noticed yet"], correct:1, exp:"Formal tracking is what turns scattered observations into fixed, verified issues."}
    ]
  },
  {
    id:"c2", num:2, title:"Bug vs Defect vs Error vs Failure vs Fault", eyebrow:"Sector: Terminology",
    badge:"Precision Linguist",
    story:"The Handler: <b>\u201cFive words, recruit. Professionals use them precisely. You will too.\u201d</b>",
    objectives:["Define Error, Fault/Defect, and Failure precisely","Understand the causal chain linking them","Recognize 'Bug' as industry shorthand"],
    explainHTML:`
      <p>The chain: a human makes an <strong>Error</strong> (a mistake) \u2192 which introduces a <strong>Fault</strong> (also called a <strong>Defect</strong>) in the code \u2192 which, under certain conditions, causes a <strong>Failure</strong> (observable incorrect behavior). Informally, the whole thing gets called a <strong>Bug</strong>.</p>`,
    tip:"Precise terms help in postmortems — 'we had 3 failures caused by 1 fault, caused by 1 requirement error' is far more useful than just 'we had bugs.'",
    mistake:"Using 'bug,' 'defect,' and 'failure' interchangeably in formal documentation when precision actually matters, like during root cause analysis.",
    example:"A developer misreads a spec (Error) \u2192 writes an off-by-one condition (Fault/Defect) \u2192 under specific input, the app crashes (Failure) \u2192 QA logs it as a 'Bug.'",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"Error", def:"A human mistake"},
        {term:"Fault / Defect", def:"A flaw in the code caused by the error"},
        {term:"Failure", def:"Observable incorrect behavior caused by the fault"},
        {term:"Bug", def:"Informal industry term for a defect"},
        {term:"Root Cause", def:"The underlying reason a fault was introduced"}
      ]},
    quiz:[
      {q:"An 'Error' in this terminology refers to...", opts:["The observable incorrect behavior","A human mistake","A line of code","A test case"], correct:1, exp:"Error is the human mistake at the start of the chain."},
      {q:"A 'Failure' is...", opts:["The wrong line of code that a developer wrote","The flaw in the code","The wrong behavior people can observe","A synonym for 'requirement'"], correct:2, exp:"Failure is what's actually observed going wrong."},
      {q:"Why use precise terms instead of always saying 'bug'?", opts:["Precision has no real benefit","It helps in postmortems and root cause analysis by separating cause from symptom","'Bug' is technically incorrect and should never be used","Only managers care about terminology"], correct:1, exp:"Precise terms make root cause analysis and reporting far more useful."}
    ]
  },
  {
    id:"c3", num:3, title:"Finding Defects", eyebrow:"Sector: Exploration",
    badge:"Defect Spotter",
    story:"The Handler: <b>\u201cTime to actually go hunting. Watch this session log and tell me exactly where it went wrong.\u201d</b>",
    objectives:["Recognize defect signals while observing application behavior","Distinguish a defect moment from normal expected behavior","Build the habit of close observation during testing"],
    explainHTML:`
      <p>Exploratory testing means closely observing every action's result — not just the final outcome. Defects often reveal themselves in subtle moments: a flicker, a wrong count, a silently-ignored click — not just big crashes.</p>`,
    tip:"Narrate what you expect after every single action, out loud or in notes — the moment reality diverges from that expectation is exactly where you look closer.",
    mistake:"Only checking the final result of a multi-step flow and missing an intermediate defect that a later step accidentally 'worked around.'",
    example:"A quantity field briefly shows '$NaN' for a split second before correcting itself — most users won't notice, but it's still a real defect worth logging.",
    activity:{ type:"actionlog", instructions:"Click the log entries where a defect became observable during this simulated NimbusCart session.",
      actions:[
        {text:"User opens the Product Page", isDefect:false},
        {text:"User clicks 'Add to Cart'", isDefect:false},
        {text:"Cart icon updates to show 1 item", isDefect:false},
        {text:"User changes quantity from 1 to 3", isDefect:false},
        {text:"Cart subtotal briefly flashes '$NaN' before showing the correct total", isDefect:true},
        {text:"User proceeds to Checkout", isDefect:false},
        {text:"User enters a valid shipping address", isDefect:false},
        {text:"Order confirmation page shows the wrong item thumbnail image", isDefect:true},
        {text:"User receives a confirmation email", isDefect:false}
      ]},
    quiz:[
      {q:"Exploratory testing requires closely observing...", opts:["Only the very last result of a flow","Every action's result along the way, not just the end","Only crash reports","Only the login screen"], correct:1, exp:"Defects often hide in intermediate moments, not just the final outcome."},
      {q:"Why might a defect go unnoticed if you only check the final result?", opts:["Defects never occur mid-flow","A later step can accidentally mask or 'work around' an earlier defect","Final results are always wrong anyway","It's impossible to miss defects this way"], correct:1, exp:"An intermediate glitch that self-corrects can still indicate a real underlying problem."},
      {q:"A quantity field that briefly shows '$NaN' before self-correcting is...", opts:["Not worth reporting since it fixes itself","Still a real defect worth logging, even if most users won't notice","Only a defect if it crashes the app","Impossible to reproduce, so not worth mentioning"], correct:1, exp:"Subtle, self-correcting glitches are still genuine defects worth documenting."}
    ]
  },
  {
    id:"c4", num:4, title:"Writing Professional Bug Reports", eyebrow:"Sector: Documentation",
    badge:"Report Craftsman",
    story:"The Handler: <b>\u201cA whole module on this, recruit — because most bug reports in the wild are genuinely bad.\u201d</b>",
    objectives:["Understand the purpose of a bug report","Recognize vague vs professional report elements","Internalize the 'write for a stranger' principle"],
    explainHTML:`
      <p>A bug report's job is to let someone else — a developer with zero shared context — reproduce and understand the issue fast, without needing to track you down and ask questions.</p>`,
    tip:"A great bug report should let a developer reproduce the issue without ever needing to ask a single follow-up question.",
    mistake:"Writing reports as if the reader already has all the context that's currently only in your head.",
    example:"\u201cCheckout is broken\u201d assumes shared context. \u201cApplying discount code SAVE10 at checkout does not reduce the order total\u201d stands alone.",
    activity:{ type:"reqreview", instructions:"Click the vague or unhelpful phrases in this bug report draft.",
      segments:[
        {text:"Title: ", flag:false, static:true},
        {text:"Discount code SAVE10 does not reduce order total at checkout", flag:false},
        {text:". \nSteps: ", flag:false, static:true},
        {text:"tried the code, it just didn't apply", flag:true},
        {text:". \nExpected: ", flag:false, static:true},
        {text:"total should go down", flag:false},
        {text:". \nActual: ", flag:false, static:true},
        {text:"it's broken", flag:true}
      ]},
    quiz:[
      {q:"The main purpose of a bug report is to...", opts:["Give the developer a proposed fix that can be merged right away","Let a stranger reproduce and understand the issue","Document the tester's opinion","Replace the need for a bug tracker"], correct:1, exp:"A report should stand alone without requiring back-and-forth for basic context."},
      {q:"Which title is written correctly for a bug report?", opts:["'Checkout is broken'","'SAVE10 does not reduce the order total'","'Please check the discount code logic, it seems to have a problem'","'Something is wrong'"], correct:1, exp:"Specific, searchable titles state exactly what's wrong and where."},
      {q:"Why avoid assuming shared context in a report?", opts:["Context never matters","The reader may have none of the background you have, and needs it spelled out","Developers already know everything about every bug","It's faster to leave context out"], correct:1, exp:"A stranger reading the report needs everything spelled out to act on it."}
    ]
  },
  {
    id:"c5", num:5, title:"Essential Bug Report Fields", eyebrow:"Sector: Documentation",
    badge:"Field Certified",
    story:"The Handler unveils the official NimbusCart bug report template. <b>\u201cEvery field earns its place. Fill this one out completely, recruit.\u201d</b>",
    objectives:["Name every standard bug report field","Understand what each field contributes","Complete a full, high-quality bug report end-to-end"],
    explainHTML:`
      <div class="callout-grid">
        <div class="callout"><div class="k">Title</div><div class="v">Specific, searchable summary</div></div>
        <div class="callout"><div class="k">Environment</div><div class="v">Browser/OS/device tested on</div></div>
        <div class="callout"><div class="k">Build Version</div><div class="v">Exact version tested</div></div>
        <div class="callout"><div class="k">Preconditions</div><div class="v">Required starting state</div></div>
        <div class="callout"><div class="k">Repro Steps</div><div class="v">Exact numbered actions</div></div>
        <div class="callout"><div class="k">Expected / Actual</div><div class="v">What should vs. did happen</div></div>
        <div class="callout"><div class="k">Severity / Priority</div><div class="v">Impact and urgency</div></div>
      </div>`,
    tip:"Build Version matters more than people think — 'it failed' on version 1.2 might already be fixed in version 1.3.",
    mistake:"Leaving Environment or Build Version blank, forcing someone else to guess — or worse, waste time investigating — which platform the bug even applies to.",
    example:"Two testers file 'the same' bug, but one is on Android and one is on iOS — without an Environment field, the team wastes time thinking it's one bug when it's actually two.",
    activity:{ type:"reportbuilder", instructions:"Complete a full, professional bug report for this NimbusCart issue. Choose the strongest option for every field, then submit for review.",
      scenario:"Bug: applying a valid discount code at checkout does not reduce the order total.",
      fields:[
        {key:"title", label:"Title",
          options:[
            {text:"Bug in checkout", tier:"weak", feedback:"Too vague — doesn't say what or where."},
            {text:"Discount code doesn't work", tier:"ok", feedback:"Better, but still not specific about the exact behavior."},
            {text:"Checkout: valid discount code SAVE10 does not reduce order total", tier:"best", feedback:"Specific, searchable, and states the exact behavior."}
          ]},
        {key:"env", label:"Environment",
          options:[
            {text:"My computer", tier:"weak", feedback:"Gives no usable information."},
            {text:"Chrome browser", tier:"ok", feedback:"Better, but missing OS and version detail."},
            {text:"Chrome 126, Windows 11, staging environment, build v3.4.0", tier:"best", feedback:"Complete — browser, OS, environment, and build all included."}
          ]},
        {key:"steps", label:"Reproduction Steps",
          options:[
            {text:"Try a discount code and see what happens", tier:"weak", feedback:"No specific steps — not reproducible."},
            {text:"Go to checkout, enter a discount code, click Apply", tier:"ok", feedback:"Missing the exact code and starting state (item in cart)."},
            {text:"1) Add an item to cart 2) Go to checkout 3) Enter valid code SAVE10 4) Click Apply 5) Observe order total", tier:"best", feedback:"Precise, numbered, and fully reproducible by a stranger."}
          ]},
        {key:"expected", label:"Expected Result",
          options:[
            {text:"It should work", tier:"weak", feedback:"Not measurable or specific."},
            {text:"Discount is applied", tier:"ok", feedback:"Better, but doesn't state the measurable outcome."},
            {text:"Order total decreases by 10%, and a 'SAVE10 applied' confirmation appears", tier:"best", feedback:"Specific and measurable — exactly what should be observed."}
          ]},
        {key:"actual", label:"Actual Result",
          options:[
            {text:"Doesn't work", tier:"weak", feedback:"Describes nothing observable."},
            {text:"Total stays the same", tier:"ok", feedback:"Better, but missing detail about what else was (or wasn't) shown."},
            {text:"Order total remains unchanged and no confirmation message appears, though the code shows as 'applied' in the code field", tier:"best", feedback:"Precise and fully observed, with no guessed explanation."}
          ]},
        {key:"severity", label:"Severity",
          options:[
            {text:"Low", tier:"weak", feedback:"Understated — this affects a financial calculation for every user of this code."},
            {text:"Medium", tier:"ok", feedback:"Closer, but this breaks a core promise made to the customer at checkout."},
            {text:"High", tier:"best", feedback:"Correct — an incorrect charge is a serious functional and trust issue."}
          ]},
        {key:"priority", label:"Priority",
          options:[
            {text:"Low", tier:"weak", feedback:"This affects real transactions right now — it shouldn't wait."},
            {text:"Medium", tier:"ok", feedback:"Closer, but a broken discount at checkout needs urgent attention."},
            {text:"High", tier:"best", feedback:"Correct — this needs fixing urgently, before more customers are affected."}
          ]}
      ]},
    quiz:[
      {q:"Why does the Build Version field matter?", opts:["The build number decides which developer the report is assigned to","The same steps can behave differently on another build","It's only for developers, not testers","It replaces the need for an Environment field"], correct:1, exp:"A version number pins down exactly which build the result applies to."},
      {q:"Which field states what should happen if everything works correctly?", opts:["Actual Result","Expected Result","Environment","Severity"], correct:1, exp:"Expected Result is the target behavior against which actual behavior is compared."},
      {q:"Leaving Environment blank risks...", opts:["The report being closed automatically by the bug tracker after a week","Two platform-specific bugs being treated as one","Faster bug resolution","Making the report shorter, which is always better"], correct:1, exp:"Environment context prevents this exact kind of confusion and wasted investigation."}
    ]
  },
  {
    id:"c6", num:6, title:"Writing Reproduction Steps", eyebrow:"Sector: Documentation",
    badge:"Step Sequencer",
    story:"The Handler: <b>\u201cThis is the field developers read first. Get it wrong, and nothing else in your report matters.\u201d</b>",
    objectives:["Write minimal, precise, numbered reproduction steps","Order steps logically","Avoid omitting implicit setup steps"],
    explainHTML:`
      <p>Good reproduction steps are numbered, in order, and include every setup step — even the ones that feel too obvious to write down.</p>`,
    tip:"Try to reproduce the bug yourself, from your own written steps, before submitting — if you can't follow your own instructions, no one else will be able to either.",
    mistake:"Skipping a 'setup' step you did automatically, like being logged in, because it felt too obvious to write down.",
    example:"'Click Apply' alone is useless without the steps before it: navigate to checkout, add an item, enter a code, THEN click Apply.",
    activity:{ type:"order", instructions:"Arrange these reproduction steps into the correct order.",
      items:["Add an item to the cart","Navigate to the Checkout page","Enter discount code SAVE10","Click Apply","Observe the order total"]},
    quiz:[
      {q:"Why write reproduction steps as a numbered list?", opts:["It looks more professional, nothing else","It removes ambiguity about the exact order actions must happen in","Numbers are required by law","It makes the report shorter"], correct:1, exp:"Numbering enforces a clear, unambiguous sequence."},
      {q:"What's a common mistake when writing repro steps?", opts:["Including too much detail","Skipping an 'obvious' setup step, like being logged in","Numbering the steps","Testing the steps yourself first"], correct:1, exp:"Obvious-feeling steps are still required for someone with no shared context."},
      {q:"Before submitting reproduction steps, you should...", opts:["Never re-check them, that wastes time","Try following your own steps exactly, to confirm they actually work","Ask a developer to write them for you","Delete the least important step to save space"], correct:1, exp:"Self-verifying the steps catches missing or unclear instructions before submission."}
    ]
  },
  {
    id:"c7", num:7, title:"Expected vs Actual Results", eyebrow:"Sector: Documentation",
    badge:"Observation Officer",
    story:"The Handler: <b>\u201cActual result means only what you saw. Not what you think caused it. That's a different job.\u201d</b>",
    objectives:["Write expected and actual results with equal precision","Avoid vague, feeling-based language","Keep actual results free of guessed causes"],
    explainHTML:`
      <p>The <strong>Actual Result</strong> should describe only what was literally observed — never a guess about why it happened. Root cause analysis is a separate, later step.</p>`,
    tip:"If you catch yourself writing 'probably' or 'I think' in an actual result, stop — describe only what you directly observed.",
    mistake:"Writing an actual result that already includes a guessed root cause, like 'the database must be down,' instead of just the observed symptom.",
    example:"Weak actual result: 'the server crashed.' Strong: 'the page displayed a blank white screen after clicking Submit; no error message appeared.'",
    activity:{ type:"decision", instructions:"Choose the best-written expected/actual result pair for this scenario.",
      scenario:"Bug: submitting the contact form shows nothing to the user.",
      options:[
        {label:"Expected: 'a confirmation message appears.' Actual: 'the server must have crashed.'", correct:false, feedback:"The actual result guesses a root cause instead of describing only what was observed."},
        {label:"Expected: 'a confirmation message appears after submission.' Actual: 'the page shows no confirmation message and no error; the form fields remain filled in.'", correct:true, feedback:"Correct — both fields are specific and the actual result reports only what was directly observed."},
        {label:"Expected: 'it should work.' Actual: 'it's broken.'", correct:false, feedback:"Neither field is specific or observable."}
      ]},
    quiz:[
      {q:"An actual result should describe...", opts:["A guess about the root cause","Only what was literally, directly observed","The tester's opinion of the feature","Whatever the developer wants to hear"], correct:1, exp:"Actual results stay factual and observational, not interpretive."},
      {q:"Which phrase signals a problem in an actual result?", opts:["'the page displayed a blank screen'","'no error message appeared'","'the database must be down'","'the confirmation text never showed'"], correct:2, exp:"'must be down' is a guessed cause, not an observed fact."},
      {q:"Root cause analysis belongs in...", opts:["The Actual Result field itself","A separate investigation, after the report","Nowhere — it's never needed","The Expected Result field, next to the requirement"], correct:1, exp:"Keeping cause-guessing separate keeps the observed facts clean and trustworthy."}
    ]
  },
  {
    id:"c8", num:8, title:"Severity vs Priority", eyebrow:"Sector: Classification",
    badge:"Classification Expert",
    story:"The Handler: <b>\u201cYou've heard the definitions twice already. Now let's see you classify real bugs, fast, under pressure.\u201d</b>",
    objectives:["Reinforce severity (impact) vs priority (urgency)","Classify realistic bugs correctly under pressure","Keep classification objective, not emotional"],
    explainHTML:`
      <p><strong>Severity</strong> measures how badly a bug damages the system. <strong>Priority</strong> measures how urgently it should be fixed. They're independent — always assess them separately.</p>`,
    tip:"When unsure, ask two separate questions: 'how badly does this break things?' for severity, and 'how soon does this need fixing?' for priority.",
    mistake:"Letting how annoying a bug feels emotionally override an objective severity/priority classification.",
    example:"A rarely-seen console warning that never affects real users is Low Severity / Low Priority, even if it looks alarming in the logs.",
    activity:{ type:"quadrant", instructions:"Put each NimbusCart bug into the correct quadrant of the Severity \u00d7 Priority grid.",
      quadrants:["High Severity / High Priority","High Severity / Low Priority","Low Severity / High Priority","Low Severity / Low Priority"],
      items:[
        {label:"Checkout completely fails for every user right now", quadrant:0},
        {label:"A rarely-used internal report crashes for 2 admin users", quadrant:1},
        {label:"A typo on the homepage right before a major press event tomorrow", quadrant:2},
        {label:"A minor spacing issue on a settings page nobody visits", quadrant:3},
        {label:"Login is completely broken for all users", quadrant:0},
        {label:"An alarming-looking console warning that never affects real users", quadrant:3}
      ]},
    quiz:[
      {q:"Severity and priority should be assessed...", opts:["As if they're the same thing","Independently, as two separate questions","Only by developers, never QA","Only after a bug is already fixed"], correct:1, exp:"They measure different things — impact vs urgency — and can differ."},
      {q:"A bug that's emotionally annoying but has minimal real impact should be classified...", opts:["Automatically High Severity because it's annoying","Based on its actual measured impact and urgency, not how annoying it feels","Ignored entirely","Always Low Priority regardless of impact"], correct:1, exp:"Objective classification shouldn't be swayed by emotional reaction."},
      {q:"A console warning that never affects real users is typically...", opts:["High Severity / High Priority","Low Severity / Low Priority","High Severity / Low Priority","Impossible to classify"], correct:1, exp:"No real user impact means low severity and low priority, regardless of how alarming it looks."}
    ]
  },
  {
    id:"c9", num:9, title:"Defect Life Cycle", eyebrow:"Sector: Tracking",
    badge:"Lifecycle Cartographer",
    story:"The Handler: <b>\u201cThis time, let's cover the full picture — including the paths that don't end in 'Fixed.'\u201d</b>",
    objectives:["Name the complete defect life cycle, including edge-path statuses","Understand what triggers Rejected, Duplicate, and Deferred","Accept that not every bug ends in Fixed"],
    explainHTML:`
      <p>Beyond New \u2192 Assigned \u2192 In Progress \u2192 Fixed \u2192 Retest \u2192 Closed, real trackers include edge paths: <strong>Rejected</strong> (not a real defect, or working as intended), <strong>Duplicate</strong> (already tracked elsewhere), and <strong>Deferred</strong> (valid, but not worth fixing right now).</p>`,
    tip:"'Rejected' and 'Won't Fix' aren't failures on your part — sometimes reported behavior turns out to be working as intended, or a low-value fix isn't worth the engineering cost right now.",
    mistake:"Assuming every filed bug must eventually reach 'Fixed' — some legitimately end in Rejected, Duplicate, or Deferred, and that's a normal, healthy outcome.",
    example:"A bug gets marked 'Duplicate' of an issue already tracked under a different ID — a completely normal outcome in a busy tracker.",
    activity:{ type:"diagram", instructions:"Click through each stage of the full defect life cycle, including the edge paths.",
      nodes:[
        {label:"New", detail:"The bug has just been reported and hasn't been reviewed yet."},
        {label:"Triage", detail:"The team reviews it and decides: proceed toward a fix, Reject, mark Duplicate, or Defer."},
        {label:"Assigned / In Progress", detail:"A developer is actively working on a fix (if the bug wasn't rejected/deferred)."},
        {label:"Fixed", detail:"The developer believes the issue is resolved and ready for retest."},
        {label:"Retest", detail:"QA re-executes the original steps to confirm the fix actually works."},
        {label:"Closed / Reopened", detail:"Retest passed \u2192 Closed. Retest failed \u2192 Reopened, back to In Progress."}
      ]},
    quiz:[
      {q:"'Deferred' status means...", opts:["The bug was rejected as invalid","The bug is valid but not worth fixing right now","The bug is a duplicate","The bug was closed"], correct:1, exp:"Deferred bugs are legitimate but deprioritized for now, not rejected."},
      {q:"Why isn't 'Rejected' a failure on the tester's part?", opts:["It always means the tester made a mistake","Some reported behavior turns out to be intended","Rejected bugs are always re-opened later","Rejected reports are not counted in any of the team's quality metrics"], correct:1, exp:"Rejected outcomes are a normal, healthy part of the process, not a tester error."},
      {q:"'Duplicate' status is used when...", opts:["A bug is found twice by the same tester","The same underlying issue is already tracked under a different ID","A bug affects two browsers","A bug has two severity levels"], correct:1, exp:"Duplicate marks link a new report to an existing, already-tracked issue."}
    ]
  },
  {
    id:"c10", num:10, title:"Bug Statuses", eyebrow:"Sector: Tracking",
    badge:"Status Steward",
    story:"The Handler: <b>\u201cA stale status is worse than no status at all — it actively lies to your team.\u201d</b>",
    objectives:["Know when to apply each standard status","Use statuses consistently as a team","Keep statuses current, not stale"],
    explainHTML:`
      <p>A bug's status should always reflect its <strong>current true state</strong>. Update it the moment that state changes — a stale status misleads everyone who glances at the tracker.</p>`,
    tip:"A status should always reflect the CURRENT true state — update it immediately, don't let statuses go stale.",
    mistake:"Leaving a bug's status unchanged for weeks after its real state has moved on, misleading anyone who checks the tracker.",
    example:"A bug fixed in code but still marked 'In Progress' for two weeks makes the whole team think it's still being worked on.",
    activity:{ type:"flashcards", instructions:"Flip each card to see exactly when that status should be used.",
      cards:[
        {front:"New", back:"Just reported, not yet reviewed by anyone."},
        {front:"In Progress", back:"A developer is actively working on the fix right now."},
        {front:"Fixed", back:"The developer believes it's resolved and ready for QA retest."},
        {front:"Retest", back:"QA is actively re-verifying the fix against the original steps."},
        {front:"Reopened", back:"Retest failed — the original issue still isn't actually fixed."},
        {front:"Closed", back:"Retest passed — the fix is confirmed and verified."}
      ]},
    quiz:[
      {q:"'Reopened' should be used when...", opts:["A bug is filed for the first time","QA's retest shows the original issue still isn't fixed","A developer starts working on a bug","A bug is rejected"], correct:1, exp:"Reopened signals a failed retest — the fix didn't actually work."},
      {q:"Why is a stale status harmful?", opts:["It isn't harmful at all","It misleads the team about the bug's real current state","It only affects the tester, no one else","Stale statuses auto-correct over time"], correct:1, exp:"Anyone checking the tracker relies on the status being accurate right now."},
      {q:"'Fixed' status means...", opts:["QA has verified the fix works","The developer thinks it is ready for a retest","The change is already live and customers can no longer see the bug","The bug is a duplicate"], correct:1, exp:"'Fixed' is the developer's claim, pending QA's independent retest."}
    ]
  },
  {
    id:"c11", num:11, title:"Root Cause Analysis", eyebrow:"Sector: Investigation",
    badge:"Root Cause Investigator",
    story:"The Handler: <b>\u201cFixing the symptom isn't the job, recruit. Finding why it happened is.\u201d</b>",
    objectives:["Distinguish a symptom from a root cause","Understand root cause analysis as looking past the observable failure","Recognize how good QA notes support the investigation"],
    explainHTML:`
      <p>A <strong>symptom</strong> is what you directly observe — the failure. A <strong>root cause</strong> is the actual underlying fault that produced it. Precise QA notes — exact conditions, patterns across reports, environment details — help the investigation reach the real root cause faster.</p>`,
    tip:"If the same symptom appears in multiple unrelated bug reports, that pattern itself is a clue pointing toward a shared root cause.",
    mistake:"Treating the first visible symptom as the root cause and stopping the investigation there.",
    example:"Symptom: 'checkout fails intermittently.' Real root cause: a race condition in the payment API under high concurrent load — not simply 'checkout is broken.'",
    activity:{ type:"cards", instructions:"Tag each statement as a Symptom or a Root Cause, then check your work.", tags:["Symptom","Root Cause"],
      items:[
        {label:"Checkout button doesn't respond when clicked", answer:"s1"},
        {label:"A race condition in the payment API under high load", answer:"s2"},
        {label:"Page shows a blank white screen", answer:"s1"},
        {label:"An unhandled null reference in the page's rendering code", answer:"s2"}
      ]},
    quiz:[
      {q:"A symptom is...", opts:["The underlying fault in the code","The observable failure a user or tester sees","Always the same as the root cause","A synonym for severity"], correct:1, exp:"A symptom is what's directly observed — the visible failure."},
      {q:"Why stop at the first visible symptom without investigating further?", opts:["That's the correct, complete approach","The real cause remains, so the bug comes back","Symptoms and root causes are identical","The team has to reopen the original requirement before it can be fixed"], correct:1, exp:"Stopping too early risks the same underlying problem resurfacing elsewhere."},
      {q:"How can good QA notes help root cause analysis?", opts:["They can't — only developers can find root causes","Precise patterns point toward the shared fault","Notes only matter for severity classification","They let the tester name the developer who introduced the fault"], correct:1, exp:"Detailed, precise observations are valuable clues in the investigation."}
    ]
  },
  {
    id:"c12", num:12, title:"Defect Triage", eyebrow:"Sector: Team Process",
    badge:"Triage Participant",
    story:"The Handler: <b>\u201cOnce a week, the whole team decides what actually gets worked on. Welcome to triage.\u201d</b>",
    objectives:["Understand the purpose of a defect triage meeting","Know the typical triage outcomes","Contribute useful, well-prepared input as QA"],
    explainHTML:`
      <p>A <strong>triage meeting</strong> is where the team reviews open defects and decides what happens next: fix now, add to the backlog, reject, defer, or request more information.</p>`,
    tip:"Come to triage with severity/priority already assessed and evidence attached — undecided, unclear bugs slow the whole meeting down for everyone.",
    mistake:"Showing up to triage with an incomplete bug report, forcing the team to spend meeting time re-investigating instead of deciding.",
    example:"A well-prepared bug with clear severity/priority and reproduction steps gets triaged in 30 seconds; an incomplete one derails the meeting for ten minutes.",
    activity:{ type:"decision", instructions:"Choose the correct triage outcome for this scenario.",
      scenario:"A cosmetic misalignment on a rarely-visited internal settings page is reported. Severity: Low. Priority: Low. What's the appropriate triage outcome?",
      options:[
        {label:"Fix immediately, ahead of all other work", correct:false, feedback:"Overreacting — this is low severity and low priority, not urgent."},
        {label:"Add to the backlog, to be picked up when there's spare capacity", correct:true, feedback:"Correct — a valid, low-impact issue belongs in the backlog, not urgent action."},
        {label:"Reject it outright and delete the report", correct:false, feedback:"It's a real (if minor) issue — rejecting implies it isn't valid at all, which isn't accurate here."}
      ]},
    quiz:[
      {q:"The main purpose of a triage meeting is to...", opts:["Assign blame for bugs","Review open defects and decide what happens to each one next","Replace the need for bug reports","Only discuss severity, never priority"], correct:1, exp:"Triage is where the team collectively decides next steps for each defect."},
      {q:"Why prepare severity/priority before attending triage?", opts:["It's not necessary — triage figures it out live","Undecided, unclear bugs slow the whole meeting down for everyone", "Only managers need this information","It replaces the need for reproduction steps"], correct:1, exp:"Pre-assessment keeps triage efficient for the whole team."},
      {q:"Which is a normal, valid triage outcome for a low-severity, low-priority bug?", opts:["Immediate emergency fix","Backlog it for later, when there's capacity","Permanent deletion with no record","Escalate to the CEO"], correct:1, exp:"Backlogging is the standard, healthy outcome for low-impact issues."}
    ]
  },
  {
    id:"c13", num:13, title:"Communicating with Developers", eyebrow:"Sector: Collaboration",
    badge:"Collaboration Officer",
    story:"The Handler: <b>\u201cThe words you choose decide whether a developer treats you as a partner or an annoyance.\u201d</b>",
    objectives:["Communicate defects factually and collaboratively, not accusatorially","Respond productively to 'Cannot Reproduce'","Keep communication focused on evidence"],
    explainHTML:`
      <p>Lead every conversation about a bug with evidence, not blame. When a developer says \u201cCannot Reproduce,\u201d the best next step is adding more precise environment details, a screen recording, or narrowing the exact conditions — not repeating the same vague claim.</p>`,
    tip:"Lead with evidence, not blame — 'here's what I observed and how to reproduce it' lands very differently than 'your code is broken.'",
    mistake:"Getting defensive or repeating the same unclear report when a developer says 'Cannot Reproduce' instead of adding more precise details or evidence.",
    example:"When a developer can't reproduce a bug, the best next step is adding exact environment details or a screen recording — not just re-asserting 'it's broken.'",
    activity:{ type:"sorting", instructions:"Sort each message into Clear & Professional or Vague & Unhelpful.",
      buckets:["Clear & Professional","Vague & Unhelpful"],
      items:[
        {label:"Here are the exact steps and a screen recording showing the issue", bucket:0},
        {label:"Your code is broken, please fix", bucket:1},
        {label:"This happens every time on Chrome 126, Windows 11", bucket:0},
        {label:"It just doesn't work", bucket:1},
        {label:"I've attached logs showing the exact error at 14:32", bucket:0},
        {label:"Fix this ASAP, this is unacceptable", bucket:1}
      ]},
    quiz:[
      {q:"When a developer says 'Cannot Reproduce,' the best response is...", opts:["Repeat the same original report unchanged","Add exact environment details and evidence","Escalate to their manager immediately","Close the report, and open it again if a customer complains"], correct:1, exp:"More precise, additional evidence is the constructive next step."},
      {q:"Leading a bug conversation with evidence rather than blame...", opts:["Makes no difference to the outcome","Builds a collaborative relationship instead of an adversarial one","Is only useful for senior QA engineers","Slows down bug resolution"], correct:1, exp:"Evidence-first communication fosters partnership rather than defensiveness."},
      {q:"Which message is clear and professional?", opts:["'Your code is broken, please fix'","'It fails for me every time, so the problem must be in your last change'","'Here are the exact steps and a recording'","'Fix this ASAP, unacceptable'"], correct:2, exp:"Specific, evidence-based communication is both clear and professional."}
    ]
  },
  {
    id:"c14", num:14, title:"Common Bug Reporting Mistakes", eyebrow:"Sector: Quality Control",
    badge:"Mistake Spotter",
    story:"The Handler: <b>\u201cLet's look at the mistakes that make senior QA engineers wince, and how to fix each one.\u201d</b>",
    objectives:["Recognize the most common bug reporting mistakes","Know the correct fix for each mistake","Apply these fixes automatically going forward"],
    explainHTML:`
      <p>Most weak bug reports fail in a small, predictable set of ways. Learning to recognize these patterns instantly is what separates a professional report from an amateur one.</p>`,
    tip:"Review your own report once before submitting, specifically checking it against this list of common mistakes.",
    mistake:"Believing a report is 'good enough' just because it mentions the problem — completeness and precision are what actually make it usable.",
    example:"\u201cIt doesn't work\u201d reports cost teams hours of back-and-forth that a single clear report would have prevented entirely.",
    activity:{ type:"memory", instructions:"Flip two cards to match each common mistake with its correct fix.",
      pairs:[
        {term:"Vague title", def:"Use a specific, searchable title describing what and where"},
        {term:"Missing repro steps", def:"Always include exact, numbered steps"},
        {term:"No environment info", def:"Always note browser, OS, and build version"},
        {term:"Guessing the root cause", def:"Report only the observed symptom, not a guess"}
      ]},
    quiz:[
      {q:"A vague title like 'Bug' should be fixed by...", opts:["Adding the severity and the reporter's name in front of it","Saying what is wrong, and where","Deleting the title field entirely","Copying another bug's title"], correct:1, exp:"Specificity is what makes a title actually useful."},
      {q:"Why is guessing the root cause in a bug report a mistake?", opts:["Root causes should never be discussed","A wrong guess can send the investigation off course","Testers should always guess causes","The bug tracker cannot store a root cause together with the test steps"], correct:1, exp:"Mixing observed fact with speculation can send the investigation in the wrong direction."},
      {q:"Missing environment information is a common mistake because...", opts:["It never matters","It forces others to guess or investigate which platform the bug applies to","Environment info is optional in every case","It makes reports too long"], correct:1, exp:"Missing environment details create real confusion and wasted investigation time."}
    ]
  },
  {
    id:"c15", num:15, title:"Mini Company Simulation", eyebrow:"Sector: Practice Run",
    badge:"Team Operative",
    story:"The Handler: <b>\u201cOne more practice run before your real assignment. You're on the team now — act like it.\u201d</b>",
    objectives:["Apply the full defect management workflow to a realistic scenario","Make the same judgment calls a working QA engineer makes daily","Reinforce the complete pipeline from discovery to retest"],
    explainHTML:`
      <p>The complete defect management workflow: <strong>Find Defect \u2192 Reproduce \u2192 Write Bug Report \u2192 Classify Severity/Priority \u2192 Triage \u2192 Track Through Lifecycle \u2192 Communicate with Developer \u2192 Retest</strong>.</p>`,
    tip:"When a scenario feels ambiguous, default to more evidence and more precision — it's rarely wrong to over-document, but it's often costly to under-document.",
    mistake:"Rushing through the workflow under simulated time pressure and skipping documentation steps — exactly the trap real QA engineers face under deadline pressure.",
    example:"A developer says 'Cannot Reproduce' on a rushed, vague report — the fix is always more precision, never repeating the same vague claim louder.",
    activity:{ type:"order", instructions:"Arrange the full defect management workflow in the correct order.",
      items:["Find Defect","Reproduce","Write Bug Report","Classify Severity/Priority","Triage","Track Through Lifecycle","Communicate with Developer","Retest"]},
    quiz:[
      {q:"What comes immediately after writing the bug report in this workflow?", opts:["Assign it to the developer who wrote the code","Classify severity and priority","Find Defect","Triage"], correct:1, exp:"Classification happens right after documenting the defect, before triage."},
      {q:"Where does 'Retest' fall in the complete workflow?", opts:["First","Immediately after finding the defect","Last, after the fix and communication steps","It isn't part of the workflow"], correct:2, exp:"Retest confirms the fix works, closing out the full cycle."},
      {q:"Under simulated time pressure, the safest default is to...", opts:["Skip documentation to move faster","Keep the evidence precise, even if it is slower","Guess the root cause to save time","File everything as Critical, and lower the severity after the release"], correct:1, exp:"Under-documentation is costlier in the long run than the extra time precision takes."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"bugspot", label:"Stage 1 — Exploratory Testing",
    intro:"NimbusCart's Edit Profile page is live for testing. Explore it and click on anything that looks wrong.",
    cfg:{
      uiHTML: `
        <div class="mu-t">NimbusCart — Edit Profile</div>
        <div class="mu-field"><label>Display Name</label><input class="mu-input" value="Alexandra Whitmore-Sinclair"></div>
        <div class="mu-field"><label>Email</label><input class="mu-input" value="not-an-email"></div>
        <button class="mu-btn" id="bug-btn">Save Changes</button>
        <div class="mu-hint">Hint: check whether the email format is actually being validated, and whether long names are handled safely.</div>
      `,
      hotspots:[{sel:".mu-field",nth:1},{sel:".mu-field",nth:0}]
    }},
  { key:"decision-evidence", label:"Stage 2 — Record Evidence",
    intro:"Choose the strongest evidence to attach to your report on the email validation issue.",
    cfg:{ scenario:"Which evidence best supports your bug report?",
      options:[
        {label:"A screenshot showing 'not-an-email' entered in the Email field with Save Changes clicked and no validation error shown", correct:true, feedback:"Correct — direct visual proof of the exact issue, with the input and outcome both visible."},
        {label:"\"I just remember it happening earlier\"", correct:false, feedback:"Memory alone isn't verifiable evidence — always capture the moment directly."},
        {label:"A screenshot of the NimbusCart homepage", correct:false, feedback:"Unrelated to the actual issue — doesn't support this specific report."}
      ]}},
  { key:"reportbuilder", label:"Stage 3 — Write the Bug Report",
    intro:"Write a complete, professional bug report for the email validation issue.",
    cfg:{
      scenario:"Bug: the Email field accepts clearly invalid input (e.g. 'not-an-email') with no validation error, and saves successfully.",
      fields:[
        {key:"title", label:"Title",
          options:[
            {text:"Email bug", tier:"weak", feedback:"Too vague — doesn't say what's actually wrong."},
            {text:"Email field has a problem", tier:"ok", feedback:"Better, but still not specific about the exact failure."},
            {text:"Edit Profile: invalid email format ('not-an-email') is accepted with no validation error", tier:"best", feedback:"Specific and immediately understandable."}
          ]},
        {key:"env", label:"Environment",
          options:[
            {text:"My laptop", tier:"weak", feedback:"Not usable — no browser, OS, or version."},
            {text:"Chrome", tier:"ok", feedback:"Better, but still missing OS and build version."},
            {text:"Chrome 126, macOS 14, staging environment, build v4.1.0", tier:"best", feedback:"Complete and precise."}
          ]},
        {key:"steps", label:"Reproduction Steps",
          options:[
            {text:"Try entering a bad email", tier:"weak", feedback:"No numbered steps — not reproducible."},
            {text:"Go to Edit Profile, change the email, save", tier:"ok", feedback:"Missing the exact invalid value used."},
            {text:"1) Go to Edit Profile 2) Enter 'not-an-email' in the Email field 3) Click Save Changes 4) Observe the result", tier:"best", feedback:"Precise, numbered, and fully reproducible."}
          ]},
        {key:"expected", label:"Expected Result",
          options:[
            {text:"It should be validated", tier:"weak", feedback:"Not specific about what validation should look like."},
            {text:"An error appears", tier:"ok", feedback:"Better, but doesn't state the exact expected message/behavior."},
            {text:"A validation error appears stating the email format is invalid, and the change is not saved", tier:"best", feedback:"Specific and fully observable."}
          ]},
        {key:"actual", label:"Actual Result",
          options:[
            {text:"It doesn't validate", tier:"weak", feedback:"Not specific about what was actually observed."},
            {text:"No error shows up", tier:"ok", feedback:"Better, but missing whether the save actually succeeded."},
            {text:"No validation error appears, and the invalid email is saved successfully to the profile", tier:"best", feedback:"Precise and fully observed, with no guessed cause."}
          ]},
        {key:"severity", label:"Severity",
          options:[
            {text:"Low", tier:"weak", feedback:"Understated — this lets bad data into the system for every user."},
            {text:"Medium", tier:"ok", feedback:"Closer, but this is a core data-integrity failure, not a minor issue."},
            {text:"High", tier:"best", feedback:"Correct — accepting invalid data with zero validation is a serious functional gap."}
          ]},
        {key:"priority", label:"Priority",
          options:[
            {text:"Low", tier:"weak", feedback:"This affects every user editing their profile — it shouldn't wait."},
            {text:"Medium", tier:"ok", feedback:"Closer, but broken validation like this needs urgent attention."},
            {text:"High", tier:"best", feedback:"Correct — this should be addressed urgently before more bad data accumulates."}
          ]}
      ]
    }},
  { key:"decision-classify2", label:"Stage 4 — Classify the Second Defect",
    intro:"Classify the Display Name truncation issue you also found.",
    cfg:{ scenario:"The Display Name field silently truncates names longer than 20 characters with no warning, losing part of the user's name. How should this be classified?",
      options:[
        {label:"Medium Severity / Medium Priority — real, silent data loss, but it doesn't block core purchasing flows", correct:true, feedback:"Correct — a real issue worth fixing soon, but it isn't as severe or urgent as broken data validation blocking core functionality."},
        {label:"Low Severity / Low Priority — it's just a display thing, ignore it", correct:false, feedback:"This understates it — silently losing part of a user's name without warning is real data loss, not just cosmetic."},
        {label:"High Severity / High Priority — this alone should block the release", correct:false, feedback:"This overstates it relative to the email validation bug, which is more severe and more urgent."}
      ]}},
  { key:"decision-lifecycle", label:"Stage 5 — Move Through the Defect Lifecycle",
    intro:"The developer marks the email validation bug as Fixed.",
    cfg:{ scenario:"What should you do next, before considering this bug Closed?",
      options:[
        {label:"Close it immediately since the developer said it's fixed", correct:false, feedback:"Incorrect — closing without independent verification skips QA's core responsibility."},
        {label:"Retest against the original reproduction steps to confirm the fix actually works, then close if verified", correct:true, feedback:"Correct — independent retest is required before closing any bug."},
        {label:"Ignore it and move on to something else", correct:false, feedback:"Incorrect — an unverified 'Fixed' status shouldn't be left unchecked."}
      ]}},
  { key:"decision-triage", label:"Stage 6 — Defect Triage",
    intro:"During triage, the team discusses the truncation bug (Medium Severity / Medium Priority).",
    cfg:{ scenario:"What's the appropriate triage outcome for this bug?",
      options:[
        {label:"Fix it immediately, ahead of all other work", correct:false, feedback:"Overreacting for a Medium/Medium issue — this isn't the most urgent thing on the board."},
        {label:"Add it to the backlog for the next sprint, appropriately prioritized", correct:true, feedback:"Correct — a real, valid issue that doesn't need to block anything right now."},
        {label:"Reject it and ignore it permanently", correct:false, feedback:"Incorrect — it's a real, valid defect, not something to dismiss."}
      ]}},
  { key:"decision-release", label:"Stage 7 — Release Decision",
    intro:"Release is scheduled for tomorrow. The email validation bug (High/High) is still open; the truncation bug (Medium/Medium) has already been triaged to next sprint.",
    cfg:{ scenario:"What's the correct release recommendation?",
      options:[
        {label:"Block the release until the email validation bug is fixed and verified", correct:true, feedback:"Correct — a High severity, High priority data-integrity bug is a legitimate release blocker."},
        {label:"Ship anyway — nobody will notice", correct:false, feedback:"Incorrect — shipping a known high-severity data-integrity bug risks real harm and trust."},
        {label:"Block the release until both bugs are fixed", correct:false, feedback:"Overcautious — the truncation bug was already appropriately triaged to next sprint and doesn't need to block this release."}
      ]}}
];

return {
  lead: "Your fourth assignment as a QA OPS recruit. Learn to find, document, classify, and track defects like a working QA Engineer at a real software company.",
  brief: "by the end of this module you'll be able to find defects through close observation, write complete professional bug reports, classify severity and priority under pressure, navigate the full defect life cycle, contribute to triage, and communicate with developers like a real teammate.",
  outcomes: ["15 hands-on chapters, each with a unique interactive exercise","A full interactive Bug Report Simulator with itemized feedback","A realistic Final Boss investigation into NimbusCart's Edit Profile page, ending in a release decision"],
  chapters: CHAPTERS,
  final: { title: "The NimbusCart Edit Profile Investigation", stages: BOSS_STAGES,
    debrief: "You explored the feature, found both hidden defects, recorded evidence, wrote a professional bug report, classified severity and priority, tracked a fix through the defect lifecycle, contributed to triage, and made the correct release call — exactly like a working QA Engineer." }
};
});
