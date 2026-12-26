/* Case File 01. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m01", function (h) {
const CHAPTERS = [
  {
    id: "l1", num: 1, title: "What Is Software?",
    eyebrow: "Sector: Basics",
    story: "The Handler drops a thin folder on the table. <b>\u201cBefore you can test anything, recruit, you need to know exactly what you're testing.\u201d</b> Case File 01 begins with the most basic question in the business.",
    objectives: [
      "Define software in plain, non-technical language",
      "Tell software apart from hardware",
      "Recognize the major categories of software (web, mobile, desktop, embedded)"
    ],
    explainHTML: `
      <p><strong>Software</strong> is a set of instructions — code — that tells a physical device (the <strong>hardware</strong>) what to do. Hardware is the machine you can touch: a phone, a laptop, a payment terminal. Software is what makes that machine actually <em>do</em> something useful.</p>
      <p>Without software, a phone is an expensive paperweight. Software is what turns raw hardware into Instagram, into a banking app, into the traffic-light controller at an intersection.</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">Web Software</div><div class="v">Runs in a browser — e.g. an online store</div></div>
        <div class="callout"><div class="k">Mobile Software</div><div class="v">Apps built for phones/tablets</div></div>
        <div class="callout"><div class="k">Desktop Software</div><div class="v">Installed programs on a PC</div></div>
        <div class="callout"><div class="k">Embedded Software</div><div class="v">Code inside devices — ATMs, cars, elevators</div></div>
      </div>`,
    tip: "When someone reports a problem, ask which layer it is in: the device, the network or the software.",
    mistake: "Calling every problem a software bug. A dead battery is not a defect in the app.",
    example: "A smartwatch is hardware. The step-counting app running on it is software. Same device — completely different job for each part.",
    activity: {
      type: "cards",
      instructions: "Decide for each item: <b>Hardware</b> or <b>Software</b>. Then check your work.",
      items: [
        {label:"Laptop body", answer:"hw"}, {label:"Photo editing app", answer:"sw"},
        {label:"Keyboard", answer:"hw"}, {label:"Mobile banking app", answer:"sw"},
        {label:"RAM stick", answer:"hw"}, {label:"Video streaming app", answer:"sw"},
        {label:"Router", answer:"hw"}, {label:"Word processor", answer:"sw"}
      ]
    },
    quiz: [
      { q:"Which of these is software?", opts:["Motherboard","USB cable","A mobile banking app","Graphics card"], correct:2,
        exp:"The motherboard, cable, and graphics card are all physical hardware. The banking app is code running on the hardware — that's software." },
      { q:"What's the best plain-language definition of software?", opts:["Any device with a screen","Instructions that tell hardware what to do","The box a program comes in","A brand of computer"], correct:1,
        exp:"Software is instructions (code) — it directs hardware on what to do." },
      { q:"Which pair correctly matches hardware with the software running on it?", opts:["Keyboard ↔ Keyboard","Phone (hardware) ↔ WhatsApp (software)","RAM ↔ RAM","Mouse ↔ Mouse"], correct:1,
        exp:"A phone is the physical device; WhatsApp is the code running on top of it." }
    ]
  },
  {
    id:"l2", num:2, title:"What Is Quality?",
    eyebrow:"Sector: Basics",
    story:"The Handler taps the folder. <b>\u201cIn this line of work, 'good' isn't an opinion — it's something you can point to and measure.\u201d</b>",
    objectives:[
      "Define quality in general (non-software) terms",
      "Understand quality as 'fitness for purpose', not 'perfection'",
      "See why quality is contextual"
    ],
    explainHTML:`
      <p><strong>Quality</strong> is the degree to which something meets the needs and expectations it was built for. It is <em>not</em> the same as \u201cexpensive\u201d, \u201cfancy\u201d, or \u201cflawless\u201d.</p>
      <p>A product has high quality when it reliably does the job it was designed to do, for the people it was designed for. A race car and a family minivan can both be \u201chigh quality\u201d — they just have to succeed at very different jobs.</p>
      <div class="example-box"><span class="tag">Key idea</span>Quality = fitness for purpose, judged against real expectations — not a fixed checklist of luxury features.</div>`,
    tip: "Ask 'good for whom, and for what?' before you call anything high quality.",
    mistake: "Treating quality as perfection. A product can have small flaws and still serve its purpose well.",
    example:"A $6 umbrella that survives a storm without flipping inside-out has higher quality, for its purpose, than a $60 umbrella that breaks on the first windy day.",
    activity:{
      type:"sorting",
      instructions:"Put each statement into the bucket where it belongs: <b>Sign of Quality</b> or <b>Not a Sign of Quality</b>.",
      buckets:["Sign of Quality","Not a Sign of Quality"],
      items:[
        {label:"The app does what it promises, reliably", bucket:0},
        {label:"The app crashes at random", bucket:1},
        {label:"It's the most expensive option on the market", bucket:1},
        {label:"It loads quickly and works as expected", bucket:0},
        {label:"It has the flashiest logo", bucket:1},
        {label:"It consistently meets the user's real needs", bucket:0}
      ]
    },
    quiz:[
      { q:"Which best defines quality?", opts:["Having the most features","Being the most expensive","Meeting real needs and expectations reliably","Winning design awards"], correct:2,
        exp:"Quality is about reliably meeting the needs it was built for — not price or feature count." },
      { q:"True or false: a cheap product can have higher quality than an expensive one.", opts:["True — quality is about fitness for purpose","False — price always determines quality"], correct:0,
        exp:"A cheap product that reliably does its job can absolutely out-perform an expensive one that doesn't." },
      { q:"A delivery app is fast but frequently sends orders to the wrong address. Is it high quality?", opts:["Yes, because it's fast","No, because it fails at its core purpose","Yes, because speed is all that matters","Impossible to know"], correct:1,
        exp:"Speed alone doesn't make something fit for purpose — getting the order right is the core job here." }
    ]
  },
  {
    id:"l3", num:3, title:"What Is Software Quality?",
    eyebrow:"Sector: Fundamentals",
    story:"The Handler narrows the lens. <b>\u201cGeneral quality is one thing. Software quality has specific dimensions you'll be graded on for the rest of your career.\u201d</b>",
    objectives:[
      "Name the core dimensions of software quality",
      "Explain each dimension in plain language",
      "Recognize that these dimensions often trade off against each other"
    ],
    explainHTML:`
      <p>Software quality isn't one thing — it's several dimensions working together:</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">Functionality</div><div class="v">Does it do what was promised?</div></div>
        <div class="callout"><div class="k">Reliability</div><div class="v">Does it keep working without crashing?</div></div>
        <div class="callout"><div class="k">Usability</div><div class="v">Is it easy and pleasant to use?</div></div>
        <div class="callout"><div class="k">Performance</div><div class="v">Is it fast and responsive?</div></div>
        <div class="callout"><div class="k">Security</div><div class="v">Is data protected from misuse?</div></div>
        <div class="callout"><div class="k">Maintainability</div><div class="v">Can it be fixed/updated easily?</div></div>
        <div class="callout"><div class="k">Portability</div><div class="v">Does it work across devices/environments?</div></div>
      </div>
      <p>These dimensions can pull against each other — a feature that boosts security might slow things down. Part of the QA job is spotting which dimension is failing.</p>`,
    tip: "Name the quality dimension in your report. 'Usability' or 'performance' tells the team who should look.",
    mistake: "Checking only whether a feature works, and forgetting whether it is fast, safe and easy to use.",
    example:"A messaging app might be blazing fast (great performance) but store your messages in plain text (poor security). High on one dimension, low on another.",
    activity:{
      type:"matching",
      instructions:"Click a dimension on the left, then click its matching definition on the right.",
      pairs:[
        {term:"Functionality", def:"Does what it was promised to do"},
        {term:"Reliability", def:"Keeps working without crashing"},
        {term:"Usability", def:"Easy and pleasant to use"},
        {term:"Security", def:"Protects user data from misuse"},
        {term:"Portability", def:"Works across different devices"}
      ]
    },
    quiz:[
      { q:"An app that's easy to navigate demonstrates strong...", opts:["Usability","Portability","Maintainability","Functionality"], correct:0, exp:"Ease of use is the definition of usability." },
      { q:"An app that works equally well on iOS, Android, and web demonstrates...", opts:["Security","Portability","Reliability","Functionality"], correct:1, exp:"Working across environments/devices is portability." },
      { q:"A banking app that exposes customer data to attackers is failing on...", opts:["Performance","Usability","Security","Portability"], correct:2, exp:"Protecting data is the security dimension." }
    ]
  },
  {
    id:"l4", num:4, title:"Why Bugs Exist",
    eyebrow:"Sector: Fundamentals",
    story:"The Handler slides over a \u201cwanted poster\u201d with a cartoon insect on it. <b>\u201cEvery recruit asks the same thing: why can't we just build it right the first time?\u201d</b>",
    objectives:[
      "Define what a bug/defect is",
      "Explain the common causes of bugs",
      "Understand why 100% bug-free software is virtually impossible"
    ],
    explainHTML:`
      <p>A <strong>bug</strong> (or <strong>defect</strong>) is a gap between what the software actually does and what it was expected to do. Bugs are introduced by people — not because they're careless, but because software is built by humans working under real-world conditions:</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">Misunderstood requirements</div><div class="v">The request was unclear or got lost in translation</div></div>
        <div class="callout"><div class="k">Human error in code</div><div class="v">A typo or a wrong assumption</div></div>
        <div class="callout"><div class="k">Untested edge cases</div><div class="v">A rare input/combination nobody checked</div></div>
        <div class="callout"><div class="k">Changing requirements</div><div class="v">Scope shifted mid-build</div></div>
        <div class="callout"><div class="k">Sheer complexity</div><div class="v">Millions of possible input/state combinations</div></div>
      </div>
      <p>Bugs aren't a sign of a bad developer — they're an inevitable side effect of humans building complex systems under deadlines. That's exactly why QA exists.</p>`,
    tip: "When you find one bug, look around it. Defects tend to sit close together.",
    mistake: "Blaming the developer. Most bugs start as a misunderstanding, not as carelessness.",
    example:"An 'off-by-one' mistake — a common type of bug — can cause a list to silently drop its very last item, even though the code 'looks' correct at a glance.",
    activity:{
      type:"bugspot",
      uiHTML:`<div style="font-weight:700;font-size:16px">NimbusCart checkout</div><span class="mu-badge">NEW</span>
        <div class="mu-row"><span>Wireless Headphones</span><span>$49.00</span></div><div class="mu-row"><span>Phone Case</span><span>$12.00</span></div>
        <div class="mu-row mu-total"><span>Total</span><span>$71.00</span></div><span class="mu-btn">Sbumit Order</span>`,
      hotspots:[{top:108,left:12,right:12,height:34},{top:152,left:14,width:140,height:42},{top:4,right:4,width:62,height:28}],
      done:"Three of three: $49 + $12 is $61, the button is misspelled, and the badge sits on top of the layout.",
      instructions:"This is a mock checkout screen for the fictional store <b>NimbusCart</b>. Click on anything that looks wrong."
    },
    quiz:[
      { q:"What is a bug, precisely?", opts:["Any line of code","A gap between expected and actual behavior","A crash only","A missing feature"], correct:1, exp:"A bug is any mismatch between what should happen and what actually happens — not just crashes." },
      { q:"Why do bugs happen even with skilled developers?", opts:["Developers are usually careless","Software complexity + human error make bugs inevitable","Bugs are added on purpose","Only junior developers write bugs"], correct:1, exp:"Complexity and normal human error make some bugs unavoidable — that's the whole reason QA exists." },
      { q:"Which of these is a common bug cause?", opts:["A requirement that was never clearly written down","Using a fast internet connection","Having too many testers","Writing comments in code"], correct:0, exp:"Unclear requirements are one of the most common root causes of bugs." }
    ]
  },
  {
    id:"l5", num:5, title:"What Is Software Testing?",
    eyebrow:"Sector: Fundamentals",
    story:"The Handler leans in. <b>\u201cBugs exist. So what's our job? It's not to make bugs impossible — it's to hunt them down before the customer does.\u201d</b>",
    objectives:[
      "Define software testing",
      "Distinguish testing (finding issues) from debugging (fixing them)",
      "Understand testing gathers evidence — it doesn't guarantee perfection"
    ],
    explainHTML:`
      <p><strong>Software testing</strong> is the process of executing or examining software to find defects and check whether it meets its requirements. It's an investigation, not a guarantee.</p>
      <p>Testing and debugging are different jobs: <strong>testers find and report</strong> problems; <strong>developers debug</strong> — they investigate the code and fix the root cause. A crucial early idea in this field: <em>testing shows the presence of defects — it can never prove their absence.</em> No amount of testing can promise a system is 100% bug-free; it can only build confidence.</p>`,
    tip: "Before you test, write down what you want to learn. It turns clicking into testing.",
    mistake: "Believing testing proves that there are no bugs. It can only show the ones you find.",
    example:"Engineers load-test a bridge before it opens to traffic. That doesn't guarantee the bridge can never fail — it gives strong evidence it's safe enough for its intended use.",
    activity:{
      type:"fillblank",
      instructions:"Complete the definition using the word bank.",
      bank:["executing","defects","guarantee","evidence"],
      sentence:["Software testing is the process of","BLANK1","or examining software to find","BLANK2","and check requirements. Testing builds","BLANK3","of quality — it can never fully","BLANK4","a bug-free product."],
      answers:{BLANK1:"executing", BLANK2:"defects", BLANK3:"evidence", BLANK4:"guarantee"}
    },
    quiz:[
      { q:"What's the difference between testing and debugging?", opts:["They're the same thing","Testing finds issues; debugging fixes them","Debugging finds issues; testing fixes them","Testing is only done by developers"], correct:1, exp:"Testers find and report defects; developers debug — investigate and fix the root cause." },
      { q:"Testing can prove a system has zero bugs.", opts:["True","False — testing can only show defects exist, never prove their total absence"], correct:1, exp:"This is a foundational testing principle: testing shows presence of defects, not absence." },
      { q:"Why do engineers load-test a bridge before opening it?", opts:["To guarantee it will never fail","To build strong evidence it's safe for its intended use","Because it's required by tradition","To make the bridge look better"], correct:1, exp:"Testing builds confidence/evidence — it doesn't issue guarantees." }
    ]
  },
  {
    id:"l6", num:6, title:"Why QA Matters",
    eyebrow:"Sector: Business Impact",
    story:"The Handler opens a case file marked <b>\u201cLOSSES.\u201d</b> <em>\u201cLet me show you what happens when nobody catches the bug in time.\u201d</em>",
    objectives:[
      "Explain how the cost of a bug changes depending on when it's found",
      "Connect QA to real business outcomes, not just 'catching mistakes'",
      "Understand QA as risk management"
    ],
    explainHTML:`
      <p>The cost of fixing a bug rises sharply the later it's discovered. A bug caught while writing requirements might cost minutes to correct. The same bug, found after customers hit it in production, can mean emergency fixes, refunds, lost trust, bad reviews — and in some industries, real safety risk.</p>
      <div class="example-box"><span class="tag">Key idea</span>QA isn't just about catching mistakes — it's risk management that protects revenue, reputation, and in some domains, human safety.</div>`,
    tip: "Explain a bug by its cost: how many customers, how much money, what risk.",
    mistake: "Thinking QA only matters at the end. The cheapest bug is the one found in the requirement.",
    example:"A checkout bug found in a test environment days before a big sale costs a quick fix. The same bug found live, during the sale, costs lost orders, refunds, and a scramble under pressure.",
    activity:{
      type:"decision",
      instructions:"Read each scenario and choose the stage where catching the bug would cost the business the least.",
      scenario:"Your team is about to launch a new payment feature. A subtle bug means some transactions get charged twice. When is it cheapest to catch this?",
      options:[
        {label:"While writing the requirements, before any code is written", correct:true, feedback:"Correct — the earlier a bug is caught, the cheaper it is to fix. Catching it at the requirements stage costs almost nothing."},
        {label:"After thousands of customers have already been double-charged", correct:false, feedback:"This is the most expensive scenario: refunds, support tickets, lost trust, and emergency fixes."},
        {label:"During a live TV ad campaign for the feature", correct:false, feedback:"Also extremely costly — maximum visibility, maximum damage to reputation."}
      ]
    },
    quiz:[
      { q:"When is a bug generally cheapest to fix?", opts:["After release, once customers report it","The earlier it's found in the process — ideally at requirements/design","It doesn't matter when it's found","Only during a scheduled test phase"], correct:1, exp:"The earlier a bug is caught, the less it costs to fix — this is a core reason QA is involved early." },
      { q:"QA's value to a business is mainly about...", opts:["Making developers look bad","Managing risk to protect revenue, reputation, and users","Slowing down releases for no reason","Replacing project managers"], correct:1, exp:"QA protects the business by reducing risk before it becomes expensive." },
      { q:"A production bug that reaches thousands of users typically costs...", opts:["Less than catching it early","About the same as catching it early","Significantly more than catching it early","Nothing, since it's already released"], correct:2, exp:"Bugs found late are the most expensive — support costs, refunds, reputational damage." }
    ]
  },
  {
    id:"l7", num:7, title:"Who Is a QA Engineer?",
    eyebrow:"Sector: The Role",
    story:"The Handler pulls out a blank badge and slides it toward you. <b>\u201cThis is who you're becoming. Let's get the myths out of the way first.\u201d</b>",
    objectives:[
      "Describe a QA engineer's real day-to-day responsibilities",
      "Bust common myths about the role",
      "Understand QA as a mindset, not just a task"
    ],
    explainHTML:`
      <p>A QA engineer designs test strategies, writes and executes test cases, files clear bug reports, automates repetitive checks, and advocates for the end user throughout the entire project — not just at the very end.</p>
      <p>QA collaborates constantly: with product managers to clarify requirements, with developers to understand intended behavior, with designers to catch UX edge cases before they ship.</p>`,
    tip: "Practise explaining a problem in two sentences. You will do it many times a day.",
    mistake: "Thinking the job is to break things. The job is to give the team information it can act on.",
    example:"A QA engineer's day might include reviewing a new feature's requirements for gaps, writing test cases for it, running an automated regression suite, and filing three clearly written bug reports — all before lunch.",
    activity:{
      type:"flashcards",
      instructions:"Flip each card to see if the statement is a Fact or a Myth about QA engineers.",
      cards:[
        {front:"QA engineers just click around randomly.", back:"Myth — QA follows structured strategies, test design techniques, and planned coverage, not random clicking.", myth:true},
        {front:"QA engineers only test at the very end of a project.", back:"Myth — good QA is involved from the requirements stage onward, catching issues early.", myth:true},
        {front:"QA engineers write clear, reproducible bug reports.", back:"Fact — a great bug report is one of the most valuable things a QA engineer produces.", myth:false},
        {front:"QA engineers automate repetitive checks to save time.", back:"Fact — automation frees testers to focus on deeper, more valuable exploratory testing.", myth:false},
        {front:"Anyone can do QA with zero training.", back:"Myth — QA requires real skills: test design, tooling, technical understanding, and communication.", myth:true},
        {front:"QA engineers advocate for the end user.", back:"Fact — QA is often the strongest voice in the room for 'will a real user understand this?'", myth:false}
      ]
    },
    quiz:[
      { q:"What does a QA engineer mainly produce, besides pass/fail results?", opts:["Marketing copy","Clear, reproducible bug reports and test coverage","Company financial reports","Hardware designs"], correct:1, exp:"Bug reports and test coverage are core QA deliverables." },
      { q:"When should QA ideally get involved in a project?", opts:["Only after the code is finished","From the requirements stage onward","Only during the final week","Never — QA is optional"], correct:1, exp:"Early involvement lets QA catch issues while they're cheap to fix." },
      { q:"True or false: automation replaces the need for human testers entirely.", opts:["True","False — automation handles repetitive checks, humans handle exploratory and judgment-based testing"], correct:1, exp:"Automation is a tool that frees testers for higher-value work, not a full replacement." }
    ]
  },
  {
    id:"l8", num:8, title:"Software Development Lifecycle",
    eyebrow:"Sector: The Big Picture",
    story:"The Handler unrolls a large timeline across the table. <b>\u201cZoom out. This is the whole journey a piece of software takes — from idea to your grandmother using it.\u201d</b>",
    objectives:[
      "Name the six core SDLC phases",
      "Explain what happens at each phase",
      "Understand that QA touches nearly every phase, not just 'testing'"
    ],
    explainHTML:`
      <p>The <strong>Software Development Lifecycle (SDLC)</strong> is the standard sequence a software project moves through:</p>
      <div class="callout-grid">
        <div class="callout"><div class="k">1. Requirements</div><div class="v">Define what needs to be built</div></div>
        <div class="callout"><div class="k">2. Design</div><div class="v">Plan the architecture and UX</div></div>
        <div class="callout"><div class="k">3. Development</div><div class="v">Write the actual code</div></div>
        <div class="callout"><div class="k">4. Testing</div><div class="v">Verify it works and meets requirements</div></div>
        <div class="callout"><div class="k">5. Deployment</div><div class="v">Release it to real users</div></div>
        <div class="callout"><div class="k">6. Maintenance</div><div class="v">Fix issues and improve after launch</div></div>
      </div>
      <p>A common myth is that QA only lives in phase 4. In reality, good QA reviews requirements for ambiguity, flags design risks, and keeps testing throughout maintenance too.</p>`,
    tip: "Join the requirements meeting. A question asked there costs a minute; the same question in production costs a week.",
    mistake: "Assuming testing is one phase between coding and release. It belongs in every phase.",
    example:"Building a food delivery app moves through: gathering requirements from restaurant partners, designing the ordering flow, coding it, testing it, launching it, then patching bugs and adding features afterward.",
    activity:{
      type:"order",
      instructions:"Put the phases into the correct order, from first to last.",
      items:["Requirements","Design","Development","Testing","Deployment","Maintenance"]
    },
    quiz:[
      { q:"Which phase comes immediately after Design in the SDLC?", opts:["Deployment","Development","Maintenance","Requirements"], correct:1, exp:"After planning the design, the team writes the actual code — Development." },
      { q:"QA's involvement in the SDLC is best described as...", opts:["Limited only to the Testing phase","Spread across nearly every phase, from requirements to maintenance","Only happening after deployment","Not part of the SDLC at all"], correct:1, exp:"QA touches requirements review, design risk-flagging, testing, and post-release maintenance." },
      { q:"What happens in the Maintenance phase?", opts:["Writing the first line of code","Gathering initial requirements","Fixing issues and improving the product after launch","Designing the UI for the first time"], correct:2, exp:"Maintenance is ongoing fixes and improvements after the software is live." }
    ]
  },
  {
    id:"l9", num:9, title:"Software Testing Lifecycle",
    eyebrow:"Sector: The Big Picture",
    story:"The Handler zooms the map in on just phase four. <b>\u201cTesting isn't one step — it's its own mini-project, with its own phases. This is the tester's world.\u201d</b>",
    objectives:[
      "Name the six STLC phases",
      "Map each STLC phase to where it fits inside the SDLC",
      "Understand STLC as the tester's own planning process"
    ],
    explainHTML:`
      <p>The <strong>Software Testing Lifecycle (STLC)</strong> is nested inside the SDLC's Testing phase (though real work often starts earlier). It has its own six phases:</p>
      <p>Requirement Analysis \u2192 Test Planning \u2192 Test Case Design \u2192 Environment Setup \u2192 Test Execution \u2192 Test Closure.</p>
      <p>Click each node in the diagram below to learn what happens at that stage.</p>`,
    tip: "Agree on exit criteria before execution starts, while nobody is under pressure.",
    mistake: "Starting to run tests before the plan and the environment are ready.",
    example:"Before testing a new login screen, a tester analyzes the requirement ('users must log in with email + password'), plans the approach, designs test cases for valid/invalid logins, sets up a test environment, executes the tests, then closes out with a summary report.",
    activity:{
      type:"diagram",
      instructions:"Click through all six nodes in order to reveal what happens at each STLC phase.",
      nodes:[
        {label:"Requirement Analysis", detail:"Testers study requirements to understand what's testable and identify gaps or ambiguities."},
        {label:"Test Planning", detail:"Define scope, approach, resources, timeline, and risks for the testing effort."},
        {label:"Test Case Design", detail:"Write detailed test cases and identify the test data needed."},
        {label:"Environment Setup", detail:"Prepare the test environment — servers, data, configurations — separate from production."},
        {label:"Test Execution", detail:"Run the test cases, log results, and report any bugs found."},
        {label:"Test Closure", detail:"Summarize results, evaluate coverage, and document lessons learned."}
      ]
    },
    quiz:[
      { q:"Which STLC phase comes right before Test Execution?", opts:["Test Closure","Environment Setup","Requirement Analysis","Test Planning"], correct:1, exp:"The environment must be ready before tests can be executed." },
      { q:"What's the main purpose of the Test Closure phase?", opts:["Writing the first test case","Summarizing results and evaluating coverage after execution", "Setting up test servers","Analyzing requirements for the first time"], correct:1, exp:"Test Closure wraps up the cycle with a summary and lessons learned." },
      { q:"Where does STLC fit relative to the SDLC?", opts:["It replaces the SDLC entirely","It's a separate, unrelated process","It's the tester-focused process nested mainly within the SDLC's Testing phase","It only happens before the SDLC starts"], correct:2, exp:"STLC is the detailed testing process that lives inside (and around) the SDLC's Testing phase." }
    ]
  },
  {
    id:"l10", num:10, title:"QA Terminology",
    eyebrow:"Sector: Field Dictionary",
    story:"The Handler hands over one final folder. <b>\u201cLast one. Every agent in this business speaks the same shorthand — learn it and you'll never get lost in a meeting again.\u201d</b>",
    objectives:[
      "Define the core recurring QA terms used on the job",
      "Distinguish severity from priority",
      "Distinguish QA from QC"
    ],
    explainHTML:`
      <div class="callout-grid">
        <div class="callout"><div class="k">Bug / Defect</div><div class="v">A gap between expected and actual behavior</div></div>
        <div class="callout"><div class="k">Test Case</div><div class="v">A documented step-by-step check with expected results</div></div>
        <div class="callout"><div class="k">Test Plan</div><div class="v">The document defining scope, approach, and strategy</div></div>
        <div class="callout"><div class="k">Regression Testing</div><div class="v">Re-testing to confirm old features still work after a change</div></div>
        <div class="callout"><div class="k">Smoke Testing</div><div class="v">A quick check that the build isn't badly broken</div></div>
        <div class="callout"><div class="k">Severity</div><div class="v">How badly a bug damages the system</div></div>
        <div class="callout"><div class="k">Priority</div><div class="v">How urgently the bug should be fixed</div></div>
        <div class="callout"><div class="k">QA vs QC</div><div class="v">QA prevents defects (process); QC finds them (product)</div></div>
      </div>`,
    tip: "Use the precise word. 'Defect', 'error' and 'failure' point to three different moments.",
    mistake: "Mixing up severity and priority. The first is about damage, the second about order of work.",
    example:"A crash on the payment screen has high severity (it breaks core functionality) and high priority (fix it now, before launch) — but a bug can have high severity and low priority too, if it only affects a feature nobody uses yet.",
    activity:{
      type:"memory",
      instructions:"Flip two cards at a time to match each term with its definition.",
      pairs:[
        {term:"Bug", def:"Gap between expected and actual result"},
        {term:"Test Case", def:"Documented step-by-step check"},
        {term:"Regression", def:"Re-checking old features after a change"},
        {term:"Smoke Test", def:"Quick check the build isn't badly broken"}
      ]
    },
    quiz:[
      { q:"What's the difference between severity and priority?", opts:["They mean the same thing","Severity = how bad the damage is; priority = how urgently to fix it","Severity is set by QA, priority never matters","Priority is only used by developers"], correct:1, exp:"Severity measures impact; priority measures urgency to fix — they can differ." },
      { q:"What is regression testing?", opts:["Testing a brand-new feature for the first time","Re-testing existing features to confirm a change didn't break them","Deleting old test cases","Testing only on Fridays"], correct:1, exp:"Regression testing protects previously working functionality after changes." },
      { q:"How does QA differ from QC?", opts:["They're identical","QA is process-focused prevention; QC is product-focused detection","QC happens before QA always","QA only applies to hardware"], correct:1, exp:"QA aims to prevent defects through good process; QC inspects the product to find defects." }
    ]
  }
];

const BOSS_QUESTIONS = [
  { q:"What best defines software?", opts:["A physical circuit board","Instructions that tell hardware what to do","Any object with a screen","A brand name"], correct:1, exp:"Software is code/instructions directing hardware." },
  { q:"Quality is best described as...", opts:["The most expensive option","Fitness for purpose / meeting real expectations","Having the most features","Winning design awards"], correct:1, exp:"Quality means reliably meeting real needs, not price or feature count." },
  { q:"Which is NOT one of the software quality dimensions covered?", opts:["Usability","Security","Popularity","Portability"], correct:2, exp:"Popularity isn't a recognized quality dimension — usability, security, and portability are." },
  { q:"Why do bugs happen even with skilled teams?", opts:["Developers are careless on purpose","Complexity and normal human error make some bugs inevitable","Bugs are added intentionally","Only beginners cause bugs"], correct:1, exp:"Human error plus real-world complexity make some defects unavoidable." },
  { q:"Testing can prove a system is 100% bug-free.", opts:["True","False — testing shows the presence of defects, never their total absence"], correct:1, exp:"A founding testing principle: testing builds confidence, not proof of zero bugs." },
  { q:"A bug is generally cheapest to fix when caught...", opts:["In production, after release","As early as possible — ideally at requirements","During a live marketing campaign","It never matters when"], correct:1, exp:"The earlier a defect is caught, the cheaper it is to fix." },
  { q:"Which is a myth about QA engineers?", opts:["They write reproducible bug reports","They only test at the very end, with zero earlier involvement","They automate repetitive checks","They advocate for the end user"], correct:1, exp:"Good QA is involved from requirements onward — not just at the end." },
  { q:"Put this in SDLC order: which comes first?", opts:["Development","Requirements","Testing","Deployment"], correct:1, exp:"Requirements come first — you must know what to build before designing or coding it." },
  { q:"In the STLC, what happens during Test Planning?", opts:["Writing the final summary report","Defining scope, approach, resources, and risks","Executing test cases","Fixing the code"], correct:1, exp:"Test Planning defines the strategy before any test cases are written or run." },
  { q:"Severity and priority are...", opts:["The same measurement", "Two different things: impact vs urgency", "Only relevant to developers", "Irrelevant to bug tracking"], correct:1, exp:"Severity is about damage/impact; priority is about how urgently to act." }
];

return {
  lead: "Your first assignment as a QA OPS recruit. No prior technical knowledge required — just pay attention, and think like an investigator.",
  brief: "by the end of this case file you'll be able to explain what software and software quality are, why bugs happen, what testing actually is, why QA matters to a business, who a QA engineer is day-to-day, the SDLC and STLC at a high level, and the core vocabulary the whole industry uses.",
  outcomes: ["Learn by doing — every lesson has a hands-on activity, not just reading","Earn XP, level up, and unlock achievement badges as you go","Finish with a Final Case Review boss challenge and a certificate"],
  chapters: CHAPTERS,
  final: { title: "Final case review", questions: BOSS_QUESTIONS,
    debrief: "You passed the final review: software quality, why bugs exist, the SDLC and STLC, and the vocabulary the industry uses." }
};
});
