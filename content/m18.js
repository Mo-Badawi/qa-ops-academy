/* m18. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m18", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Quality Engineering Mindset", eyebrow:"Sector: QA Leadership Foundations",
    badge:"Quality Engineer",
    story:"The Handler: <b>\u201cSeventeen modules built your hands-on skill. This one builds your judgment, recruit. Quality Engineering means owning outcomes, not just running tests.\u201d</b>",
    objectives:["Distinguish Quality Engineering from Quality Assurance execution","Understand quality as a shared, engineered outcome, not a final check","Preview this module's shift from doing to deciding"],
    explainHTML:`<p><strong>Quality Engineering</strong> means proactively building quality INTO a system's processes (test strategy, automation architecture, CI/CD gates) rather than only inspecting quality at the end. It's the mindset shift from "I ran the tests" to "I designed how quality gets verified across this entire product."</p>`,
    tip:"Every technical skill from the earlier modules is the raw material this module teaches you to strategically deploy — this isn't new tooling, it's judgment about how to use what you already know.",
    mistake:"Assuming QA leadership means simply delegating the same execution tasks to others, rather than genuinely designing the strategy those tasks serve.",
    example:"NimbusCart's real backend, tests, and pipelines built across this entire course are exactly the raw material a QA Lead strategically allocates and prioritizes.",
    activity:{ type:"decision", instructions:"Decide the correct framing for Quality Engineering.",
      scenario:"A teammate says 'Quality Engineering is just QA with a fancier title.' Is this accurate?",
      options:[
        {label:"Yes — the work is identical, only the title changed", correct:false, feedback:"Incorrect — Quality Engineering is a genuine shift toward designing HOW quality is verified across a system, not just executing checks."},
        {label:"No — Quality Engineering means proactively designing quality into strategy, automation, and process, not just executing tests", correct:true, feedback:"Correct — this is the real, substantive distinction this module is built around."},
        {label:"No — Quality Engineering means QA is no longer needed at all", correct:false, feedback:"Incorrect — this misunderstands the shift entirely; QA execution remains essential, informed by strategy."}
      ]},
    quiz:[
      {q:"Quality Engineering is best distinguished from QA execution by...", opts:["Using different tools entirely","Building quality in from the start","Writing automated tests for everything that was tested by hand","Testing less overall"], correct:1, exp:"This is a genuine mindset and scope shift, not a rebrand."},
      {q:"A tester becomes a lead. Which part of their experience matters most now?", opts:["Being the fastest at running a regression suite by hand","Knowing which kind of test answers which question","Remembering the number of every requirement in the product","Having worked with only one tool for a very long time"], correct:1, exp:"A lead decides where effort goes. That needs an understanding of what each kind of test can and cannot show."},
      {q:"A QA leader's core added responsibility is to...", opts:["Run the most important tests personally before each release","Decide how the whole product is verified","Avoid all technical involvement","Only manage people, never quality itself"], correct:1, exp:"Strategic design of verification approach is the core leadership addition."}
    ]
  },
  {
    id:"c2", num:2, title:"From QA Engineer to QA Leader", eyebrow:"Sector: QA Leadership Foundations",
    badge:"Emerging QA Leader",
    story:"The Handler: <b>\u201cThe jump from doing the work to leading it trips up a lot of good engineers. Know exactly what changes.\u201d</b>",
    objectives:["Recognize the real skill shifts required moving into QA leadership","Understand delegation, mentoring, and strategic communication as new core skills","Avoid common transition pitfalls"],
    explainHTML:`<p>Moving from QA Engineer to QA Leader adds real new responsibilities: delegating meaningfully (not just offloading unwanted tasks), mentoring others' growth, communicating with non-technical stakeholders, and making judgment calls under incomplete information — none of which replace technical skill, all of which extend it.</p>`,
    tip:"A common, genuine growing pain: continuing to personally execute every task instead of learning to delegate and mentor — this caps how much quality impact one person can actually have.",
    mistake:"Assuming becoming a QA leader means abandoning technical involvement entirely, rather than redirecting technical judgment toward strategy and mentoring.",
    example:"A new QA Lead at NimbusCart might keep personally writing every test case out of habit, when mentoring a junior engineer to do it — and reviewing their work — would scale quality further.",
    activity:{ type:"decision", instructions:"Decide the correct approach to this leadership transition scenario.",
      scenario:"A newly-promoted QA Lead is still personally writing 100% of test cases themselves, same as before the promotion. Is this the right approach?",
      options:[
        {label:"Yes — a QA Lead should always personally write every test case to maintain quality", correct:false, feedback:"Incorrect — this caps total quality impact to one person's capacity and misses the real leadership opportunity to scale through others."},
        {label:"No — delegating meaningful work and mentoring others' growth, while reviewing outcomes, scales quality impact beyond what one person can do alone", correct:true, feedback:"Correct — this is the real, necessary shift in how a leader's technical judgment gets applied."},
        {label:"Yes, since delegating risks losing control over quality entirely", correct:false, feedback:"Incorrect — delegation with real review (not abandonment) is how leaders maintain quality at greater scale."}
      ]},
    quiz:[
      {q:"A common transition pitfall for new QA leaders is...", opts:["Delegating too much, too quickly","Doing everything personally","Asking the team for their opinion before a decision","Making any decisions under uncertainty"], correct:1, exp:"This caps a leader's real quality impact to their own personal capacity."},
      {q:"Delegation, done well, means...", opts:["Offloading unwanted tasks with no review","Assigning meaningful work with real review of outcomes","Never checking anyone's work again","Avoiding all technical involvement"], correct:1, exp:"Real delegation includes real oversight, not abandonment."},
      {q:"QA leadership skills like mentoring and stakeholder communication...", opts:["Replace the need for technical skill","Extend and redirect technical judgment toward broader impact","Are unrelated to QA work","Only matter for very large teams"], correct:1, exp:"Leadership skills build on top of, not instead of, technical foundation."}
    ]
  },
  {
    id:"c3", num:3, title:"Test Strategy Fundamentals", eyebrow:"Sector: Strategy &amp; Planning",
    badge:"Strategy Analyst",
    story:"The Handler: <b>\u201cA test strategy is the highest-level document QA produces. Get its scope right.\u201d</b>",
    objectives:["Define test strategy as a high-level, project-wide approach document","Distinguish strategy from a detailed test plan","Recognize what a strategy should and shouldn't specify"],
    explainHTML:`<p>A <strong>test strategy</strong> is a high-level document defining the overall approach to quality across a project or organization — testing types to use, environments, tools, roles, and risk approach — deliberately NOT the detailed step-by-step test cases (that's test planning's job, one level down).</p>`,
    tip:"If a 'strategy' document reads like a list of individual test cases, it's actually a test plan wearing a strategy's name — scope confusion here creates real confusion downstream.",
    mistake:"Writing an overly detailed 'strategy' that actually belongs in a test plan, or an overly vague 'plan' that never gets specific enough to actually execute against.",
    example:"NimbusCart's real strategy across this course (manual + API + SQL + automation + mobile + performance + security + accessibility + compatibility) is exactly the kind of high-level testing-type decision a real strategy document would capture.",
    activity:{ type:"decision", instructions:"Decide which document correctly qualifies as a test strategy.",
      scenario:"Which of these belongs in a test STRATEGY document, as opposed to a detailed test plan?",
      options:[
        {label:"\"Test Case 47: enter invalid email, expect 400 error with message X\"", correct:false, feedback:"Incorrect — this is a detailed test case, belonging in a test plan, not a high-level strategy."},
        {label:"\"This project will use risk-based manual testing for UI flows, automated API/regression coverage, and a dedicated security review before each major release\"", correct:true, feedback:"Correct — this is exactly the high-level, approach-defining scope a real test strategy document captures."},
        {label:"\"Click the login button and verify the dashboard loads\"", correct:false, feedback:"Incorrect — this is a specific test step, far too granular for a strategy document."}
      ]},
    quiz:[
      {q:"A test strategy document should define...", opts:["Individual step-by-step test cases","The overall approach to testing","The steps and the data for each test in the next release","Nothing beyond the project timeline"], correct:1, exp:"Strategy sets high-level direction; plans provide the execution detail."},
      {q:"A 'strategy' document that reads like a list of individual test cases is actually...", opts:["A perfectly scoped strategy","A plan with the wrong name","Exactly what a strategy should be","A strategy that is ready to be used by the whole team"], correct:1, exp:"Scope confusion between strategy and plan creates real downstream problems."},
      {q:"Which sentence belongs in a test strategy?", opts:["\"Step 3: enter 4111 1111 1111 1111 and press the Pay button\"","\"Payment changes always get API and manual tests\"","\"Lina will test the new cart page on Tuesday morning at ten\"","\"Bug 482 was fixed in build 1.8.3 and has to be retested\""], correct:1, exp:"A strategy states rules that last. Steps, dates and single bugs belong in cases, plans and reports."}
    ]
  },
  {
    id:"c4", num:4, title:"Strategy Lab — Build a Real Test Strategy", eyebrow:"Sector: Real Strategy Lab",
    badge:"Strategy Architect",
    story:"The Handler: <b>\u201cNimbusCart is adding real-time order tracking with live GPS and push notifications. Allocate your real testing effort across the real risk profile.\u201d</b>",
    objectives:["Allocate limited testing effort across competing priorities","Observe real, immediate feedback reacting to your own actual allocation choices","Understand tradeoffs in strategic resource allocation"],
    explainHTML:`<p>This lab genuinely computes a live outcome score reacting to YOUR real slider allocations — not a fixed, scripted response. Given the feature (real-time GPS tracking + push notifications), allocate 100% of available testing effort across the real risk-relevant categories below, and watch the real, immediately-computed feedback change.</p>`,
    tip:"A feature with real-time location and notification behavior carries genuine mobile and performance risk specifically — allocation should reflect the ACTUAL feature's risk profile, not a generic default split.",
    mistake:"Applying the same default allocation percentages to every feature regardless of its actual real risk profile, missing the point of risk-based strategic allocation entirely.",
    example:"A payment feature would warrant heavy security/API allocation; this GPS/notification feature instead warrants heavy mobile/performance allocation — the correct split genuinely differs by feature.",
    activity:{ type:"stratlab", instructions:"Allocate 100% of testing effort across the categories below for this real-time GPS tracking feature, then run the strategy.",
      scenario:"NimbusCart is shipping real-time order tracking with live GPS updates and push notifications — a feature with genuine mobile and performance risk.",
      categories:[
        {key:"manual", label:"Manual/UI Testing", idealMin:10, idealMax:25},
        {key:"api", label:"API Testing", idealMin:15, idealMax:25},
        {key:"mobile", label:"Mobile Testing", idealMin:25, idealMax:40},
        {key:"performance", label:"Performance Testing", idealMin:15, idealMax:30},
        {key:"security", label:"Security Testing", idealMin:5, idealMax:15}
      ]},
    quiz:[
      {q:"Why does this feature warrant heavier mobile/performance allocation specifically?", opts:["All features need identical allocation","Real-time GPS and notifications carry genuine, feature-specific mobile and performance risk","Mobile testing is always the top priority regardless of feature","Performance never matters for mobile features"], correct:1, exp:"Risk-based allocation should reflect the actual feature's real risk profile."},
      {q:"This lab's feedback is generated by...", opts:["A fixed, scripted response regardless of input","Real, live computation reacting to your actual slider allocation values","Random chance","Nothing — it's purely illustrative text"], correct:1, exp:"This is genuine, reactive computation based on real input."},
      {q:"Applying identical default allocations to every feature regardless of its risk profile is...", opts:["A safe choice when the team is not sure about the risks","A mistake, because risks differ","Required by most methodologies","Irrelevant to strategy quality"], correct:1, exp:"Risk-based allocation should genuinely vary by feature."}
    ]
  },
  {
    id:"c5", num:5, title:"Test Planning", eyebrow:"Sector: Strategy &amp; Planning",
    badge:"Test Planner",
    story:"The Handler: <b>\u201cStrategy sets direction. A test plan makes it concrete enough to actually execute against.\u201d</b>",
    objectives:["Understand test planning as strategy's concrete, executable expression","Sequence a realistic test planning process","Recognize a plan's real, standard components"],
    explainHTML:`<p>A <strong>test plan</strong> translates strategy into something executable: scope, specific test approach per feature, resources and schedule, entry/exit criteria, and specific risks for THIS release. It's strategy made concrete and actionable for a specific, real effort.</p>`,
    tip:"A good test plan should let someone unfamiliar with the project understand exactly what will and won't be tested, by whom, and by when — genuine clarity, not vague aspiration.",
    mistake:"Writing a test plan so vague it provides no real, actionable guidance for the actual work about to happen.",
    example:"NimbusCart's real test design skills (scenarios, cases, RTM) are exactly what a real test plan for a specific release would organize and reference.",
    activity:{ type:"order", instructions:"Arrange the test planning process in the correct order.",
      items:["Review the test strategy for overall direction","Define scope — what's in and out for this specific release","Identify resources, schedule, and responsibilities","Define entry and exit criteria for this release","Identify release-specific risks","Get plan sign-off from stakeholders before execution begins"]},
    quiz:[
      {q:"A test plan's relationship to a test strategy is that it...", opts:["Replaces the need for a strategy entirely","Applies the strategy to one effort","Defines the rules that a strategy then has to follow","Is written before the strategy exists"], correct:1, exp:"Plans concretize strategy for a specific, real release."},
      {q:"A good test plan should let an unfamiliar reader understand...", opts:["Nothing specific, just general confidence","Exactly what will and won't be tested, by whom, and by when", "Only the project's marketing message","Only the budget"], correct:1, exp:"Genuine clarity and actionability are the real standard."},
      {q:"Where do entry/exit criteria fit in the planning process?", opts:["Before the strategy is even reviewed","As a defined part of the plan, specific to this release","They're never part of a test plan","Only after testing is already complete"], correct:1, exp:"Entry/exit criteria are a standard, defined plan component."}
    ]
  },
  {
    id:"c6", num:6, title:"Risk Analysis Fundamentals", eyebrow:"Sector: Risk Management",
    badge:"Risk Analyst",
    story:"The Handler: <b>\u201cYou can't test everything equally. Risk analysis tells you honestly where to actually focus.\u201d</b>",
    objectives:["Understand risk as the product of likelihood and impact","Distinguish business risk from technical risk","Apply risk thinking to prioritize limited testing time"],
    explainHTML:`<p><strong>Risk</strong> = <strong>Likelihood</strong> (how probable is a failure) \u00d7 <strong>Impact</strong> (how bad would it be if it happened). <strong>Business risk</strong> concerns revenue, reputation, or legal exposure; <strong>technical risk</strong> concerns code complexity, new/unproven technology, or fragile integrations. Both dimensions matter for genuinely prioritizing limited testing time.</p>`,
    tip:"A low-likelihood, catastrophic-impact risk (like a payment double-charge) often deserves MORE real testing attention than a high-likelihood, trivial-impact one (like a minor visual glitch) — impact matters as much as probability.",
    mistake:"Prioritizing testing purely by how likely a bug seems, ignoring how catastrophic the consequences would genuinely be if it occurred.",
    example:"NimbusCart's payment flow (the API module) carries real business risk (revenue, trust) and real technical risk (third-party integration) — a genuine high-priority testing target on both dimensions.",
    activity:{ type:"decision", instructions:"Decide the correct risk prioritization for this scenario.",
      scenario:"Feature A: a rare but catastrophic payment double-charge bug (low likelihood, severe impact). Feature B: a common but purely cosmetic button alignment issue (high likelihood, trivial impact). Which deserves more real testing priority?",
      options:[
        {label:"Feature B — it happens more often, so it should be prioritized first", correct:false, feedback:"Incorrect — likelihood alone doesn't determine real priority; impact matters just as much."},
        {label:"Feature A — despite lower likelihood, the severe real impact (financial, trust, legal) makes it the higher real priority", correct:true, feedback:"Correct — risk considers both likelihood AND impact together, not likelihood alone."},
        {label:"Both deserve identical priority regardless of impact or likelihood", correct:false, feedback:"Incorrect — this ignores the real, meaningful difference in consequences between the two."}
      ]},
    quiz:[
      {q:"Risk is best understood as the product of...", opts:["Only likelihood","Likelihood and impact together","Only impact","Team size and budget"], correct:1, exp:"Both dimensions together determine real risk priority."},
      {q:"Business risk concerns...", opts:["Only code complexity","Revenue, reputation, or legal exposure","Only new technology adoption","Nothing measurable"], correct:1, exp:"Business risk is about real organizational consequences."},
      {q:"A low-likelihood, catastrophic-impact bug should be...", opts:["Moved to the next release, because few people will see it","Taken seriously","Always lower priority than common minor bugs","Impossible to actually test for"], correct:1, exp:"Impact severity is a genuine, real factor in prioritization."}
    ]
  },
  {
    id:"c7", num:7, title:"Real Risk Matrix Lab", eyebrow:"Sector: Real Strategy Lab",
    badge:"Risk Matrix Analyst",
    story:"The Handler: <b>\u201cFour real risks just landed on your desk. Place each one on the real matrix — likelihood against impact.\u201d</b>",
    objectives:["Place real project risks on a genuine Likelihood x Impact matrix","Compute real, resulting risk scores from actual grid position","Prioritize testing based on the real computed matrix"],
    explainHTML:`<p>This lab computes REAL risk scores from wherever you actually place each risk on the grid (Likelihood \u00d7 Impact, each 1-3) — not a fixed, pre-scripted score. Drag each risk to its correct real cell based on the scenario described.</p>`,
    tip:"The highest-scoring cell (High Likelihood \u00d7 High Impact) should always drive top testing priority — this real, computed position is exactly what a risk matrix is for.",
    mistake:"Placing a risk based on gut feeling alone, without concretely reasoning through both its real likelihood and its real impact separately first.",
    example:"NimbusCart's real security findings (the security module) — like the account lockout gap — would map to a specific real cell on exactly this kind of matrix.",
    activity:{ type:"riskmatrix", instructions:"Put each real risk onto its correct Likelihood x Impact cell.",
      risks:[
        {label:"Payment gateway integration failure under peak load", likelihood:2, impact:3},
        {label:"Minor CSS misalignment on a rarely-visited admin page", likelihood:2, impact:1},
        {label:"New, unproven real-time GPS library has a memory leak", likelihood:3, impact:2},
        {label:"Extremely rare database corruption during backup", likelihood:1, impact:3}
      ]},
    quiz:[
      {q:"This lab's risk scores are computed from...", opts:["A fixed, pre-written value regardless of placement","Likelihood times impact, where you place it","The order in which you placed the risks, from first to last","Only the risk's label text"], correct:1, exp:"The score is a real, live computation based on actual grid position."},
      {q:"The highest-scoring cell on a risk matrix should generally...", opts:["Be ignored in favor of easier risks","Be tested first","Be tested last, when the team knows the product better","Only matter for documentation purposes"], correct:1, exp:"High-score cells represent the most urgent, real testing priorities."},
      {q:"Why place risks by reasoning through likelihood and impact separately, not gut feeling alone?", opts:["Gut feeling is always more accurate","You can explain and defend the result","You need less time, because nobody has to discuss the risks","Risk placement doesn't actually matter"], correct:1, exp:"Explicit, separated reasoning is more rigorous and defensible."}
    ]
  },
  {
    id:"c8", num:8, title:"Risk-Based Testing", eyebrow:"Sector: Risk Management",
    badge:"Risk-Based Test Strategist",
    story:"The Handler: <b>\u201cNow apply the matrix. Risk-based testing means your real test effort follows the real risk score, not a flat, even split.\u201d</b>",
    objectives:["Apply risk scores to concretely allocate testing effort","Recognize risk-based testing as an ongoing, not one-time, activity","Avoid common risk-based testing pitfalls"],
    explainHTML:`<p><strong>Risk-based testing</strong> means concretely allocating MORE testing depth and effort to higher-risk areas, and deliberately less to lower-risk ones — an explicit, defensible tradeoff, not an accident of habit or convenience. Risk profiles change over time (new features, new integrations), so this should be revisited regularly, not decided once.</p>`,
    tip:"When time is genuinely limited, risk-based testing gives you a defensible, evidence-based answer for what NOT to test as thoroughly — a real, professional answer, not an apology.",
    mistake:"Treating a risk assessment as a one-time exercise done at project start, never revisited as the real system and its risk profile actually evolve.",
    example:"NimbusCart's real payment flow's risk score (placed on the grid above) should drive genuinely deeper regression coverage there than on a rarely-touched cosmetic admin page.",
    activity:{ type:"decision", instructions:"Decide the correct risk-based testing approach.",
      scenario:"A team has limited time before release. High-risk payment flows and low-risk cosmetic admin pages both need some testing. What's the correct risk-based approach?",
      options:[
        {label:"Split testing time evenly across both, regardless of risk score", correct:false, feedback:"Incorrect — this ignores the real risk difference and doesn't reflect risk-based prioritization."},
        {label:"Allocate deeper, more thorough testing to the high-risk payment flow, and lighter, targeted testing to the low-risk cosmetic pages", correct:true, feedback:"Correct — this is risk-based testing's actual, defensible application."},
        {label:"Skip testing the low-risk pages entirely with no real justification recorded", correct:false, feedback:"Incorrect — reduced testing should still be an explicit, documented, defensible tradeoff, not silence."}
      ]},
    quiz:[
      {q:"Risk-based testing means allocating effort...", opts:["Evenly across all areas regardless of risk","More where the risk is higher","The same everywhere, so that no area is without tests","Only to areas the team enjoys testing"], correct:1, exp:"Explicit, risk-driven allocation is the core practice."},
      {q:"Why should risk assessments be revisited regularly, not done once?", opts:["Risk profiles never actually change","Real risk profiles evolve as new features and integrations are added","Revisiting is a waste of time","Initial assessments are always permanently accurate"], correct:1, exp:"Ongoing reassessment keeps prioritization grounded in current reality."},
      {q:"Reducing testing depth on a low-risk area should be...", opts:["Done silently with no documentation","An explicit, documented, defensible tradeoff","Never done under any circumstances","Based purely on personal preference"], correct:1, exp:"Defensible documentation distinguishes strategy from neglect."}
    ]
  },
  {
    id:"c9", num:9, title:"Test Estimation", eyebrow:"Sector: Strategy &amp; Planning",
    badge:"Estimation Analyst",
    story:"The Handler: <b>\u201cLeadership wants a number. Give them a real, defensible one — not a guess dressed up as confidence.\u201d</b>",
    objectives:["Understand test estimation techniques conceptually","Recognize the value of breaking estimates into smaller pieces","Communicate estimate uncertainty honestly"],
    explainHTML:`<p>Test estimation is more reliable when broken into smaller pieces (per feature/testing-type) than estimated as one large, vague number. Techniques like historical data comparison (how long did similar work take before?) and expert judgment both improve real accuracy. Honest estimates communicate a genuine RANGE and confidence level, not false precision.</p>`,
    tip:"An estimate given as a single, precise-sounding number ('exactly 47 hours') often signals false confidence — a real range ('35-50 hours, higher confidence at the low end') is more honest and more useful.",
    mistake:"Providing a falsely precise single-number estimate to seem more confident, when a defensible range would actually communicate real uncertainty more honestly.",
    example:"Estimating NimbusCart's real gift-wrap feature testing (the internship module) by breaking it into API + database + mobile + regression pieces, each estimated separately, then summed — more reliable than one big guess.",
    activity:{ type:"decision", instructions:"Decide the correct estimation communication approach.",
      scenario:"Leadership asks how long testing a new feature will take. What's the most professionally honest response?",
      options:[
        {label:"\"Exactly 47 hours,\" stated with full confidence despite real uncertainty", correct:false, feedback:"Incorrect — false precision misrepresents genuine uncertainty and can mislead planning."},
        {label:"\"Based on breaking this into pieces and comparing to similar past work, roughly 35-50 hours, with higher confidence toward the lower end\"", correct:true, feedback:"Correct — this communicates a real, defensible range and honest confidence level."},
        {label:"\"I have no idea, could be anything,\" with no attempt at real estimation", correct:false, feedback:"Incorrect — this abandons the real, achievable value of structured estimation entirely."}
      ]},
    quiz:[
      {q:"Breaking an estimate into smaller pieces (by feature/testing-type) tends to be...", opts:["Less accurate than one big guess","More reliable than a single large, vague estimate","Irrelevant to accuracy","Only useful for automation estimates"], correct:1, exp:"Smaller, itemized estimates tend to aggregate more reliably."},
      {q:"A falsely precise single-number estimate risks...", opts:["Nothing — precision is always good","Hiding how uncertain you are","Making the team finish earlier than the plan had expected","Always being more accurate than a range"], correct:1, exp:"Honest ranges better reflect genuine estimation uncertainty."},
      {q:"Historical data comparison as an estimation technique means...", opts:["Ignoring past experience entirely","Looking at how long similar work took","Asking each person for a number and using the highest one","Asking leadership to guess instead"], correct:1, exp:"Real past data improves estimation accuracy."}
    ]
  },
  {
    id:"c10", num:10, title:"Entry &amp; Exit Criteria", eyebrow:"Sector: Strategy &amp; Planning",
    badge:"Criteria Analyst",
    story:"The Handler: <b>\u201cWithout clear criteria, 'are we done testing?' becomes a matter of opinion instead of evidence.\u201d</b>",
    objectives:["Define entry criteria and exit criteria precisely","Understand why explicit criteria prevent ambiguous release decisions","Apply this to a realistic release scenario"],
    explainHTML:`<p><strong>Entry criteria</strong> define when testing can genuinely BEGIN (e.g., build deployed to QA, smoke tests passing). <strong>Exit criteria</strong> define when testing can genuinely be considered DONE (e.g., all critical/high defects resolved, planned test cases executed, no open blockers). Both should be defined explicitly, in advance — not decided in the moment under release pressure.</p>`,
    tip:"Defining exit criteria in ADVANCE, before release pressure hits, protects against the temptation to quietly lower the bar in the moment just to hit a deadline.",
    mistake:"Leaving exit criteria vague or undefined until the last moment, when release pressure makes it far too easy to redefine 'done' downward under the moment's stress.",
    example:"NimbusCart's real pipeline's Quality Gate is effectively a real, automated exit criterion — a concrete threshold decided in advance, not negotiated under pressure.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct meaning.",
      pairs:[
        {term:"Entry Criteria", def:"Conditions that must be met before testing can genuinely begin"},
        {term:"Exit Criteria", def:"Conditions that must be met before testing can genuinely be considered done"},
        {term:"Defining criteria in advance", def:"Protects against quietly lowering standards under real release pressure"},
        {term:"Quality Gate (the CI/CD module)", def:"A real, automated example of an exit-criteria-style checkpoint"}
      ]},
    quiz:[
      {q:"Entry criteria define when...", opts:["Testing is considered complete","Testing can genuinely begin","The project starts entirely","A bug is closed"], correct:1, exp:"Entry criteria gate the start of testing activity."},
      {q:"Why define exit criteria in advance, not in the moment?", opts:["The developers can then start to write the code a little earlier","Pressure cannot lower the bar later","In-the-moment definition is always more accurate","Exit criteria are never actually useful"], correct:1, exp:"Pre-committed criteria resist pressure-driven erosion."},
      {q:"Which of these is a usable exit criterion?", opts:["The team feels good about the quality of the release","No open critical defects","Testing has been going on for two weeks or longer","Most of the important things have been looked at by now"], correct:1, exp:"You can check it with yes or no. The others depend on mood or time."}
    ]
  },
  {
    id:"c11", num:11, title:"Regression Strategy", eyebrow:"Sector: Test Design at Scale",
    badge:"Regression Strategist",
    story:"The Handler: <b>\u201cEvery release risks breaking something that already worked. A real regression strategy decides how much of the past you re-verify.\u201d</b>",
    objectives:["Design a risk-based regression testing strategy","Understand full vs. targeted vs. automated regression tradeoffs","Apply this to a realistic release scenario"],
    explainHTML:`<p>A <strong>regression strategy</strong> decides how much previously-working functionality to re-verify after a change: <strong>full regression</strong> (everything, thorough but slow), <strong>targeted regression</strong> (risk-based, focused on affected areas), and <strong>automated regression</strong> (fast, repeatable, but only as good as the real suite's coverage). Real strategies typically blend these based on release risk.</p>`,
    tip:"This directly extends the internship module's real risk-based regression lesson (Sprint 4) — the same skill, now framed as a strategic, organization-wide policy decision rather than one sprint's tactical choice.",
    mistake:"Defaulting to full manual regression for every release regardless of actual change scope, wasting real time that risk-based or automated approaches would use more effectively.",
    example:"NimbusCart's real automated regression suite (built across the earlier modules) is exactly the kind of asset a mature regression strategy would rely on for fast, broad coverage.",
    activity:{ type:"decision", instructions:"Decide the correct regression strategy for this release.",
      scenario:"A release contains one small, isolated bug fix in the order confirmation email template — no other changes. What's the most appropriate regression approach?",
      options:[
        {label:"Full manual regression of the entire application", correct:false, feedback:"Incorrect — this is disproportionate to a small, isolated change and wastes real testing time."},
        {label:"Targeted regression focused on order confirmation and email-related flows, supplemented by the existing automated suite for broader safety", correct:true, feedback:"Correct — this proportionately matches real effort to the real, limited scope of the change."},
        {label:"No regression testing at all, since the change is small", correct:false, feedback:"Incorrect — even small changes carry some real regression risk worth verifying."}
      ]},
    quiz:[
      {q:"A mature regression strategy typically...", opts:["Always uses full manual regression for every release","Blends targeted, risk-based, and automated approaches based on real release risk","Never uses automation","Skips regression testing entirely"], correct:1, exp:"Blended, risk-appropriate approaches are the professional standard."},
      {q:"A fix changes the shipping calculation. What belongs in the regression set?", opts:["All pages of the shop, in every supported browser","Cart totals, coupons and checkout","Only the line of code that the developer has changed","The login and password reset, because they are used most"], correct:1, exp:"Follow the change outward to whatever uses its result. Everything else can wait for a full run."},
      {q:"Defaulting to full regression for every release regardless of scope is...", opts:["Always the safest, most efficient choice","Often wasteful, disproportionate to genuinely small or isolated changes","Required by all real methodologies","Irrelevant to strategy"], correct:1, exp:"Proportionate, risk-matched effort is the more professional standard."}
    ]
  },
  {
    id:"c12", num:12, title:"Smoke vs Sanity Testing", eyebrow:"Sector: Test Design at Scale",
    badge:"Smoke &amp; Sanity Analyst",
    story:"The Handler: <b>\u201cTwo quick-check test types, often confused. Know exactly when each applies.\u201d</b>",
    objectives:["Distinguish smoke testing from sanity testing precisely","Understand when each is genuinely appropriate","Recognize their shared purpose: fast, early confidence"],
    explainHTML:`<p><strong>Smoke testing</strong>: a broad, shallow check that the build is stable enough to test further at all (does the app even launch, can you log in) — run FIRST, on every new build. <strong>Sanity testing</strong>: a narrow, focused check that a SPECIFIC recent change/fix works as expected, without full regression — run after a targeted fix, before deeper testing.</p>`,
    tip:"If a build fails smoke testing, don't even bother with sanity or deeper testing yet — smoke testing is the genuine, real gate that should stop everything else until it passes.",
    mistake:"Confusing sanity testing (narrow, focused on one recent change) with smoke testing (broad, checking overall build stability) — using the wrong one wastes real time or misses real risk.",
    example:"After deploying NimbusCart's real backend (the CI/CD module's CI pipeline), the real health-check and login smoke tests are exactly genuine smoke testing in action.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct meaning.",
      pairs:[
        {term:"Smoke Testing", def:"A broad, shallow check that the build is stable enough to test further at all"},
        {term:"Sanity Testing", def:"A narrow, focused check that one specific recent fix works, without full regression"},
        {term:"When smoke testing fails", def:"Stop — deeper testing shouldn't proceed until basic build stability is confirmed"},
        {term:"NimbusCart's real CI health check (the CI/CD module)", def:"A genuine, real example of smoke testing in practice"}
      ]},
    quiz:[
      {q:"Smoke testing is best described as...", opts:["A narrow check of one recent fix","A quick, broad check of each new build","A detailed check of one area that has just been changed","Only relevant to security testing"], correct:1, exp:"Smoke testing verifies basic build viability before anything deeper."},
      {q:"Sanity testing focuses on...", opts:["The entire application broadly","One recent change","Only performance concerns","The main features of the build, each one quickly"], correct:1, exp:"Sanity testing is narrow and change-specific."},
      {q:"If smoke testing fails, the correct response is to...", opts:["Proceed with deeper testing anyway","Stop and send the build back","Only run sanity testing instead","Continue with the areas that were not affected by it"], correct:1, exp:"Smoke testing is a real gate other testing depends on."}
    ]
  },
  {
    id:"c13", num:13, title:"Test Pyramid &amp; Test Trophy", eyebrow:"Sector: Test Architecture",
    badge:"Test Architecture Analyst",
    story:"The Handler: <b>\u201cHow should your automated tests actually be distributed? Two real, competing models answer this differently.\u201d</b>",
    objectives:["Understand the Test Pyramid model","Understand the Test Trophy model as a modern alternative","Recognize when each genuinely applies"],
    explainHTML:`<p>The <strong>Test Pyramid</strong>: many fast unit tests at the base, fewer integration tests in the middle, fewest slow UI/E2E tests at the top — prioritizing speed and isolation. The <strong>Test Trophy</strong> (a more modern alternative, especially for frontend-heavy or integration-heavy systems): emphasizes INTEGRATION tests as the largest layer, arguing they give the best confidence-to-cost ratio for many real modern architectures.</p>`,
    tip:"Neither model is universally 'correct' — the right choice depends on your real system's architecture and where bugs actually tend to occur in practice.",
    mistake:"Treating the Test Pyramid as the only valid model, dismissing the Test Trophy's real, legitimate argument for certain modern architectures.",
    example:"NimbusCart's real automated suite (Selenium in the Selenium module, API tests in the API module, k6 in the performance module) spans multiple real layers — a real system embodies elements of both models depending on the layer.",
    activity:{ type:"diagram", instructions:"Click through the Test Pyramid and Test Trophy layers.",
      nodes:[
        {label:"Pyramid: Unit (base)", detail:"Many fast, isolated unit tests — the pyramid's largest, foundational layer."},
        {label:"Pyramid: Integration (middle)", detail:"Fewer tests verifying components work together correctly."},
        {label:"Pyramid: E2E/UI (top)", detail:"Fewest, slowest full end-to-end tests — the pyramid's smallest layer."},
        {label:"Trophy: Integration (largest)", detail:"The Test Trophy instead treats integration tests as the largest, highest-value layer for many modern systems."},
        {label:"Choosing a model", detail:"The right choice depends on your real system's architecture, not a universal rule."}
      ]},
    quiz:[
      {q:"The Test Pyramid's largest layer is...", opts:["End-to-end/UI tests","Unit tests, at the base","Integration tests","Manual tests"], correct:1, exp:"Many fast unit tests form the pyramid's foundation."},
      {q:"The Test Trophy model instead emphasizes...", opts:["Manual testing as the largest layer","Integration tests","End-to-end tests that run through the user interface","Identical proportions to the Pyramid"], correct:1, exp:"The Trophy is a real, legitimate alternative perspective."},
      {q:"Which model is universally 'correct'?", opts:["The Pyramid, always","Both together, with the same number of tests in each layer","Neither, it depends on the system", "Whichever is newest"], correct:2, exp:"Context-appropriate selection matters more than dogmatic adherence to one model."}
    ]
  },
  {
    id:"c14", num:14, title:"Shift Left &amp; Shift Right", eyebrow:"Sector:  Modern Quality Practices",
    badge:"Shift Strategist",
    story:"The Handler: <b>\u201cQuality doesn't just happen during 'the testing phase.' It shifts earlier AND later than you might expect.\u201d</b>",
    objectives:["Understand Shift Left as moving quality practices earlier","Understand Shift Right as extending quality practices into production","Recognize both as complementary, not competing"],
    explainHTML:`<p><strong>Shift Left</strong> (the Git module's shift-left lesson, revisited): moving testing and quality practices EARLIER — requirement review, early automated checks, CI on every commit. <strong>Shift Right</strong>: extending quality practices LATER, into real production — monitoring, feature flags, canary releases, real-user feedback loops (the CI/CD module's deployment strategies connect directly here).</p>`,
    tip:"Shift Left and Shift Right aren't opposing philosophies — a mature quality strategy genuinely does both: catch issues as early as possible, AND maintain real visibility into production behavior after release.",
    mistake:"Treating Shift Left as the only real modern practice, missing Shift Right's genuine value in catching what pre-production testing structurally can't (real user behavior, real production conditions).",
    example:"NimbusCart's real canary/blue-green deployment strategies are concrete Shift Right practices — extending quality verification into real production.",
    activity:{ type:"matching", instructions:"Click a concept, then click its correct description.",
      pairs:[
        {term:"Shift Left", def:"Moving testing and quality practices earlier — requirements, early CI checks"},
        {term:"Shift Right", def:"Extending quality practices into production — monitoring, canary releases, real user feedback"},
        {term:"Canary Deployment (the CI/CD module)", def:"A concrete, real Shift Right practice"},
        {term:"Mature quality strategy", def:"Genuinely combines both Shift Left AND Shift Right, not just one"}
      ]},
    quiz:[
      {q:"Shift Left means moving quality practices...", opts:["Later, into production","Earlier in the development process","Nowhere — it's a fixed point","Only into manual testing"], correct:1, exp:"Earlier intervention is the core Shift Left idea."},
      {q:"Shift Right means extending quality practices into...", opts:["The planning of requirements, before any code is written","Production","Earlier design phases only","Nothing beyond the test environment"], correct:1, exp:"Shift Right captures what pre-production testing structurally can't."},
      {q:"Are Shift Left and Shift Right competing philosophies?", opts:["Yes, you must choose only one","No — a mature strategy genuinely combines both", "Shift Right always replaces Shift Left","Neither is actually useful"], correct:1, exp:"They're complementary, covering different real parts of the quality lifecycle."}
    ]
  },
  {
    id:"c15", num:15, title:"Continuous Testing &amp; Quality Gates", eyebrow:"Sector: Modern Quality Practices",
    badge:"Continuous Testing Strategist",
    story:"The Handler: <b>\u201cTesting shouldn't be a phase. It should be a continuous, automated heartbeat running alongside every real change.\u201d</b>",
    objectives:["Understand Continuous Testing as ongoing, automated verification integrated into CI/CD","Reinforce Quality Gates as real, defined checkpoints","Connect both to the CI/CD module's real pipeline"],
    explainHTML:`<p><strong>Continuous Testing</strong> means automated tests run continuously as part of the real CI/CD pipeline (the CI/CD module), providing constant, ongoing feedback rather than periodic, phase-based testing. <strong>Quality Gates</strong> (the CI/CD module, revisited) are the real, defined checkpoints within that continuous flow — deciding whether a build proceeds further.</p>`,
    tip:"Continuous Testing's real value comes from the SAME principle as CI itself (the CI/CD module) — fast, ongoing feedback beats slow, infrequent, phase-based verification.",
    mistake:"Treating 'continuous testing' as just running the same tests more often manually, missing that its real value comes specifically from automated integration into the CI/CD pipeline itself.",
    example:"NimbusCart's real pipeline — Build \u2192 API Tests \u2192 DB Validation \u2192 Security Checks \u2192 Quality Gate — is a genuine, real example of Continuous Testing with real Quality Gates in action.",
    activity:{ type:"decision", instructions:"Decide the correct understanding of Continuous Testing.",
      scenario:"A team says 'we do continuous testing because our QA engineer runs the full manual test suite every single day.' Is this genuinely Continuous Testing?",
      options:[
        {label:"Yes — running tests daily, even manually, counts as continuous testing", correct:false, feedback:"Incorrect — Continuous Testing's real value specifically comes from automated integration into the CI/CD pipeline, not manual frequency alone."},
        {label:"No — genuine Continuous Testing means automated tests integrated into the CI/CD pipeline, providing constant feedback on every real change, not manual daily repetition", correct:true, feedback:"Correct — this is the real, meaningful distinction."},
        {label:"Yes, as long as the manual tests are well-written", correct:false, feedback:"Incorrect — test quality doesn't substitute for the automated, pipeline-integrated nature Continuous Testing actually requires."}
      ]},
    quiz:[
      {q:"Continuous Testing's real value comes from...", opts:["Manual tests run more frequently","Automatic feedback on every change","Testing only once per quarter","A test team that works in shifts, so that testing never stops"], correct:1, exp:"Automated pipeline integration is the defining characteristic."},
      {q:"What turns an automated suite into continuous testing?", opts:["It contains more than a thousand test cases in total","It runs on every change and can stop it","It is started by a tester at the end of each working day","It creates a report that is sent to the management"], correct:1, exp:"The value is in the timing and the consequence: the result arrives while the change can still be stopped."},
      {q:"Running the same manual suite daily, without pipeline automation, is...", opts:["Continuous testing, because it takes place every day","Not continuous testing","Superior to automated continuous testing","Irrelevant to this distinction"], correct:1, exp:"Manual frequency alone doesn't meet the real definition."}
    ]
  },
  {
    id:"c16", num:16, title:"QA Metrics &amp; KPIs", eyebrow:"Sector: Measurement",
    badge:"Metrics Analyst",
    story:"The Handler: <b>\u201cIf you can't measure quality, you can't actually improve it — or defend your decisions with evidence.\u201d</b>",
    objectives:["Understand common QA metrics and KPIs","Distinguish a metric from a meaningful KPI","Recognize the risk of vanity metrics"],
    explainHTML:`<p>Common QA metrics/KPIs: <strong>pass rate</strong>, <strong>defect density</strong>, <strong>automation coverage</strong>, <strong>defect leakage</strong> (next chapter), and <strong>test effectiveness</strong>. A metric becomes a meaningful KPI only when it's tied to a real decision or goal — tracking a number nobody acts on is a real, common trap (a "vanity metric").</p>`,
    tip:"Before tracking any new metric, ask: 'what real decision would change based on this number?' — if the honest answer is 'none,' it's likely a vanity metric, not a genuine KPI.",
    mistake:"Proudly reporting a metric (like 'total test cases written') that doesn't actually correlate with real quality outcomes or inform any real decision.",
    example:"NimbusCart's real automation coverage (built across the earlier modules) is a genuine, meaningful KPI — it directly informs real regression strategy and release confidence decisions.",
    activity:{ type:"matching", instructions:"Click a metric, then click its correct meaning.",
      pairs:[
        {term:"Pass Rate", def:"The percentage of executed tests that passed"},
        {term:"Defect Density", def:"Number of defects relative to a size measure (e.g., per module, per KLOC)"},
        {term:"Automation Coverage", def:"The proportion of test cases automated versus manual"},
        {term:"Vanity Metric", def:"A tracked number that doesn't actually inform any real decision"}
      ]},
    quiz:[
      {q:"A metric becomes a meaningful KPI when...", opts:["It's tracked for a long time","It helps you make a decision","It has a large numeric value","It has been measured in the same way for many years"], correct:1, exp:"Decision-relevance is what separates a real KPI from a vanity metric."},
      {q:"A 'vanity metric' is best described as...", opts:["The most important metric to track","A number that changes no decision","A metric only used by executives","A number that the team is not allowed to show to others"], correct:1, exp:"Vanity metrics look impressive but drive no real action."},
      {q:"Which number would change a release decision?", opts:["The number of test cases written since the project began","Critical defects open in payment","The number of hours the team spent in test execution","The size of the automation repository, in lines of code"], correct:1, exp:"Ask what you would do differently if the number were higher. If the answer is nothing, do not report it."}
    ]
  },
  {
    id:"c17", num:17, title:"Defect Leakage &amp; Escaped Defects", eyebrow:"Sector: Measurement",
    badge:"Leakage Analyst",
    story:"The Handler: <b>\u201cA bug that reaches production wasn't just a coding mistake. It's also a real signal about your test process itself.\u201d</b>",
    objectives:["Define defect leakage and escaped defects precisely","Understand these as feedback on the QA process, not just individual bugs","Apply this to genuine process improvement"],
    explainHTML:`<p><strong>Escaped defects</strong>: bugs found in production that should have been caught earlier. <strong>Defect leakage</strong>: the rate/percentage of defects that "leaked" past a given test phase into the next one (or production). A rising leakage rate is a real, concrete signal that the test PROCESS itself — not just individual test cases — needs genuine review.</p>`,
    tip:"When investigating an escaped defect, ask not just 'how do we fix this bug' but 'why didn't our real test process catch this' — the second question drives genuine process improvement.",
    mistake:"Treating every escaped defect as an isolated, one-off mistake, missing the real pattern-level signal it provides about gaps in the test process itself.",
    example:"NimbusCart's real concurrency bug (JWT collision under load) was a genuine escaped-defect-style finding — caught only when k6 load testing was actually introduced, revealing a real prior process gap.",
    activity:{ type:"decision", instructions:"Decide the correct response to a rising defect leakage rate.",
      scenario:"Defect leakage from QA testing into production has been rising over the last three releases. What's the most valuable investigative question?",
      options:[
        {label:"\"How do we fix each individual escaped bug faster?\"", correct:false, feedback:"This addresses symptoms one at a time but misses the real, pattern-level process signal."},
        {label:"\"Why is our test PROCESS failing to catch these bugs before release — is there a systematic gap in coverage or approach?\"", correct:true, feedback:"Correct — this addresses the real, underlying process signal a rising leakage rate provides."},
        {label:"\"Whose fault is it that these bugs escaped?\"", correct:false, feedback:"Incorrect — this focuses on blame rather than genuine, constructive process investigation."}
      ]},
    quiz:[
      {q:"An escaped defect is best defined as...", opts:["Any bug found during testing","A bug found in production that should have been caught earlier","A bug that was never actually fixed","A cosmetic-only issue"], correct:1, exp:"Escaped defects specifically reached production, missing earlier detection."},
      {q:"A rising defect leakage rate is a real signal that...", opts:["Developers are getting worse individually","The test process itself may have a systematic gap worth investigating","Nothing meaningful — leakage is always random","The team should stop testing entirely"], correct:1, exp:"Leakage trends reveal genuine process-level issues, not just individual mistakes."},
      {q:"A bug reached production that no test could have found. What do you improve?", opts:["The report, so that the bug looks less serious to others","The process that left the gap", "The speed at which testers run the tests that already exist","Nothing, because some bugs always reach production"], correct:1, exp:"An escaped defect points to a kind of test you do not have. Add that kind, not just one more case."}
    ]
  },
  {
    id:"c18", num:18, title:"Real Executive Dashboard Lab", eyebrow:"Sector: Real Strategy Lab",
    badge:"Dashboard Analyst",
    story:"The Handler: <b>\u201cTwo dashboards, recruit. One shows YOUR real career record across this course. The other is NimbusCart's release data for your next decision.\u201d</b>",
    objectives:["Read and interpret a real, genuine executive-style quality dashboard","Distinguish your own real learning data from a fictional scenario dataset","Practice making a release decision from dashboard metrics"],
    explainHTML:`<p>This lab shows two genuinely distinct things: your own REAL career record (read live from this browser's actual localStorage across every module you've completed — exactly like the internship module's graduation screen), and a clearly-labeled FICTIONAL NimbusCart release dataset used for practicing dashboard-driven release decisions. Never confuse the two.</p>`,
    tip:"A real executive dashboard's value comes from turning raw numbers into a clear, defensible release recommendation — not just displaying metrics for their own sake.",
    mistake:"Presenting a dashboard's raw numbers to leadership without a clear, evidence-based recommendation attached — leaving the actual decision unclear.",
    example:"This lab's real section reuses the internship module's exact honest pattern: genuine data where available, clearly labeled zeros for anything not actually completed in this browser.",
    activity:{ type:"dashboard", instructions:"Review your real career record and the NimbusCart release dataset, then decide on release readiness.",
      task:"Review both dashboard sections, then answer the release-readiness decision below.",
      scenarioMetrics:{ passRate:87, criticalDefects:0, escapedBugsLastRelease:0, automationCoverage:64, securityStatus:"1 non-critical finding tracked", releaseReadinessScore:78 }
    },
    quiz:[
      {q:"Your dashboard shows a 98% pass rate. What do you ask first?", opts:["How can we present the number in a larger font?","What are the 2% that fail?","Which tester wrote the tests that are passing now?","Can we remove the failing tests to reach a full 100%?"], correct:1, exp:"Two failing payment tests matter more than two hundred passing ones. A percentage hides what is broken."},
      {q:"Practice data and real data appear on one dashboard. What must the page do?", opts:["Mix them, so that the charts have enough points to show","Label clearly which is which","Show the practice data first, because it looks better","Hide the source, because readers rarely ask about it"], correct:1, exp:"A reader who takes an example for a real result makes a wrong decision."},
      {q:"A real executive dashboard's core value is...", opts:["Displaying as many numbers as possible","Turning raw metrics into a clear, defensible release recommendation","Replacing the need for any human judgment","Only useful for junior engineers"], correct:1, exp:"Actionable interpretation, not raw display, is the real point."}
    ]
  },
  {
    id:"c19", num:19, title:"Stakeholder Communication &amp; Mentoring", eyebrow:"Sector: QA Leadership Practice",
    badge:"Communication Leader",
    story:"The Handler: <b>\u201cA QA Lead's real influence depends on being trusted by both a junior engineer AND a VP. Different audiences, same underlying honesty.\u201d</b>",
    objectives:["Adapt quality communication appropriately to different real audiences","Apply real mentoring principles to a junior engineer scenario","Recognize consistent honesty across all audiences as the real foundation"],
    explainHTML:`<p>Communicating with executives means leading with the real business impact and a clear recommendation (not technical jargon); mentoring a junior engineer means explaining REASONING, not just answers, so they genuinely grow (the earlier modules' whole journey, condensed for someone else). Both share the same real foundation: honest, evidence-based communication, adapted in FORM but never in substance.</p>`,
    tip:"Adapting communication style to your audience is professional; changing the actual, honest substance of what you report is not — the real facts stay the same regardless of who's listening.",
    mistake:"Softening or omitting real, important findings when reporting to executives specifically, versus being fully honest with peers — this is a serious, real integrity failure, not adaptive communication.",
    example:"Mentoring a junior QA engineer through NimbusCart's real severity/priority framework (the bug reporting module) by explaining the REASONING, not just handing them the answer, is genuine, effective mentoring.",
    activity:{ type:"decision", instructions:"Decide the correct approach to this stakeholder communication scenario.",
      scenario:"A QA Lead reports a critical defect fully and honestly to their engineering peers, but downplays its real severity when reporting to executives, hoping to avoid a difficult conversation. Is this acceptable communication adaptation?",
      options:[
        {label:"Yes — executives don't need the same level of technical detail as peers", correct:false, feedback:"Incorrect — this crosses from adapting FORM into changing actual SUBSTANCE, a real integrity failure, not legitimate audience adaptation."},
        {label:"No — audience-appropriate FORM (less jargon, clear business impact) is fine, but the actual honest substance of a finding must stay consistent regardless of audience", correct:true, feedback:"Correct — this is the real, essential distinction between legitimate adaptation and a serious integrity failure."},
        {label:"Yes, as long as the executive never finds out the full details", correct:false, feedback:"Incorrect — this is a serious professional integrity failure, not acceptable communication practice."}
      ]},
    quiz:[
      {q:"Adapting communication style by audience should change...", opts:["The actual honest substance of findings","The form, not the facts","The facts, because managers need a more positive message","Only the length of the report"], correct:1, exp:"Form can adapt; honest substance must remain consistent."},
      {q:"Effective mentoring of a junior QA engineer means explaining...", opts:["Only the final answer, without reasoning","The underlying REASONING, so the junior engineer genuinely grows their own judgment","Nothing — junior engineers should figure everything out alone","Only how to use tools, never concepts"], correct:1, exp:"Reasoning transfer is what builds real, lasting capability."},
      {q:"Downplaying a critical defect's severity specifically when reporting to executives is...", opts:["Acceptable audience adaptation","A failure of integrity","Reasonable, if the details are in an appendix of the report","Irrelevant to QA leadership"], correct:1, exp:"This crosses from form into substance, a real ethical problem."}
    ]
  },
  {
    id:"c20", num:20, title:"Mini Company Simulation — Full Leadership Workflow", eyebrow:"Sector: Applied Practice",
    badge:"Leadership Practitioner",
    story:"The Handler: <b>\u201cOne more practice run before your Final Boss. Put the complete QA leadership workflow together.\u201d</b>",
    objectives:["Sequence a complete QA leadership workflow","Connect every concept from this module into one coherent process","Prepare for the Final Boss Acting QA Lead assessment"],
    explainHTML:`<p>The complete workflow: <strong>assess risk \u2192 design a risk-based test strategy \u2192 build the concrete test plan \u2192 define entry/exit criteria \u2192 execute with continuous testing and quality gates \u2192 track real metrics/KPIs \u2192 communicate findings to the right audience \u2192 make the evidence-based release decision \u2192 mentor others through the process</strong>.</p>`,
    tip:"This sequence is your anchor for the Final Boss — risk first, strategy and plan next, execution with real gates, honest metrics, honest communication, and a defensible decision.",
    mistake:"Skipping straight to a release decision without the real, evidence-gathering steps (risk analysis, metrics tracking) that should genuinely inform it.",
    example:"This module's own real labs (Strategy Lab, Risk Matrix, Dashboard) each practiced a distinct, real piece of this exact leadership workflow.",
    activity:{ type:"order", instructions:"Arrange the complete QA leadership workflow in the correct order.",
      items:["Assess risk across business and technical dimensions","Design a risk-based test strategy","Build the concrete, executable test plan","Define entry and exit criteria","Execute testing with continuous testing and quality gates","Track real QA metrics and KPIs throughout","Communicate findings appropriately to each real audience","Make an evidence-based release decision","Mentor others through the process"]},
    quiz:[
      {q:"What should happen before designing a test strategy?", opts:["Nothing — strategy comes first with no prior input","Risk assessment across business and technical dimensions","The final release decision","Mentoring sessions"], correct:1, exp:"Strategy should be grounded in real risk assessment first."},
      {q:"Where does the release decision fall in this sequence?", opts:["After the first tests have passed in the new environment","After the findings are reported","Before any testing begins","It's not part of the real workflow"], correct:1, exp:"The decision should be evidence-based, following real data gathering."},
      {q:"Your team is new and the release is in three weeks. What do you do first?", opts:["Write a complete set of test cases for every feature","Find out what would hurt most if it failed","Choose an automation tool and train everyone to use it","Ask for more testers and wait until they have arrived"], correct:1, exp:"Risk comes first. It decides what the plan, the people and the tools are for."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"stratlab", label:"Stage 1 — Build the Global Release Test Strategy",
    intro:"Budget is limited, deadlines are tight. Allocate real testing effort across this global release's actual risk profile.",
    cfg:{ scenario:"NimbusCart's global release adds multi-currency checkout and third-party payment gateway integration — genuine security and API risk, moderate mobile risk, lower cosmetic risk.",
      categories:[
        {key:"manual", label:"Manual/UI Testing", idealMin:10, idealMax:20},
        {key:"api", label:"API Testing", idealMin:20, idealMax:35},
        {key:"security", label:"Security Testing", idealMin:20, idealMax:35},
        {key:"mobile", label:"Mobile Testing", idealMin:10, idealMax:20},
        {key:"performance", label:"Performance Testing", idealMin:10, idealMax:20}
      ]}},
  { key:"riskmatrix", label:"Stage 2 — Analyze Real Release Risks",
    intro:"Place each real risk on the matrix before deciding how to prioritize the tight remaining time.",
    cfg:{ risks:[
      {label:"Third-party payment gateway fails under real international load", likelihood:2, impact:3},
      {label:"Currency conversion rounding error affects displayed totals", likelihood:3, impact:2},
      {label:"Minor translation string missing on a rarely-used settings page", likelihood:2, impact:1},
      {label:"New payment gateway has an unpatched, publicly known vulnerability", likelihood:1, impact:3}
    ]}},
  { key:"decision", label:"Stage 3 — Developers Disagree",
    intro:"Two developers disagree: one wants to ship now, one wants two more days for the currency rounding fix.",
    cfg:{ scenario:"Given the real risk matrix just built (currency rounding scored as a real Medium-High risk), how should you resolve this disagreement as Acting QA Lead?",
      options:[
        {label:"Side with whichever developer has more seniority, regardless of the actual risk evidence", correct:false, feedback:"Incorrect — seniority isn't the same as evidence; the decision should be grounded in the real risk analysis just performed."},
        {label:"Use the real risk matrix evidence to make the call — if currency rounding scored as a genuine, meaningful risk, that evidence supports taking the two extra days", correct:true, feedback:"Correct — grounding the decision in real, already-gathered risk evidence is exactly the professional approach."},
        {label:"Avoid making any decision and let the disagreement continue unresolved", correct:false, feedback:"Incorrect — as Acting QA Lead, a clear, evidence-based decision is a real responsibility here."}
      ]}},
  { key:"dashboard", label:"Stage 4 — Review the Real Metrics Dashboard",
    intro:"Stakeholders want immediate deployment. Review the real dashboard before responding.",
    cfg:{ scenarioMetrics:{ passRate:91, criticalDefects:0, escapedBugsLastRelease:0, automationCoverage:71, securityStatus:"Currency rounding fix verified; payment gateway vulnerability patched and re-tested", releaseReadinessScore:88 } } },
  { key:"decision", label:"Stage 5 — Stakeholders Want Immediate Deployment",
    intro:"With the dashboard showing strong real metrics, stakeholders push for immediate deployment, skipping the final smoke test.",
    cfg:{ scenario:"The real metrics are strong (91% pass rate, 0 critical defects, security issue resolved). Stakeholders want to skip the final pre-deployment smoke test to save time. What's the correct response?",
      options:[
        {label:"Agree to skip it — the metrics are already strong enough", correct:false, feedback:"Incorrect — strong prior metrics don't substitute for confirming THIS specific build's real, current health before deployment."},
        {label:"Hold firm — even with strong metrics, the smoke test is a fast, cheap, real final check on this specific build and shouldn't be skipped under pressure", correct:true, feedback:"Correct — defending a real, low-cost safety check under pressure is exactly a QA Lead's genuine responsibility."},
        {label:"Skip it silently without informing anyone, to avoid conflict", correct:false, feedback:"Incorrect — this is dishonest and undermines the transparency a real leadership decision requires."}
      ]}},
  { key:"decision", label:"Stage 6 — Make the Final Release Decision",
    intro:"Smoke test held firm and passed. All real evidence is now in. Make the final call.",
    cfg:{ scenario:"Real risk was analyzed, the currency rounding fix was verified, the security vulnerability was patched, metrics are strong, and the final smoke test passed. What's the correct release decision?",
      options:[
        {label:"Approve the global release — every real risk identified was addressed and verified, and current metrics support a confident, evidence-based go decision", correct:true, feedback:"Correct — this is a complete, well-evidenced, professional release decision."},
        {label:"Delay indefinitely despite all real evidence supporting readiness, purely out of excess caution", correct:false, feedback:"Incorrect — indefinite delay without a specific, evidence-based concern isn't defensible either."},
        {label:"Approve without documenting any of the real evidence behind the decision", correct:false, feedback:"Incorrect — the decision should be documented with its real supporting evidence."}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Defend the Decision Before Leadership",
    intro:"Present and defend your release decision before NimbusCart's leadership team.",
    cfg:{
      scenario:"You built a risk-based strategy, resolved a developer disagreement with real evidence, reviewed real metrics, held firm on a final smoke test under pressure, and approved the release.",
      fields:[
        {key:"title", label:"Presentation Title",
          options:[
            {text:"Release update", tier:"weak", feedback:"Too vague for a leadership defense of a real decision."},
            {text:"Release decision", tier:"ok", feedback:"Better, but doesn't convey the actual outcome or the evidence behind it."},
            {text:"Global Release Approved: Risk-Based Strategy Executed, All Critical Risks Resolved and Verified", tier:"best", feedback:"Specific, confident, and states the real, evidenced outcome."}
          ]},
        {key:"evidence", label:"Supporting Evidence",
          options:[
            {text:"It seemed fine so we shipped it", tier:"weak", feedback:"No real evidence — this wouldn't survive a leadership follow-up question."},
            {text:"Metrics were good and we tested it", tier:"ok", feedback:"Better, but omits the specific risk analysis and disagreement-resolution process, real parts of the story."},
            {text:"Risk-based strategy allocated effort to the real payment/security risk profile; the currency rounding risk identified via the risk matrix was verified fixed; the known payment gateway vulnerability was patched and re-tested; final metrics showed 91% pass rate and 0 critical defects; the final smoke test was held firm and passed", tier:"best", feedback:"Complete, specific, and demonstrates the real professional process behind the decision."}
          ]},
        {key:"recommendation", label:"Final Recommendation",
          options:[
            {text:"We should be fine, probably", tier:"weak", feedback:"Too tentative given the real strength of the evidence gathered."},
            {text:"Release approved", tier:"ok", feedback:"Correct outcome, but doesn't carry the evidence with it."},
            {text:"Release approved — every identified real risk was addressed and verified, current metrics are strong, and this decision is fully evidenced and documented", tier:"best", feedback:"Confident, complete, and fully earned by the real work behind it."}
          ]}
      ]
    }}
];

return {
  lead: "Your eighteenth assignment — the transition from executing tests to designing and leading quality across an entire organization.",
  brief: "by the end of this module you'll be able to design a risk-based test strategy, define entry/exit criteria, read and act on real QA metrics, and make a defensible, evidence-based release decision under real organizational pressure.",
  outcomes: ["20 hands-on chapters, including real strategy allocation and risk matrix labs","An honest executive dashboard blending your real record with a labeled practice scenario","A Final Boss with genuinely different outcomes depending on your real choices"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart — Acting QA Lead: Global Release Decision", stages: BOSS_STAGES,
    debrief: "${esc(ending)}" }
};
});
