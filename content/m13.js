/* m13. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m13", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to DevOps", eyebrow:"Sector: DevOps Foundations",
    badge:"DevOps Recruit",
    story:"The Handler opens the CI/CD module. <b>\u201cEverything you've tested across twelve modules eventually has to actually reach production, recruit. This is how.\u201d</b>",
    objectives:["Define DevOps as a culture and set of practices","Understand DevOps as bridging Development and Operations","Recognize QA's place within this culture"],
    explainHTML:`<p><strong>DevOps</strong> is a culture and set of practices that bring Development and Operations together, emphasizing collaboration, automation, and fast, reliable, frequent delivery of software. It's not a single tool — it's a shared way of working, with quality as a responsibility spanning the entire team, not a separate final gate.</p>`,
    tip:"When people say 'DevOps' they usually mean the culture and practices, not any one specific tool — GitHub Actions, Jenkins, and Docker are tools that support DevOps, not DevOps itself.",
    mistake:"Treating 'DevOps' as synonymous with 'the CI/CD tool we use' — the tooling supports the culture, but isn't the culture itself.",
    example:"NimbusCart's real backend, storefront, and automated tests (built across the earlier modules) are exactly what a DevOps pipeline would build, test, and deploy automatically.",
    activity:{ type:"decision", instructions:"Decide the correct framing for DevOps.",
      scenario:"A teammate says 'DevOps just means we use GitHub Actions.' Is this an accurate definition?",
      options:[
        {label:"Yes — DevOps is defined by which specific CI/CD tool a team uses", correct:false, feedback:"Incorrect — DevOps is a culture and set of practices; the specific tool is an implementation detail, not the definition."},
        {label:"No — DevOps is a culture emphasizing collaboration, automation, and frequent delivery; tools like GitHub Actions support it but aren't DevOps itself", correct:true, feedback:"Correct — this is the accurate, industry-standard framing."},
        {label:"No — DevOps has nothing to do with tools at all", correct:false, feedback:"Incorrect — tools are a real, important part of enabling DevOps practices, just not the definition of DevOps itself."}
      ]},
    quiz:[
      {q:"DevOps is best described as...", opts:["A single specific tool","A culture that joins development and operations","A team that takes over the servers when developers have finished","A programming language"], correct:1, exp:"DevOps is fundamentally cultural, supported by tooling."},
      {q:"In a DevOps culture, quality is...", opts:["Only QA's responsibility, at the very end","A shared responsibility spanning the entire delivery lifecycle","Irrelevant until after release","Only relevant to Operations"], correct:1, exp:"DevOps treats quality as everyone's ongoing responsibility."},
      {q:"Is 'we use GitHub Actions' the same as 'we practice DevOps'?", opts:["Yes, as long as each developer is able to change the workflow file","Not necessarily, because a tool is not a culture","DevOps requires GitHub Actions specifically","Tools are irrelevant to DevOps"], correct:1, exp:"Tool adoption alone doesn't guarantee the cultural practices DevOps is really about."}
    ]
  },
  {
    id:"c2", num:2, title:"Traditional Development vs DevOps", eyebrow:"Sector: DevOps Foundations",
    badge:"Workflow Analyst",
    story:"The Handler: <b>\u201cOnce, releases happened every few months, by hand. See why that changed.\u201d</b>",
    objectives:["Compare traditional, siloed release workflows to DevOps practices","Understand the risk of large, infrequent releases","Recognize the benefit of smaller, frequent, automated releases"],
    explainHTML:`<p><strong>Traditional development</strong> often meant siloed teams, infrequent large releases, and manual deployment steps — each release carrying significant risk simply from its size and rarity. <strong>DevOps</strong> favors smaller, frequent, automated releases — each individually lower-risk, with faster feedback and easier rollback if something goes wrong.</p>`,
    tip:"A smaller release is easier to test thoroughly, easier to debug if something breaks, and easier to roll back — size and frequency directly affect real risk.",
    mistake:"Assuming less-frequent releases are inherently safer — in practice, large infrequent releases often carry MORE combined risk, not less, since more changes ship together untested in combination.",
    example:"NimbusCart's real backend has evolved across 13 modules through many small, incremental, testable changes — not one giant, risky rewrite.",
    activity:{ type:"decision", instructions:"Decide which release approach is actually lower-risk.",
      scenario:"Team A ships one large release every 3 months, bundling months of changes together. Team B ships small releases multiple times per week. Which approach generally carries lower risk per release?",
      options:[
        {label:"Team A — fewer releases means fewer chances for something to go wrong", correct:false, feedback:"Incorrect — bundling months of changes together actually increases the risk and blast radius of each individual release."},
        {label:"Team B — smaller, frequent releases are individually lower-risk, easier to test thoroughly, and easier to roll back if needed", correct:true, feedback:"Correct — this is a core DevOps principle: smaller, frequent changes reduce risk per release."},
        {label:"Neither — release frequency has no real bearing on risk", correct:false, feedback:"Incorrect — release size and frequency have a well-documented, real effect on risk."}
      ]},
    quiz:[
      {q:"Traditional, infrequent large releases tend to carry...", opts:["Lower risk than frequent small releases","More risk, because many changes ship together","Identical risk to small releases","Less risk, because there is more time to test between the releases"], correct:1, exp:"Bundling many changes together increases the blast radius of any single release."},
      {q:"A benefit of smaller, more frequent releases is...", opts:["Harder debugging","Easier debugging and rollback","Fewer tests, because each release is too small to need them","Slower feedback"], correct:1, exp:"Smaller changes are easier to reason about and recover from."},
      {q:"A release has 60 changes and one breaks checkout. What makes the search slow?", opts:["The tests have to run 60 times to find the right change","Any of the 60 changes could be the cause","The rollback has to remove the changes one after another","Only the last change can be tested without a new build"], correct:1, exp:"With a small release there are only a few suspects, and a rollback removes little."}
    ]
  },
  {
    id:"c3", num:3, title:"CI Fundamentals", eyebrow:"Sector: DevOps Foundations",
    badge:"CI Analyst",
    story:"The Handler: <b>\u201cContinuous Integration means every change gets verified automatically, immediately. No more surprises at release time.\u201d</b>",
    objectives:["Define Continuous Integration (CI)","Understand CI's core practice: frequent, automatically-verified merges","Recognize the risk CI mitigates"],
    explainHTML:`<p><strong>Continuous Integration (CI)</strong> means developers merge code changes frequently (often multiple times a day), with each merge automatically triggering a build and test run. This catches integration problems early and small, instead of discovering them all at once during a painful, infrequent "integration phase."</p>`,
    tip:"CI's real value comes from the word 'continuous' — infrequent, manual integration checks don't provide the same fast-feedback benefit, even if automated.",
    mistake:"Setting up automated builds/tests but only running them once a week, missing CI's core benefit of fast, continuous feedback on every single change.",
    example:"The real GitHub Actions workflow shipped alongside this module (ci.yml) runs automatically on every push, exactly the CI pattern this chapter describes.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct meaning.",
      pairs:[
        {term:"Continuous Integration (CI)", def:"Frequently merging code changes, each automatically built and tested"},
        {term:"Integration Problem", def:"An issue that only appears when multiple people's changes combine"},
        {term:"Fast Feedback", def:"Learning about a problem within minutes of introducing it, not weeks later"},
        {term:"CI Trigger", def:"The event (like a push or pull request) that starts an automated build/test run"}
      ]},
    quiz:[
      {q:"Continuous Integration's core practice is...", opts:["Merging code once a quarter","Merging often, with automatic checks","Releasing every change to customers as soon as it is written","Skipping automated tests"], correct:1, exp:"Frequent, automatically-verified merges are the essence of CI."},
      {q:"Why does the word 'continuous' matter in CI's name?", opts:["The build server has to keep running at night and on weekends","Fast, regular feedback is the whole point","Continuous just means 'automated'","It's purely a marketing term"], correct:1, exp:"Frequency is central to CI's actual value proposition."},
      {q:"An integration problem is specifically...", opts:["A bug in one person's isolated code","A failure that appears when changes are combined","A failure that appears when a developer has an old version installed","A UI design flaw"], correct:1, exp:"Integration problems are exactly what CI catches early."}
    ]
  },
  {
    id:"c4", num:4, title:"CD Fundamentals: Delivery vs Deployment", eyebrow:"Sector: DevOps Foundations",
    badge:"CD Analyst",
    story:"The Handler: <b>\u201cCD means two different things depending who you ask. Learn to tell them apart precisely.\u201d</b>",
    objectives:["Distinguish Continuous Delivery from Continuous Deployment","Understand the manual approval step Delivery retains","Recognize why this distinction matters for QA"],
    explainHTML:`<p><strong>Continuous Delivery</strong> means every change that passes automated checks is ready to release — but a human still approves the actual release to production. <strong>Continuous Deployment</strong> goes further: passing changes deploy to production automatically, with no manual approval step at all.</p>`,
    tip:"Continuous Deployment demands extremely high confidence in your automated test suite — without a human safety check, the tests themselves ARE the only gate.",
    mistake:"Using 'Continuous Delivery' and 'Continuous Deployment' interchangeably — they describe a meaningfully different level of automation and risk tolerance.",
    example:"NimbusCart's Final Boss mission in this module models Continuous Delivery — the learner reviews results and makes the final human approval call before production.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct meaning.",
      pairs:[
        {term:"Continuous Delivery", def:"Every passing change is release-ready, but a human approves the actual release"},
        {term:"Continuous Deployment", def:"Every passing change deploys to production automatically, no human approval"},
        {term:"Manual Approval Gate", def:"The human decision point Continuous Delivery retains before production"},
        {term:"Deployment Automation", def:"The automated mechanism that pushes a build to an environment"}
      ]},
    quiz:[
      {q:"The key difference between Continuous Delivery and Continuous Deployment is...", opts:["There's no real difference","Whether a person approves the release","Whether the application is tested in a staging environment","Delivery doesn't use automation at all"], correct:1, exp:"The manual approval gate is the defining distinction."},
      {q:"Continuous Deployment requires especially high confidence in...", opts:["Manual testing alone","The automated tests","The people who approve each release by hand","Nothing in particular"], correct:1, exp:"Without human review, automated tests must be trustworthy enough to fully gate releases."},
      {q:"Every change is tested automatically, and a lead presses the release button. What is this?", opts:["Continuous Deployment with an extra smoke test","Continuous Delivery","Continuous Integration without any delivery at all","A manual release process, because a person is involved"], correct:1, exp:"Everything is ready to ship at any time, but a person decides when. Without that button it is Continuous Deployment."}
    ]
  },
  {
    id:"c5", num:5, title:"The Software Delivery Pipeline", eyebrow:"Sector: DevOps Foundations",
    badge:"Pipeline Cartographer",
    story:"The Handler: <b>\u201cFrom a developer's commit to a real user's browser — that's the whole pipeline. Map it.\u201d</b>",
    objectives:["Understand the full software delivery pipeline conceptually","Recognize each major stage's purpose","Preview the stages this module's Pipeline Simulator will run"],
    explainHTML:`<p>A typical delivery pipeline: <strong>commit \u2192 build \u2192 automated tests (unit, API, UI) \u2192 quality gate \u2192 deploy to QA \u2192 deploy to staging \u2192 deploy to production</strong>. Each stage exists to catch a specific category of problem as early and cheaply as possible.</p>`,
    tip:"Earlier pipeline stages should be fast and cheap (unit tests), while later stages can be slower and more expensive (full UI automation) — this ordering gets fast feedback on cheap checks first.",
    mistake:"Running slow, expensive checks (like full UI automation) before fast, cheap ones (like unit tests) — this wastes time discovering an easily-caught problem the slow way.",
    example:"This module's Pipeline Simulator (later in this module) models exactly this stage ordering against NimbusCart's real backend.",
    activity:{ type:"diagram", instructions:"Click through each stage of a typical software delivery pipeline.",
      nodes:[
        {label:"Commit", detail:"A developer pushes a code change to source control."},
        {label:"Build", detail:"The application is compiled/assembled into a runnable artifact."},
        {label:"Automated Tests", detail:"Unit, API, and UI tests run automatically against the build."},
        {label:"Quality Gate", detail:"A checkpoint deciding whether results are good enough to proceed."},
        {label:"Deploy to QA/Staging", detail:"The build is deployed to pre-production environments for further validation."},
        {label:"Deploy to Production", detail:"The build reaches real users, often after a final approval."}
      ]},
    quiz:[
      {q:"Why order pipeline stages with fast, cheap checks first?", opts:["Slow checks can then be skipped if the fast ones pass","You learn about simple mistakes sooner","Slow checks should always run first","Fast checks are never useful"], correct:1, exp:"This ordering minimizes wasted time when an early, simple issue exists."},
      {q:"A Quality Gate's role in the pipeline is...", opts:["To slow things down for no reason","To decide if the build may continue","To replace the need for testing entirely","To choose which developer has to repair the build"], correct:1, exp:"Quality gates are decision points based on real results."},
      {q:"What does the 'Build' stage produce?", opts:["A test report only","An application that can be run","A deployment to production","A list of the tests that have to run in the next stage"], correct:1, exp:"Build produces the actual artifact later stages test and deploy."}
    ]
  },
  {
    id:"c6", num:6, title:"QA's Role in DevOps", eyebrow:"Sector: DevOps Foundations",
    badge:"Shift-Left Advocate",
    story:"The Handler: <b>\u201cIn a DevOps world, QA isn't the last stop before release. You're everywhere in the pipeline.\u201d</b>",
    objectives:["Understand 'shift-left' testing philosophy","Recognize QA's involvement across the whole pipeline, not just at the end","Connect this to skills from earlier modules"],
    explainHTML:`<p><strong>Shift-left</strong> means involving testing (and QA thinking) as early as possible in the delivery lifecycle — reviewing requirements, writing automated tests alongside development, and participating in pipeline design — rather than QA being a separate phase that happens only after development finishes.</p>`,
    tip:"Every automation skill from the earlier modules (API tests, SQL validation, Selenium, mobile, performance) is exactly what makes QA's pipeline participation possible — DevOps doesn't replace those skills, it puts them to work continuously.",
    mistake:"Assuming DevOps automation eliminates QA's role — in reality, QA's skills (writing the automated checks, interpreting results, investigating failures) become MORE central, not less.",
    example:"NimbusCart's real automated test suites (Selenium from the Selenium module, k6 from the performance module) are exactly the kind of artifacts this module's pipeline runs automatically.",
    activity:{ type:"decision", instructions:"Decide the correct understanding of QA's role in DevOps.",
      scenario:"A teammate worries that DevOps automation will eliminate the need for QA engineers. Is this an accurate concern?",
      options:[
        {label:"Yes — full automation replaces the need for QA entirely", correct:false, feedback:"Incorrect — someone still needs to design test strategy, write meaningful automated checks, and investigate failures; these are QA skills, not eliminated by automation."},
        {label:"No — QA's skills become MORE central in DevOps, since someone needs to design tests, interpret pipeline results, and investigate failures", correct:true, feedback:"Correct — DevOps changes HOW QA work happens, not whether it's needed."},
        {label:"Yes, but only for manual testers, not automation engineers", correct:false, feedback:"Incorrect — this still understates QA's ongoing, central role in a DevOps pipeline."}
      ]},
    quiz:[
      {q:"'Shift-left' means...", opts:["Testing only at the very end of development","Involving testing and QA thinking as early as possible in the lifecycle","Removing QA from the process","Only testing in production"], correct:1, exp:"Shift-left is about moving quality practices earlier, not eliminating them."},
      {q:"Does DevOps automation reduce the need for QA skills?", opts:["No, but testers are needed only before the first release","No, they become more important","Yes, QA becomes entirely unnecessary","DevOps has no relationship to QA at all"], correct:1, exp:"Automation amplifies the need for QA judgment, not replaces it."},
      {q:"Which of these checks belongs in a pipeline that runs on every push?", opts:["A two-hour endurance test of the whole system","A short smoke test of the login","An exploratory session with somebody from the support team","A usability study with five customers of the shop"], correct:1, exp:"Every push needs fast, reliable feedback. Long or human activities run on their own schedule."}
    ]
  },
  {
    id:"c7", num:7, title:"Development Environments", eyebrow:"Sector: Pipeline Infrastructure",
    badge:"Environment Strategist",
    story:"The Handler: <b>\u201cCode doesn't go straight from a developer's laptop to real customers. There are stops along the way.\u201d</b>",
    objectives:["Understand the purpose of Dev, QA, Staging, UAT, and Production environments","Recognize what each environment is for","Understand why environment parity matters"],
    explainHTML:`<p><strong>Development</strong>: where developers actively build and test locally. <strong>QA</strong>: a shared environment for testers to validate new changes. <strong>Staging</strong>: as close to production as possible, for final validation. <strong>UAT</strong> (User Acceptance Testing): where real business stakeholders confirm the software meets their needs. <strong>Production</strong>: where real users interact with the live system.</p>`,
    tip:"The closer an environment's configuration matches production (environment parity), the more trustworthy its test results are — a bug that only appears in production due to environment differences is a real, avoidable risk.",
    mistake:"Letting staging drift significantly out of sync with production's actual configuration, undermining the whole point of having a staging environment.",
    example:"NimbusCart's real backend (this course's whole qa-ops-api project) could realistically be deployed to each of these environment tiers as part of a real pipeline.",
    activity:{ type:"matching", instructions:"Click an environment, then click its correct purpose.",
      pairs:[
        {term:"Development", def:"Where developers actively build and test locally"},
        {term:"QA Environment", def:"A shared environment for testers to validate new changes"},
        {term:"Staging", def:"As close to production as possible, for final validation"},
        {term:"UAT", def:"Where real business stakeholders confirm the software meets their needs"}
      ]},
    quiz:[
      {q:"Staging environments exist to...", opts:["Replace production entirely","Copy production for a last check","Only be used by developers","Give developers a place to try unfinished ideas"], correct:1, exp:"Staging's value comes from closely resembling the real production environment."},
      {q:"UAT specifically involves...", opts:["Only automated tests","Business people confirming it meets their needs","Testers running the full regression suite again before the release","Only load testing"], correct:1, exp:"UAT is about business-side acceptance, not just technical verification."},
      {q:"Why does environment parity (staging closely matching production) matter?", opts:["It doesn't matter at all","Configuration differences can let bugs slip through that only appear in production","Parity only matters for UAT","Staging should always differ significantly from production"], correct:1, exp:"Environment drift undermines the trustworthiness of pre-production testing."}
    ]
  },
  {
    id:"c8", num:8, title:"Build Process &amp; Artifacts", eyebrow:"Sector: Pipeline Infrastructure",
    badge:"Build Analyst",
    story:"The Handler: <b>\u201cThe exact same build artifact should move through every environment. Never rebuild for each stage.\u201d</b>",
    objectives:["Understand the build process conceptually","Understand a build artifact as an immutable, versioned output","Recognize the risk of rebuilding per environment"],
    explainHTML:`<p>The <strong>build process</strong> transforms source code into a runnable <strong>artifact</strong> (a compiled binary, container image, or packaged application). Best practice: build ONCE, then promote that exact same artifact through QA \u2192 Staging \u2192 Production — never rebuild separately for each environment, which risks subtle differences sneaking in.</p>`,
    tip:"If you ever hear 'it worked in staging but not production,' rebuilding-per-environment is one of the first, most common root causes worth investigating.",
    mistake:"Rebuilding the application separately for each environment instead of promoting one single, immutable artifact — this opens the door to 'works in staging, fails in production' mysteries.",
    example:"A real CI pipeline (like the GitHub Actions workflow shipped with this module) builds NimbusCart's backend once; that same build would ideally be what's promoted through each environment.",
    activity:{ type:"decision", instructions:"Decide the correct build/promotion approach.",
      scenario:"A team currently rebuilds their application separately for QA, staging, and production, each time pulling the latest dependencies fresh. What risk does this introduce?",
      options:[
        {label:"No risk — rebuilding fresh each time is always safer", correct:false, feedback:"Incorrect — rebuilding separately risks pulling slightly different dependency versions or configurations at each stage, undermining confidence that what was tested is what actually ships."},
        {label:"A real risk: subtle differences between builds could mean what passed QA/staging isn't exactly what reaches production", correct:true, feedback:"Correct — building once and promoting the same artifact avoids this entire class of risk."},
        {label:"No risk, as long as the source code hasn't changed", correct:false, feedback:"Incorrect — even unchanged source code can produce different builds if dependency versions or environment details differ between rebuilds."}
      ]},
    quiz:[
      {q:"Best practice for build artifacts across environments is to...", opts:["Rebuild separately for each environment","Build once and promote the same file","Build again for each environment with the newest tools","Skip the build process for staging"], correct:1, exp:"One immutable, promoted artifact avoids subtle inter-build differences."},
      {q:"'It worked in staging but not production' is often caused by...", opts:["A staging server that has more memory than production","A separate build for each environment","Users being unpredictable","Always a network issue"], correct:1, exp:"This is a classic, common root cause worth investigating first."},
      {q:"A build artifact should be...", opts:["Mutable and frequently edited in place","Immutable and versioned once created","Rebuilt fresh before every deployment","Deleted immediately after use"], correct:1, exp:"Immutability is what makes promotion across environments trustworthy."}
    ]
  },
  {
    id:"c9", num:9, title:"GitHub Actions &amp; Writing a Real Workflow", eyebrow:"Sector: CI Tools",
    badge:"Workflow Engineer",
    story:"The Handler: <b>\u201cTime to write real CI configuration, not just talk about it.\u201d</b>",
    objectives:["Understand GitHub Actions' YAML-based workflow structure","Write a workflow with triggers, jobs, and steps","Connect this to the real, verified workflow shipped with this module"],
    explainHTML:`<p>A <strong>GitHub Actions</strong> workflow is defined in YAML: <code>on:</code> specifies triggers (like <code>push</code>), <code>jobs:</code> defines what runs, and each job's <code>steps:</code> are the actual commands executed, often using reusable <code>uses:</code> actions alongside custom <code>run:</code> shell commands.</p>`,
    tip:"This exact structure — on/jobs/steps — is real, working GitHub Actions syntax. The workflow shipped with this module (qa-ops-api-backend/.github/workflows/ci.yml) uses exactly this shape, and its shell steps were actually run and verified before delivery.",
    mistake:"Writing a workflow with no real verification step (like a health check or test run) — a pipeline that only builds but never verifies anything provides false confidence.",
    example:"This module's real ci.yml installs dependencies, starts NimbusCart's API, and runs two real smoke tests (health check, login) — verified to actually pass before this module shipped.",
    activity:{ type:"codelab", instructions:"Write a basic GitHub Actions workflow YAML structure that triggers on push and runs a health check.",
      task:"Write a workflow with 'on: push', a job with steps that check out the repo, set up Node, install dependencies, and run a health check command.",
      starterCode:"# your workflow YAML here\n",
      hint:"name: NimbusCart CI\non:\n  push:\n    branches: [main]\njobs:\n  build-and-test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: \"22\"\n      - run: npm ci\n      - run: curl -sf http://localhost:3000/api/health",
      requiredPatterns:[
        {regex:/on:\s*\n\s*push:/, label:"Triggers on push"},
        {regex:/jobs:/, label:"Defines a jobs section"},
        {regex:/runs-on:\s*ubuntu-latest/, label:"Specifies a runner (ubuntu-latest)"},
        {regex:/actions\/checkout@v4/, label:"Checks out the repository"},
        {regex:/npm ci/, label:"Installs dependencies with npm ci"},
        {regex:/curl[\s\S]*health/, label:"Includes a real health-check verification step"}
      ]},
    quiz:[
      {q:"In a GitHub Actions workflow, 'on:' specifies...", opts:["The job's name","The trigger — what event starts the workflow","The runner operating system","The final deployment target"], correct:1, exp:"'on:' defines triggering events like push or pull_request."},
      {q:"Why is a workflow with no real verification step (like a health check) risky?", opts:["It stops with an error when there is nothing for it to verify","It is green although nothing was verified", "Verification steps are optional busywork","Build-only pipelines are always sufficient"], correct:1, exp:"A pipeline needs to actually verify something to provide real value."},
      {q:"How do you check a workflow file before you rely on it?", opts:["Read the file twice and compare it with the documentation","Break something on purpose and see it turn red","Run it once, and trust it if the result is green","Copy it from a project in which it already works well"], correct:1, exp:"A check that has never failed has not proved anything. Make it fail once and you know that it works."}
    ]
  },
  {
    id:"c10", num:10, title:"Jenkins &amp; Azure DevOps Pipelines", eyebrow:"Sector: CI Tools",
    badge:"CI Tool Comparativist",
    story:"The Handler: <b>\u201cGitHub Actions isn't the only player. Know the landscape.\u201d</b>",
    objectives:["Understand Jenkins as a widely-used, self-hosted CI/CD tool","Understand Azure DevOps Pipelines conceptually","Recognize these tools share the same core CI/CD concepts despite different syntax"],
    explainHTML:`<p><strong>Jenkins</strong> is a mature, highly extensible, self-hosted CI/CD tool, configured via a <code>Jenkinsfile</code> (Groovy-based). <strong>Azure DevOps Pipelines</strong> is Microsoft's cloud CI/CD offering, using YAML similar in spirit to GitHub Actions. Despite different syntax, all these tools share the same core concepts: triggers, jobs/stages, steps, and artifacts.</p>`,
    tip:"Once you understand CI/CD concepts deeply (triggers, stages, artifacts, quality gates) through one tool, learning a different tool's specific syntax is a relatively small additional step.",
    mistake:"Treating each CI/CD tool as requiring entirely separate learning from scratch, instead of recognizing the shared underlying concepts across all of them.",
    example:"A Jenkinsfile and a GitHub Actions workflow both ultimately express the same idea — 'on this trigger, run these steps' — just with different specific syntax.",
    activity:{ type:"matching", instructions:"Click a CI/CD tool, then click its correct description.",
      pairs:[
        {term:"Jenkins", def:"A mature, highly extensible, self-hosted CI/CD tool using Jenkinsfile"},
        {term:"Azure DevOps Pipelines", def:"Microsoft's cloud CI/CD offering, using YAML pipelines"},
        {term:"GitHub Actions", def:"GitHub's built-in, YAML-based CI/CD platform"},
        {term:"Shared Core Concept", def:"Triggers, jobs/stages, and steps — present across all major CI/CD tools"}
      ]},
    quiz:[
      {q:"Jenkins is configured primarily via...", opts:["A GUI only, no code","A Jenkinsfile, typically Groovy-based","A YAML file identical to GitHub Actions","No configuration is needed"], correct:1, exp:"Jenkinsfile is Jenkins' standard pipeline-as-code approach."},
      {q:"Do Jenkins, Azure DevOps, and GitHub Actions share underlying concepts?", opts:["Yes, and a workflow file can be moved between them unchanged","Yes, only the syntax differs","Only Jenkins and Azure DevOps are related","These tools have nothing in common"], correct:1, exp:"The core CI/CD concepts transfer across tools, even with different syntax."},
      {q:"Why does learning a second CI/CD tool tend to be easier than the first?", opts:["It's actually harder","The underlying concepts transfer; only the specific syntax needs to be learned","Tools are never similar to each other","Only the first tool ever needs to be learned"], correct:1, exp:"Conceptual understanding transfers, reducing the learning curve for new tools."}
    ]
  },
  {
    id:"c11", num:11, title:"Docker Fundamentals", eyebrow:"Sector: Containers",
    badge:"Container Analyst",
    story:"The Handler: <b>\u201cDocker packages an application with everything it needs to run, consistently, anywhere. Learn why that matters.\u201d</b>",
    objectives:["Understand containers conceptually","Distinguish containers from virtual machines","Recognize why containers solve 'works on my machine'"],
    explainHTML:`<p>A <strong>container</strong> packages an application together with its dependencies and configuration into one portable unit, ensuring it runs consistently across different environments. Unlike a <strong>virtual machine</strong> (which virtualizes an entire OS), containers share the host OS kernel, making them significantly lighter-weight and faster to start.</p>`,
    tip:"Containers directly solve the classic 'works on my machine' problem — since the exact same container image runs identically in development, CI, staging, and production.",
    mistake:"Confusing a container with a full virtual machine — containers are much lighter-weight precisely because they don't virtualize a whole separate operating system.",
    example:"A real Docker setup for NimbusCart's backend would package Node.js, the application code, and all dependencies into one image, runnable identically anywhere Docker is installed.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct meaning.",
      pairs:[
        {term:"Container", def:"Packages an app with its dependencies for consistent, portable execution"},
        {term:"Container Image", def:"The packaged, versioned blueprint a container is created from"},
        {term:"Virtual Machine", def:"Virtualizes an entire separate operating system — heavier than a container"},
        {term:"'Works on my machine' problem", def:"Inconsistent behavior across environments — what containers directly solve"}
      ]},
    quiz:[
      {q:"A key difference between containers and virtual machines is...", opts:["Containers include their own operating system and drivers","Containers share the kernel of the host","VMs are always faster than containers","Containers require more resources than VMs"], correct:1, exp:"Shared kernel is the core architectural difference."},
      {q:"Containers directly help solve...", opts:["Only performance issues","The 'works on my machine' problem","The problem of code that nobody has reviewed yet","Only UI design issues"], correct:1, exp:"Consistency across environments is a container's core value."},
      {q:"A container image is best described as...", opts:["A running instance","The package a container is created from","A type of virtual machine","A picture of the running system taken for a backup"], correct:1, exp:"The image is the blueprint; the container is a running instance of it."}
    ]
  },
  {
    id:"c12", num:12, title:"Docker Compose, Networking &amp; Volumes", eyebrow:"Sector: Containers",
    badge:"Multi-Container Architect",
    story:"The Handler: <b>\u201cReal applications need more than one container. Learn how they talk to each other and keep data.\u201d</b>",
    objectives:["Understand Docker Compose for multi-container applications","Understand container networking conceptually","Understand volumes for persistent data"],
    explainHTML:`<p><strong>Docker Compose</strong> defines and runs multi-container applications (like an API server plus a database) from a single YAML file. Containers communicate over a defined <strong>network</strong>. <strong>Volumes</strong> persist data outside the container's own lifecycle — critical for databases, since a container itself is meant to be disposable, but the data usually isn't.</p>`,
    tip:"If a database's data is stored only inside the container itself (no volume), that data is lost the moment the container is removed — always use a volume for anything that needs to persist.",
    mistake:"Storing important data only inside a container's own filesystem without a volume, then losing it entirely when the container is rebuilt or removed.",
    example:"A real Docker Compose setup for NimbusCart might define the API container, plus a database container, connected over a shared network, with the database using a volume for persistent storage.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct meaning.",
      pairs:[
        {term:"Docker Compose", def:"Defines and runs multi-container applications from one YAML file"},
        {term:"Container Network", def:"How containers communicate with each other"},
        {term:"Volume", def:"Persists data outside a container's own disposable lifecycle"},
        {term:"Disposable Container", def:"A container meant to be freely rebuilt/removed, unlike its persisted data"}
      ]},
    quiz:[
      {q:"Docker Compose is used to...", opts:["Run a single container only","Run several containers from one file","Build one large container that holds several services","Only manage networking, nothing else"], correct:1, exp:"Compose orchestrates multiple related containers together."},
      {q:"Why use a volume for a database container's data?", opts:["Volumes are unnecessary for databases","The data survives when the container is replaced","The database can use more memory than the container is allowed","Volumes are only for networking"], correct:1, exp:"Volumes persist data beyond the container's own disposable lifecycle."},
      {q:"Container networking primarily enables...", opts:["Faster CPU performance","Containers to communicate with each other","Automatic code deployment","Automatic test writing"], correct:1, exp:"Networking is how multi-container applications' pieces talk to each other."}
    ]
  },
  {
    id:"c13", num:13, title:"Running Automated Tests in CI", eyebrow:"Sector: Pipeline Practice",
    badge:"CI Test Runner",
    story:"The Handler: <b>\u201cTests sitting on a developer's laptop protect nobody. They need to run automatically, every time.\u201d</b>",
    objectives:["Understand why automated tests must run inside the CI pipeline","Recognize common test categories run in CI","Understand test result reporting within a pipeline"],
    explainHTML:`<p>Automated tests (unit, API, UI, and more) provide their real value only when run automatically as part of CI — on every relevant change, not just occasionally on someone's local machine. CI pipelines typically run faster tests (unit, API) before slower ones (full UI automation), and report clear pass/fail results back to the team.</p>`,
    tip:"A test suite that only ever runs manually, on a developer's own machine, provides almost none of CI's real safety benefit — automation only protects the team when it runs automatically, for everyone.",
    mistake:"Writing excellent automated tests but never actually wiring them into the CI pipeline, so they only run when someone remembers to run them manually.",
    example:"This module's real ci.yml workflow runs real smoke tests automatically on every push — exactly the pattern this chapter describes, not just a manual local habit.",
    activity:{ type:"decision", instructions:"Decide the correct approach to automated testing value.",
      scenario:"A team has excellent, well-written automated tests, but they only ever get run manually by individual developers on their own machines, inconsistently. Is the team getting CI's real benefit from these tests?",
      options:[
        {label:"Yes — well-written tests provide full value regardless of how or when they're run", correct:false, feedback:"Incorrect — tests only run manually and inconsistently miss CI's core benefit: automatic, reliable verification on every relevant change."},
        {label:"No — the tests need to run automatically within the CI pipeline itself to provide real, consistent, team-wide protection", correct:true, feedback:"Correct — automation's value comes from consistent, automatic execution, not just existing."},
        {label:"Yes, as long as the tests themselves are well-written", correct:false, feedback:"Incorrect — test quality alone doesn't substitute for actually running them automatically and consistently."}
      ]},
    quiz:[
      {q:"Automated tests provide their real safety value when...", opts:["They exist, regardless of how they're run","They run automatically within CI, on every relevant change","They're only run manually by senior engineers","They're written but never executed"], correct:1, exp:"Consistent, automatic execution is what makes automation actually protective."},
      {q:"CI pipelines typically order test categories by...", opts:["Random order","Running faster tests before slower ones, for quicker feedback","Always running the slowest tests first","Alphabetical order"], correct:1, exp:"Fast-first ordering optimizes for quick feedback."},
      {q:"The smoke tests pass in 2 minutes and the full suite takes 50. What runs on every push?", opts:["The full suite, because a push can change anything","The smoke tests", "Neither, because both of them belong to the release day","A different random half of the full suite on each push"], correct:1, exp:"Quick checks give feedback while the change is fresh. The full suite can run at night or before a release."}
    ]
  },
  {
    id:"c14", num:14, title:"Environment Variables &amp; Secrets", eyebrow:"Sector: Pipeline Practice",
    badge:"Configuration Analyst",
    story:"The Handler: <b>\u201cA pipeline that hardcodes a production password directly in its config is a real, common disaster waiting to happen.\u201d</b>",
    objectives:["Understand environment variables for configuration","Understand secrets management specifically for sensitive values","Recognize the risk of hardcoded configuration"],
    explainHTML:`<p><strong>Environment variables</strong> let the same build artifact behave correctly across different environments (different database URLs, API endpoints) without being rebuilt. Sensitive values (API keys, passwords, signing secrets) need dedicated <strong>secrets management</strong> — never hardcoded directly in source code or plain configuration files.</p>`,
    tip:"If a secret ever gets committed to source control, rotating (changing) that secret is necessary even after removing it from the code — it may already be permanently visible in the repository's history.",
    mistake:"Hardcoding a database password or API key directly into source code — this is exactly the kind of Security Misconfiguration risk covered in the security module.",
    example:"NimbusCart's real backend already reads its JWT_SECRET from an environment variable (with a clearly-labeled insecure default only for local development) rather than hardcoding it — the correct pattern.",
    activity:{ type:"decision", instructions:"Decide the correct handling of a sensitive configuration value.",
      scenario:"A developer needs the pipeline to use a real production API key. What's the correct way to provide it?",
      options:[
        {label:"Hardcode the API key directly into the source code for simplicity", correct:false, feedback:"Incorrect — hardcoded secrets in source code are a serious, well-known security risk, especially once committed to version control history."},
        {label:"Store it in the CI/CD platform's secrets management feature, injected as an environment variable at runtime", correct:true, feedback:"Correct — this keeps the secret out of source code while still making it available where needed."},
        {label:"Share it with the team over a public chat channel for convenience", correct:false, feedback:"Incorrect — this exposes the secret broadly and insecurely, with no real access control."}
      ]},
    quiz:[
      {q:"Environment variables let the same build artifact...", opts:["Never change behavior at all","Run in any environment without a rebuild","Only run in production","Remember which environment it was tested in before"], correct:1, exp:"Environment variables enable configuration without rebuilding."},
      {q:"Why never hardcode a secret directly in source code?", opts:["The code runs slower when a secret has to be read from a file","Anyone who can read the history can read it","Hardcoding is required for CI to work","Secrets don't need special handling"], correct:1, exp:"This connects directly to the security module's Misconfiguration lessons."},
      {q:"If a secret is accidentally committed to source control, what should happen?", opts:["Nothing, as long as it's later removed from the code","The secret should be rotated (changed), since it may remain visible in repository history","Only the commit message needs to be edited","Secrets can't actually be committed accidentally"], correct:1, exp:"Removal alone doesn't erase history — rotation is the real fix."}
    ]
  },
  {
    id:"c15", num:15, title:"Quality Gates", eyebrow:"Sector: Pipeline Practice",
    badge:"Quality Gatekeeper",
    story:"The Handler: <b>\u201cNot every passing pipeline should automatically proceed. A quality gate is where you draw the real line.\u201d</b>",
    objectives:["Understand quality gates as pipeline checkpoints","Recognize common quality gate criteria","Understand how to set meaningful, defensible thresholds"],
    explainHTML:`<p>A <strong>quality gate</strong> is a checkpoint in the pipeline that decides whether results are good enough to proceed — based on criteria like test pass rate, code coverage percentage, or zero critical security findings. A build failing the quality gate should stop before reaching further environments, especially production.</p>`,
    tip:"Quality gate thresholds should be meaningful and defensible (like '0 critical security findings'), not arbitrary — a threshold nobody can justify tends to get quietly ignored or bypassed over time.",
    mistake:"Setting a quality gate threshold so loose it never actually blocks anything, defeating its entire purpose as a real safety checkpoint.",
    example:"This module's Final Boss mission includes a real quality-gate-style decision point, based on genuine test results from earlier pipeline stages.",
    activity:{ type:"decision", instructions:"Decide the correct quality gate response.",
      scenario:"A pipeline's quality gate is configured to block deployment if any critical security finding exists. A critical finding is discovered during automated security checks. What should happen?",
      options:[
        {label:"Proceed to production anyway, since the rest of the pipeline passed", correct:false, feedback:"Incorrect — this defeats the entire purpose of the quality gate; a critical security finding should block deployment as configured."},
        {label:"Block deployment at this gate — the critical finding must be resolved before proceeding further", correct:true, feedback:"Correct — this is exactly what a quality gate is for: stopping problematic builds before they reach production."},
        {label:"Lower the quality gate's threshold so this finding no longer blocks anything", correct:false, feedback:"Incorrect — quietly weakening the gate to avoid a real finding defeats its purpose and hides real risk."}
      ]},
    quiz:[
      {q:"A quality gate's purpose is to...", opts:["Slow down every pipeline for no reason","Decide if the build may proceed","Record how long each stage of the pipeline has taken","Only apply to production deployments"], correct:1, exp:"Quality gates are decision checkpoints based on real criteria."},
      {q:"Why should quality gate thresholds be meaningful and defensible?", opts:["Arbitrary thresholds are just as effective","A threshold nobody can justify tends to get quietly ignored or bypassed over time","Thresholds don't need justification","Meaningful thresholds slow down releases unnecessarily"], correct:1, exp:"Defensible criteria are more likely to be respected and maintained."},
      {q:"If a critical security finding blocks a quality gate, the correct response is to...", opts:["Ignore it and proceed","Lower the threshold to avoid the block","Block deployment and resolve the finding before proceeding","Delete the finding from the report"], correct:2, exp:"The gate should function as designed — blocking until the real issue is resolved."}
    ]
  },
  {
    id:"c16", num:16, title:"Pipeline Failures &amp; Debugging", eyebrow:"Sector: Pipeline Practice",
    badge:"Pipeline Investigator",
    story:"The Handler: <b>\u201cA red pipeline isn't the end of the story — it's the start of an investigation.\u201d</b>",
    objectives:["Apply a systematic approach to investigating a failed pipeline","Distinguish an application bug from a flaky/broken automation issue","Understand the value of pipeline logs"],
    explainHTML:`<p>Investigating a pipeline failure means reading the actual logs at the failing stage, reproducing the issue if possible, and determining whether it's a genuine application bug or a test/automation problem (like a flaky test or an environment issue). This distinction directly affects what needs fixing, and by whom.</p>`,
    tip:"Before assuming a failure is 'just a flaky test,' actually read the failure's specific error — dismissing real failures as flakiness is a common, risky habit that lets real bugs slip through.",
    mistake:"Automatically re-running a failed pipeline hoping it passes the second time, without ever reading why it actually failed the first time.",
    example:"This module's real ci.yml uploads server logs as a build artifact specifically so a failure can actually be investigated, not just guessed at.",
    activity:{ type:"decision", instructions:"Decide the correct pipeline failure investigation approach.",
      scenario:"A pipeline's API test stage fails. A teammate suggests just re-running the pipeline, assuming it's 'probably just flaky.' What's the more rigorous approach?",
      options:[
        {label:"Just re-run it — flaky tests are common and this is faster", correct:false, feedback:"Incorrect — assuming flakiness without investigation risks missing a real, genuine application bug."},
        {label:"Read the actual failure logs first to determine whether this is a genuine application bug or a real automation/environment issue, before deciding how to proceed", correct:true, feedback:"Correct — investigation should come before dismissal, every time."},
        {label:"Disable the failing test so the pipeline passes", correct:false, feedback:"Incorrect — disabling a test to force a pass hides the real issue instead of resolving it."}
      ]},
    quiz:[
      {q:"Investigating a pipeline failure should start with...", opts:["Assuming it's flaky and re-running immediately","Reading the actual logs at the failing stage","Disabling the failing test","Ignoring it until someone complains"], correct:1, exp:"Real investigation starts with the actual evidence, not assumptions."},
      {q:"Why is 'just re-run it' risky as a default response to failures?", opts:["It deletes the log of the run that has failed before","It can hide a real defect","Re-running always fixes real bugs","This is always the correct first step"], correct:1, exp:"Dismissing failures without investigation can let real bugs through."},
      {q:"Disabling a failing test just to make the pipeline pass...", opts:["Gives the developer more time to find the cause of the failure","Hides the problem","Is required practice","Has no real downside"], correct:1, exp:"This masks rather than fixes the actual problem."}
    ]
  },
  {
    id:"c17", num:17, title:"Deployment Strategies", eyebrow:"Sector: Deployment",
    badge:"Deployment Strategist",
    story:"The Handler: <b>\u201cHow you deploy matters as much as what you deploy. Learn the three classic strategies.\u201d</b>",
    objectives:["Understand Blue/Green deployment","Understand Rolling deployment","Understand Canary deployment"],
    explainHTML:`<p><strong>Blue/Green</strong>: run two identical production environments, switching traffic entirely from old ("blue") to new ("green") once verified — enables instant rollback. <strong>Rolling</strong>: gradually replace old instances with new ones, a few at a time. <strong>Canary</strong>: release the new version to a small subset of real users first, expanding gradually if it performs well.</p>`,
    tip:"Canary deployments are especially valuable for catching issues that only appear under real production traffic patterns — something pre-production testing can never fully replicate.",
    mistake:"Assuming all deployment strategies are interchangeable — each has real, distinct tradeoffs in rollback speed, resource cost, and risk exposure.",
    example:"NimbusCart's Final Boss mission in this module includes a real deployment-strategy decision point, grounded in these exact tradeoffs.",
    activity:{ type:"matching", instructions:"Click a deployment strategy, then click its correct description.",
      pairs:[
        {term:"Blue/Green", def:"Two identical environments; traffic switches entirely once verified, enabling instant rollback"},
        {term:"Rolling", def:"Gradually replaces old instances with new ones, a few at a time"},
        {term:"Canary", def:"Releases to a small subset of real users first, expanding gradually if successful"},
        {term:"Instant Rollback", def:"A key benefit Blue/Green deployment specifically enables"}
      ]},
    quiz:[
      {q:"Blue/Green deployment's key benefit is...", opts:["Testing a new version with a small group of users","Switching back at once","Requiring no testing at all","Eliminating the need for monitoring"], correct:1, exp:"Instant rollback is Blue/Green's defining advantage."},
      {q:"Canary deployment is especially good at catching...", opts:["Problems that automated tests found before the release","Problems that need real traffic to appear","Only cosmetic bugs","Only database issues"], correct:1, exp:"Real user traffic reveals things pre-production testing can't fully replicate."},
      {q:"Rolling deployment works by...", opts:["Switching all traffic instantly","Gradually replacing old instances with new ones, a few at a time","Releasing to a tiny subset of users only","Requiring two full separate environments"], correct:1, exp:"Gradual instance replacement is Rolling deployment's core mechanism."}
    ]
  },
  {
    id:"c18", num:18, title:"Feature Flags", eyebrow:"Sector: Deployment",
    badge:"Feature Flag Analyst",
    story:"The Handler: <b>\u201cDeploying code and releasing a feature don't have to happen at the same moment. Feature flags separate them.\u201d</b>",
    objectives:["Understand feature flags conceptually","Recognize how flags decouple deployment from release","Understand testing implications of feature flags"],
    explainHTML:`<p>A <strong>feature flag</strong> is a toggle controlling whether a feature is active, independent of deployment — code can be deployed to production 'dark' (flag off), then enabled later without a new deployment. This decouples <em>deploying code</em> from <em>releasing a feature to users</em>, two genuinely different events.</p>`,
    tip:"When testing a feature behind a flag, always verify both states explicitly — flag ON and flag OFF — since real users may experience either, depending on rollout stage.",
    mistake:"Only testing a new feature with its flag enabled, never verifying the application behaves correctly with the flag OFF (the state most real users might initially be in).",
    example:"A gradual NimbusCart feature rollout might enable a new checkout flow for 5% of users via a feature flag, expanding gradually while monitoring real results.",
    activity:{ type:"decision", instructions:"Decide the correct testing approach for a feature flag.",
      scenario:"A new feature is built behind a feature flag, currently disabled for all users in production. The team only tested with the flag enabled. Is this sufficient testing coverage?",
      options:[
        {label:"Yes — testing with the flag enabled is all that matters, since that's the eventual target state", correct:false, feedback:"Incorrect — most real users are currently experiencing the flag-OFF state, which also needs explicit verification."},
        {label:"No — both flag states (on and off) need explicit verification, since real users may experience either depending on rollout stage", correct:true, feedback:"Correct — feature flags create two genuinely different states, both worth testing."},
        {label:"Yes, since the flag-OFF state is identical to how the application worked before", correct:false, feedback:"Incorrect — this assumption should be explicitly verified, not simply assumed to be true."}
      ]},
    quiz:[
      {q:"A feature flag primarily allows...", opts:["Only visual styling changes","Deploy code before users can see it","Skipping the build process entirely","Show each user a version that matches their language"], correct:1, exp:"Flags decouple deployment from release, two distinct events."},
      {q:"Why test both flag-ON and flag-OFF states explicitly?", opts:["The flag is removed from the code when one state is tested","Real users can meet either state","Flag states never actually differ","Testing flag-OFF is never necessary"], correct:1, exp:"Both states are real, distinct scenarios worth verifying."},
      {q:"Deploying code 'dark' (flag off) means...", opts:["The deployment fails","The code is live but users cannot see it","The code is stored in Git but has not been deployed yet","The application crashes"], correct:1, exp:"Dark deployment separates code presence from feature activation."}
    ]
  },
  {
    id:"c19", num:19, title:"Pipeline Simulator — Run a Real Release Pipeline", eyebrow:"Sector: Real Pipeline Lab",
    badge:"Pipeline Operator",
    story:"The Handler: <b>\u201cTime to actually run one. Some stages here are genuinely real — watch closely which ones.\u201d</b>",
    objectives:["Run a multi-stage CI/CD pipeline against the real NimbusCart backend","Distinguish real verification stages from honestly-labeled simulated ones","Interpret an overall pipeline result"],
    explainHTML:`<p>This lab runs a realistic release pipeline. <strong>Build</strong>, <strong>API Tests</strong>, <strong>Database Validation</strong>, and <strong>Security Checks</strong> send genuine requests to NimbusCart's real, running backend. <strong>Unit Tests</strong>, <strong>Static Analysis</strong>, and <strong>UI Automation</strong> are clearly labeled SIMULATED, since a real JVM/browser/Selenium session isn't available inside this page — exactly the same honesty principle used for JMeter in the performance module and Appium in the mobile module.</p>`,
    tip:"Notice that a real pipeline result depends on EVERY stage — a single real failure (like the backend being offline) should stop the pipeline, exactly like the Quality Gate chapter described.",
    mistake:"Treating simulated stages as if they were real verification — always know which parts of a pipeline demo are genuinely checking something, and which are illustrative.",
    activity:{ type:"pipeline", instructions:"Run the pipeline and observe which stages perform real checks against the live backend.",
      task:"Run the full pipeline at least once and review the real results.",
      stages:[
        {key:"build", label:"Build", kind:"real"},
        {key:"unit", label:"Unit Tests", kind:"sim"},
        {key:"static", label:"Static Analysis", kind:"sim"},
        {key:"api", label:"API Tests", kind:"real"},
        {key:"db", label:"DB Validation", kind:"real"},
        {key:"ui", label:"UI Automation", kind:"sim"},
        {key:"security", label:"Security Checks", kind:"real"},
        {key:"gate", label:"Quality Gate", kind:"gate"},
        {key:"deployqa", label:"Deploy to QA", kind:"sim"}
      ]},
    example:"A real production pipeline would have far more real stages than this lab can run from a browser — but the principle (verify, then gate, then deploy) is exactly the same.",
    quiz:[
      {q:"Which of this lab's stages send genuine requests to the real backend?", opts:["Unit tests, UI automation and the release gate","Build, API, database and security","Only Unit Tests","All stages equally"], correct:1, exp:"These four stages perform real verification; the rest are honestly simulated."},
      {q:"Why are Unit Tests and UI Automation simulated in this lab, not real?", opts:["They would take several hours to run on a normal computer","This page has no JVM or browser session","Simulation is always preferred over reality","These stages don't exist in real pipelines"], correct:1, exp:"This mirrors the same honesty principle from the mobile and performance modules."},
      {q:"If one real stage fails (like the backend being offline), what should happen?", opts:["Continue as if nothing happened","The pipeline stops","The remaining stages run, and the result is a warning","Skip straight to production deployment"], correct:1, exp:"A real failure should halt the pipeline, matching the Quality Gate chapter's lesson."}
    ]
  },
  {
    id:"c20", num:20, title:"Release Readiness &amp; Mini Company Simulation", eyebrow:"Sector: Release Practice",
    badge:"Release Practitioner",
    story:"The Handler: <b>\u201cOne more practice run before your final assessment. Put the whole release process together.\u201d</b>",
    objectives:["Sequence a complete release readiness process","Connect every concept from this module into one coherent workflow","Prepare for the Final Boss production-readiness assessment"],
    explainHTML:`<p>The complete release workflow: <strong>commit \u2192 CI build and test \u2192 quality gate \u2192 deploy to QA \u2192 deploy to staging \u2192 production smoke testing \u2192 release approval decision \u2192 production deployment \u2192 monitor</strong>.</p>`,
    tip:"When a real release feels overwhelming, this sequence is your anchor — it tells you what should be happening right now, and what comes next.",
    mistake:"Skipping straight to a production deployment decision without having actually verified each earlier stage in sequence.",
    example:"This module's own real GitHub Actions workflow and Pipeline Simulator both follow exactly this sequence, grounded in NimbusCart's real backend.",
    activity:{ type:"order", instructions:"Arrange the complete release readiness workflow in the correct order.",
      items:["Developer commits code","CI automatically builds and tests the change","Quality gate evaluates the results","Deploy to QA environment","Deploy to staging environment","Run production smoke tests after deployment","Make the final release approval decision","Deploy to production","Monitor the live deployment"]},
    quiz:[
      {q:"What comes immediately after a developer commits code?", opts:["Production deployment","CI builds and tests the change","A tester installs the change in the staging environment","UAT sign-off"], correct:1, exp:"CI's automatic build/test is the immediate next step after commit."},
      {q:"Where does the release approval decision fall in the sequence?", opts:["Before any testing happens","After staging, before production","After production deployment","After production, when the first users have tried it"], correct:1, exp:"Approval comes after sufficient verification, before the final production push."},
      {q:"Why does monitoring appear as the final step, not the first?", opts:["It repeats the smoke tests with a larger number of users","It watches the live system","Monitoring should happen before any code is written","Monitoring replaces the need for testing"], correct:1, exp:"Monitoring validates the live, deployed state — necessarily the last step."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"pipeline", label:"Stage 1 — Run the Full Release Pipeline",
    intro:"Trigger the release pipeline for the scheduled production deployment and monitor every stage.",
    cfg:{ stages:[
      {key:"build", label:"Build", kind:"real"},
      {key:"unit", label:"Unit Tests", kind:"sim"},
      {key:"api", label:"API Tests", kind:"real"},
      {key:"db", label:"DB Validation", kind:"real"},
      {key:"ui", label:"UI Automation", kind:"sim"},
      {key:"security", label:"Security Checks", kind:"real"},
      {key:"gate", label:"Quality Gate", kind:"gate"}
    ]}},
  { key:"decision", label:"Stage 2 — Investigate a Simulated Stage Note",
    intro:"A teammate asks why the UI Automation stage shows 'SIMULATED' instead of real results.",
    cfg:{ scenario:"A teammate is confused why UI Automation shows as SIMULATED in the pipeline results, while API Tests shows REAL. How should you explain this?",
      options:[
        {label:"UI Automation results don't actually matter, so it doesn't matter that they're simulated", correct:false, feedback:"Incorrect — this dismisses a real distinction that matters for interpreting the pipeline's actual confidence level."},
        {label:"No real browser/Selenium session is available in this environment, so that stage is honestly labeled as simulated rather than faking a real result", correct:true, feedback:"Correct — this is the same honesty principle used throughout this course whenever real execution isn't feasible."},
        {label:"SIMULATED means the stage failed", correct:false, feedback:"Incorrect — SIMULATED describes HOW the stage ran, not whether it passed or failed."}
      ]}},
  { key:"decision", label:"Stage 3 — Approve Deployment to QA",
    intro:"The pipeline passed its quality gate. Decide whether to approve deployment to the QA environment.",
    cfg:{ scenario:"All real pipeline stages passed, and the quality gate cleared. Should deployment to the QA environment proceed?",
      options:[
        {label:"No — wait for a separate, additional approval process before QA specifically", correct:false, feedback:"Incorrect — QA is an earlier, lower-risk environment; a passing quality gate is the appropriate signal to proceed here."},
        {label:"Yes — a passing quality gate is exactly the signal needed to proceed to the QA environment", correct:true, feedback:"Correct — QA deployment is the next appropriate step after a passing gate."},
        {label:"Yes, but skip QA and deploy directly to production instead", correct:false, feedback:"Incorrect — skipping intermediate environments defeats the purpose of staged verification."}
      ]}},
  { key:"decision", label:"Stage 4 — Approve Deployment to Staging",
    intro:"QA deployment succeeded with no new issues. Decide on staging.",
    cfg:{ scenario:"The build has been running cleanly in the QA environment with no new issues found. Should it proceed to staging?",
      options:[
        {label:"No — repeat the exact same QA testing again on staging with no new value added", correct:false, feedback:"Incorrect — staging serves a different purpose (closer production parity), not simply repeating QA."},
        {label:"Yes — proceed to staging for final, production-parity validation", correct:true, feedback:"Correct — staging is the next appropriate step, offering validation closer to real production conditions."},
        {label:"No — staging should be skipped entirely for this release", correct:false, feedback:"Incorrect — skipping staging removes a valuable, distinct validation step."}
      ]}},
  { key:"pipeline", label:"Stage 5 — Run Production Smoke Tests",
    intro:"Staging validated successfully. Run smoke tests as if verifying the production deployment itself.",
    cfg:{ stages:[
      {key:"build", label:"Smoke: Health", kind:"real"},
      {key:"api", label:"Smoke: API", kind:"real"},
      {key:"security", label:"Smoke: Security Headers", kind:"real"}
    ]}},
  { key:"decision", label:"Stage 6 — Make the Production Deployment Decision",
    intro:"With the full pipeline, staging validation, and smoke tests complete, make the final call.",
    cfg:{ scenario:"Every pipeline stage passed, staging validated successfully, and production smoke tests confirmed the backend, API, and security headers are all healthy. What's the correct production deployment decision?",
      options:[
        {label:"Block production deployment anyway, out of general caution with no specific new concern", correct:false, feedback:"Incorrect — blocking without a specific, evidence-based concern isn't a defensible quality decision."},
        {label:"Approve production deployment — every real verification stage passed, staging validated cleanly, and smoke tests confirm health", correct:true, feedback:"Correct — this is a well-evidenced, appropriate go decision."},
        {label:"Approve deployment without running any production smoke tests afterward", correct:false, feedback:"Incorrect — post-deployment smoke testing remains valuable even after a successful pipeline and staging validation."}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Present the Release Report",
    intro:"Document your final release decision for the team.",
    cfg:{
      scenario:"You ran the full release pipeline, approved QA and staging deployments, ran production smoke tests, and made the final production deployment decision.",
      fields:[
        {key:"title", label:"Report Title",
          options:[
            {text:"Release done", tier:"weak", feedback:"Too vague — doesn't summarize the actual process or outcome."},
            {text:"Release results, mostly good", tier:"ok", feedback:"Better, but not specific or professional enough for a real report."},
            {text:"NimbusCart Production Release: full pipeline verified, staged deployment completed, production smoke tests passed", tier:"best", feedback:"Specific, professional, and states the actual verified outcome."}
          ]},
        {key:"steps", label:"What Was Done",
          options:[
            {text:"Ran the pipeline", tier:"weak", feedback:"No real detail on what was actually done."},
            {text:"Ran the pipeline and deployed", tier:"ok", feedback:"Better, but missing the staged approval process and smoke testing."},
            {text:"Ran the full CI pipeline (build, tests, quality gate), approved staged deployment through QA and staging, executed production smoke tests, and confirmed all real verification stages passed", tier:"best", feedback:"Precise and complete — exactly what a release report needs."}
          ]},
        {key:"decision", label:"Final Decision",
          options:[
            {text:"Not sure yet", tier:"weak", feedback:"A release report needs a clear decision, not uncertainty."},
            {text:"Probably fine to ship", tier:"ok", feedback:"Too casual and non-committal for a professional release decision."},
            {text:"Approved for production release — full pipeline, staged deployment, and smoke testing all confirm the build is healthy and ready", tier:"best", feedback:"Clear, professional, and grounded in the actual verification evidence."}
          ]}
      ]
    }}
];

return {
  lead: "Your thirteenth assignment as a QA OPS recruit. Learn CI/CD pipelines, Docker, and deployment strategies — and actually run a pipeline against a real, live backend.",
  brief: "by the end of this module you'll understand CI/CD concepts, Docker fundamentals, deployment strategies, and be able to run and interpret a realistic release pipeline, including making the final production go/no-go call.",
  outcomes: ["20 hands-on chapters, including a real pipeline lab against a live backend","A real, verified GitHub Actions workflow shipped alongside this module","A Final Boss production deployment decision across a full release pipeline"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart — Release QA Production Deployment Decision", stages: BOSS_STAGES,
    debrief: "You ran a real release pipeline against the live backend, approved staged deployments through QA and staging, executed production smoke tests, made an evidence-based production go/no-go call, and presented a professional release report — the complete job of a Release QA Engineer." }
};
});
