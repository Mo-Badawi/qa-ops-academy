/* m11. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m11", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Performance Testing", eyebrow:"Sector: Performance Foundations",
    badge:"Performance Recruit",
    story:"The Handler opens the performance module. <b>\u201cA feature that works correctly but takes 8 seconds to load is still broken, recruit. Welcome to performance testing.\u201d</b>",
    objectives:["Define performance testing","Understand what it verifies beyond functional correctness","Recognize performance as a real, measurable quality attribute"],
    explainHTML:`<p><strong>Performance testing</strong> verifies how a system behaves under expected and extreme conditions — how fast it responds, how much traffic it handles, and how it degrades under pressure. It's a distinct discipline from functional testing: a feature can be functionally perfect and still fail performance expectations.</p>`,
    tip:"Performance testing answers 'how fast/how much', while functional testing answers 'does it work correctly' — both are needed for a genuinely production-ready system.",
    mistake:"Assuming that if a feature passes all functional tests, it's automatically production-ready — performance issues can exist entirely independently of functional bugs.",
    example:"NimbusCart's checkout might correctly process every order (functionally perfect) while still taking 6 seconds under real traffic — a genuine performance defect.",
    activity:{ type:"decision", instructions:"Decide the correct framing for performance testing.",
      scenario:"A feature passes every functional test case with zero bugs. Is it automatically ready for production?",
      options:[
        {label:"Yes — functional correctness is the only thing that matters", correct:false, feedback:"Incorrect — a functionally correct feature can still fail under real load, response time expectations, or scale."},
        {label:"No — performance under realistic load is a separate, equally important quality attribute that also needs verification", correct:true, feedback:"Correct — functional and performance testing verify genuinely different things."},
        {label:"No — functional testing is actually irrelevant once performance is verified", correct:false, feedback:"Incorrect — both are necessary; neither replaces the other."}
      ]},
    quiz:[
      {q:"Performance testing primarily verifies...", opts:["Only visual design","How the system behaves under load","Only functional correctness","Whether each feature returns the right result for one user"], correct:1, exp:"Performance testing is about speed, scale, and degradation under load."},
      {q:"Can a feature be functionally perfect but still fail performance expectations?", opts:["No, that's impossible","Yes, they are separate qualities","Only for mobile apps","Yes, but only if the tests were written before the feature"], correct:1, exp:"Functional correctness and performance are independent concerns."},
      {q:"A checkout that correctly processes every order but takes 6 seconds under real traffic is...", opts:["Perfectly production-ready","A performance defect","A functional defect in the payment service","Only a cosmetic issue"], correct:1, exp:"Slow-but-correct is still a real, reportable performance problem."}
    ]
  },
  {
    id:"c2", num:2, title:"Why Performance Matters", eyebrow:"Sector: Performance Foundations",
    badge:"Business Impact Analyst",
    story:"The Handler: <b>\u201cSlow costs money, recruit. Real money. Learn exactly how.\u201d</b>",
    objectives:["Connect performance directly to business outcomes","Understand user abandonment due to slow response times","Recognize performance as a competitive factor"],
    explainHTML:`<p>Performance has direct, measurable business impact: users abandon slow-loading pages, slow checkout flows lose sales, and poor performance under peak traffic (like a sale event) can mean losing revenue at exactly the moment it matters most.</p>`,
    tip:"When advocating for performance testing investment, frame it in business terms (lost sales, abandonment rate) — this resonates far more than technical metrics alone with non-technical stakeholders.",
    mistake:"Treating performance as a 'nice to have' technical concern, disconnected from real business consequences like lost revenue.",
    example:"If NimbusCart's checkout slows down during a flash sale — exactly when traffic peaks — the business loses real sales at the worst possible moment.",
    activity:{ type:"decision", instructions:"Decide the correct business framing for performance investment.",
      scenario:"Leadership is deciding whether to invest time in performance testing before a major sale event. What's the strongest argument?",
      options:[
        {label:"Performance testing is a technical best practice, so it should just be done", correct:false, feedback:"Weaker — this doesn't connect to what leadership actually cares about: business outcomes."},
        {label:"Slow performance during peak sale traffic directly risks lost sales and customer abandonment at the exact moment revenue matters most", correct:true, feedback:"Correct — framing performance in terms of direct business impact is the most persuasive, accurate argument."},
        {label:"Performance testing isn't really necessary if the code looks clean", correct:false, feedback:"Incorrect — clean code doesn't guarantee good performance under real load."}
      ]},
    quiz:[
      {q:"Slow response times most directly risk...", opts:["Nothing measurable","User abandonment and lost sales","Only developer inconvenience","Only server costs"], correct:1, exp:"Users leave slow experiences, directly costing the business."},
      {q:"Why frame performance testing investment in business terms for leadership?", opts:["Technical numbers are confidential and should not leave the team","Lost sales mean more to them than milliseconds","Leadership never cares about performance","Technical framing is always more persuasive"], correct:1, exp:"Connecting to real business outcomes is the most effective advocacy."},
      {q:"Why is peak traffic (like a sale event) a particularly high-risk time for performance issues?", opts:["Servers switch to a slower mode when many orders come in together","Traffic and lost revenue are both at their highest","Performance never varies with traffic","Sales events have no real traffic increase"], correct:1, exp:"High-stakes moments amplify the real cost of performance failures."}
    ]
  },
  {
    id:"c3", num:3, title:"Types of Performance Testing", eyebrow:"Sector: Performance Foundations",
    badge:"Test Type Strategist",
    story:"The Handler: <b>\u201cPerformance testing' isn't one thing. Seven different questions, seven different test types.\u201d</b>",
    objectives:["Distinguish load, stress, spike, and endurance testing","Distinguish volume, capacity, and scalability testing","Choose the right type for a given question"],
    explainHTML:`<p><strong>Load</strong> testing verifies normal expected traffic. <strong>Stress</strong> testing pushes beyond normal to find the breaking point. <strong>Spike</strong> testing verifies sudden, extreme traffic bursts. <strong>Endurance</strong> (soak) testing verifies sustained load over a long period, catching issues like memory leaks. <strong>Volume</strong> testing verifies large data volumes. <strong>Capacity</strong> testing finds the maximum sustainable load. <strong>Scalability</strong> testing verifies the system scales well as resources are added.</p>`,
    tip:"Match the test type to the actual question you're trying to answer — 'will we survive normal traffic' (load) is a very different question from 'where do we actually break' (stress).",
    mistake:"Running only load tests and never stress or spike tests, leaving the team with no idea where the system's real breaking point actually is.",
    example:"NimbusCart's Final Boss mission (the performance module) will require load, stress, spike, and endurance testing — each answering a genuinely different question about production readiness.",
    activity:{ type:"matching", instructions:"Click a test type, then click the question it answers.",
      pairs:[
        {term:"Load Testing", def:"Can the system handle normal, expected traffic?"},
        {term:"Stress Testing", def:"Where does the system actually break under increasing load?"},
        {term:"Spike Testing", def:"How does the system handle a sudden, extreme traffic burst?"},
        {term:"Endurance Testing", def:"Does the system stay stable under sustained load over a long period?"}
      ]},
    quiz:[
      {q:"Stress testing's purpose is to...", opts:["Verify only normal traffic","Find the point where the system breaks","Confirm that the system copes with an ordinary working day","Replace load testing entirely"], correct:1, exp:"Stress testing deliberately seeks the failure point."},
      {q:"Endurance (soak) testing is especially good at catching...", opts:["Failures caused by a sudden burst of new users","Memory leaks that grow slowly","Only UI bugs","Database schema errors"], correct:1, exp:"Long-duration testing surfaces slow-building issues load testing alone misses."},
      {q:"Why run more than just load testing?", opts:["Load testing alone answers every performance question","Each type answers a different question","Load testing is the only real performance test type","Each type has to be run by a different team to be reliable"], correct:1, exp:"Comprehensive performance testing needs multiple, distinct test types."}
    ]
  },
  {
    id:"c4", num:4, title:"Performance Metrics", eyebrow:"Sector: Performance Foundations",
    badge:"Metrics Analyst",
    story:"The Handler: <b>\u201cNumbers without context are noise. Learn exactly what each metric actually tells you.\u201d</b>",
    objectives:["Define response time, throughput, and latency precisely","Understand concurrency and transactions/requests per second","Distinguish average from percentile metrics"],
    explainHTML:`<p><strong>Response time</strong> is how long a single request takes end-to-end. <strong>Throughput</strong> is how many requests the system handles per unit time. <strong>Latency</strong> is network/processing delay specifically. <strong>Concurrency</strong> is how many users are active simultaneously. <strong>TPS/RPS</strong> (transactions/requests per second) measure real sustained volume. Percentiles (like p95) matter more than averages — an average can hide a painful tail of slow outliers.</p>`,
    tip:"Always report p95 or p99 response time alongside the average — a fast average can completely hide a real, painful percentage of slow requests.",
    mistake:"Reporting only the average response time, which can look great even while a meaningful percentage of real users experience much slower responses.",
    example:"An average response time of 200ms sounds great, but a p95 of 2 seconds reveals that 1 in 20 real NimbusCart users is having a genuinely bad experience.",
    activity:{ type:"matching", instructions:"Click a metric, then click its correct definition.",
      pairs:[
        {term:"Response Time", def:"How long a single request takes end-to-end"},
        {term:"Throughput", def:"How many requests the system handles per unit time"},
        {term:"p95 Response Time", def:"95% of requests complete faster than this value"},
        {term:"Concurrency", def:"How many users are active in the system simultaneously"}
      ]},
    quiz:[
      {q:"Why report p95 alongside the average response time?", opts:["It's unnecessary — average alone is sufficient","A fast average can hide a meaningful percentage of much slower real requests","p95 always equals the average","Percentiles are only used in academic research"], correct:1, exp:"Percentiles reveal the real experience of the slower tail of users."},
      {q:"Throughput measures...", opts:["A single request's speed","Requests handled per unit of time","Only error rate","The time between a request and the first byte of the reply"], correct:1, exp:"Throughput is about volume handled, not individual request speed."},
      {q:"An average response time of 200ms with a p95 of 2 seconds means...", opts:["Everything is uniformly fast","One request in twenty takes 2 seconds or more","There's a measurement error","The server was fast at first and became slower during the test"], correct:1, exp:"The gap between average and p95 reveals a real, painful tail of slow requests."}
    ]
  },
  {
    id:"c5", num:5, title:"Bottlenecks &amp; Server Resources", eyebrow:"Sector: Performance Foundations",
    badge:"Bottleneck Hunter",
    story:"The Handler: <b>\u201cSlow is always slow for a reason. Learn where to actually look.\u201d</b>",
    objectives:["Understand a bottleneck as the limiting factor in system performance","Recognize common bottleneck sources (CPU, memory, database, network)","Apply a systematic approach to bottleneck investigation"],
    explainHTML:`<p>A <strong>bottleneck</strong> is whatever resource is limiting overall system performance — CPU, memory, database query performance, network bandwidth, or a slow downstream dependency. Investigation means checking each resource systematically, not guessing.</p>`,
    tip:"Monitor CPU, memory, and database query time simultaneously during a load test — the bottleneck is often not where you'd initially assume.",
    mistake:"Assuming the application code itself is always the bottleneck, when it's often actually a slow, unindexed database query or an external dependency.",
    example:"A slow NimbusCart product search might be limited by an unindexed database query, not by the API server's own code — exactly the kind of thing the SQL module's skills help diagnose.",
    activity:{ type:"matching", instructions:"Click a bottleneck source, then click a realistic symptom.",
      pairs:[
        {term:"CPU-bound bottleneck", def:"High CPU usage correlates directly with response time degradation"},
        {term:"Database bottleneck", def:"Slow, unindexed queries dominate response time under load"},
        {term:"Memory bottleneck", def:"Response times degrade as available memory runs low"},
        {term:"Network bottleneck", def:"Requests queue up waiting for available bandwidth"}
      ]},
    quiz:[
      {q:"A bottleneck is best described as...", opts:["The oldest part of the code that nobody wants to change","The resource that limits the whole system","Always the application code","Something that never changes"], correct:1, exp:"The bottleneck is whichever resource is the true limiting factor."},
      {q:"Why check multiple resources (CPU, memory, database) during investigation, not just guess?", opts:["Guessing is always correct","The real bottleneck is often not where you'd initially assume","Only CPU ever matters","It's unnecessary to check anything"], correct:1, exp:"Systematic investigation avoids wasting time on the wrong assumption."},
      {q:"A slow, unindexed database query under load is an example of a...", opts:["Network bottleneck","Database bottleneck","CPU bottleneck","Memory bottleneck"], correct:1, exp:"Query performance issues are a classic database-layer bottleneck."}
    ]
  },
  {
    id:"c6", num:6, title:"Caching &amp; CDN Concepts", eyebrow:"Sector: Performance Foundations",
    badge:"Optimization Analyst",
    story:"The Handler: <b>\u201cThe fastest request is the one you never actually have to make. Learn why caching matters to QA too.\u201d</b>",
    objectives:["Understand caching as a performance optimization technique","Understand CDNs conceptually","Recognize testing implications of caching"],
    explainHTML:`<p><strong>Caching</strong> stores a previously computed result so a repeated request can be served instantly, without redoing the full work. A <strong>CDN</strong> (Content Delivery Network) caches static content geographically close to users, reducing network latency. For QA, caching means test results can differ between a 'cold' (uncached) and 'warm' (cached) request.</p>`,
    tip:"When measuring performance, always note whether you're testing a cold or warm cache state — the numbers can differ dramatically, and comparing across mismatched states is misleading.",
    mistake:"Reporting a single performance number without noting cache state, letting a misleadingly fast 'warm cache' result stand in for real first-time user experience.",
    example:"NimbusCart's product catalog might respond in 5ms once cached, but 200ms on the very first (cold) request — both are real, valid numbers, but for different scenarios.",
    activity:{ type:"decision", instructions:"Decide the correct testing approach regarding caching.",
      scenario:"A performance report shows checkout responding in 10ms — impressively fast. What should you verify before trusting this number?",
      options:[
        {label:"Nothing — a fast number is always a good number", correct:false, feedback:"Incorrect — an unrealistically fast number might reflect a warm cache, not real first-time user experience."},
        {label:"Whether this measurement reflects a cold or warm cache state, since both are valid but represent very different real scenarios", correct:true, feedback:"Correct — cache state fundamentally changes what a performance number actually represents."},
        {label:"Nothing — caching is irrelevant to performance testing", correct:false, feedback:"Incorrect — caching directly and significantly affects measured performance."}
      ]},
    quiz:[
      {q:"Caching's core benefit is...", opts:["Making every request slower","Reusing a result that is already computed","Compressing each response before it is sent to the user","Removing the need for testing"], correct:1, exp:"Caching avoids redundant, repeated computation."},
      {q:"A CDN primarily helps by...", opts:["Slowing down static content delivery","Serving files from a place near the user","Replacing the need for a database","Moving the database to the country with the most users"], correct:1, exp:"CDNs reduce the physical distance data has to travel."},
      {q:"Why note cache state (cold vs warm) when reporting performance numbers?", opts:["A warm cache hides errors, so those numbers have to be deleted","The two states give very different numbers","Cache state never affects performance","Only warm cache numbers are ever real"], correct:1, exp:"Conflating cold and warm cache results is misleading."}
    ]
  },
  {
    id:"c7", num:7, title:"Performance Test Strategy", eyebrow:"Sector: Strategy",
    badge:"Strategy Architect",
    story:"The Handler: <b>\u201cBefore opening JMeter or k6, you need a real plan. Learn to build one.\u201d</b>",
    objectives:["Define clear performance testing objectives before executing tests","Identify realistic traffic patterns and workloads","Set measurable pass/fail criteria upfront"],
    explainHTML:`<p>A solid performance test strategy starts with clear objectives ('can we handle Black Friday traffic?'), realistic workload modeling (what do real users actually do, and in what proportion), and measurable pass/fail criteria set <em>before</em> testing — not decided after seeing results.</p>`,
    tip:"Set your pass/fail thresholds (like 'p95 under 1 second') before running the test — deciding what counts as 'good enough' after seeing the numbers invites bias.",
    mistake:"Running a performance test with no clear objective or predefined criteria, ending up with numbers nobody knows how to actually interpret.",
    example:"A NimbusCart strategy might define: 'simulate typical Tuesday traffic (mostly browsing, some cart, few checkouts), with p95 checkout time under 1 second as the pass criterion.'",
    activity:{ type:"decision", instructions:"Decide the correct approach to setting pass/fail criteria.",
      scenario:"A team runs a load test, sees a p95 response time of 1.8 seconds, and then decides afterward that 1.8 seconds is 'probably fine.' What's the issue with this approach?",
      options:[
        {label:"There's no issue — this is a normal, valid way to interpret results", correct:false, feedback:"Incorrect — deciding what's 'acceptable' after seeing the number invites bias toward whatever result you got."},
        {label:"Pass/fail criteria should be set before testing, not adjusted afterward to match whatever result came back", correct:true, feedback:"Correct — predefined criteria keep the interpretation objective and honest."},
        {label:"The test should have been run twice instead", correct:false, feedback:"Incorrect — running it again doesn't fix the real issue: missing predefined criteria."}
      ]},
    quiz:[
      {q:"A good performance test strategy defines pass/fail criteria...", opts:["After seeing the results, to match them","Before running the test","Never — criteria aren't necessary","Only if the test fails"], correct:1, exp:"Predefined criteria keep the strategy objective."},
      {q:"Realistic workload modeling means...", opts:["Assuming every user only does one thing","Copying what real users do, in proportion","Ignoring real usage patterns entirely","Sending the same number of requests to each endpoint you have"], correct:1, exp:"Accurate traffic modeling produces meaningful, representative results."},
      {q:"Why is a clear objective important before testing?", opts:["It's not important","Without one, results are hard to interpret meaningfully","Objectives slow down testing for no reason","Only developers need objectives"], correct:1, exp:"A clear goal gives the resulting numbers real meaning."}
    ]
  },
  {
    id:"c8", num:8, title:"Introduction to JMeter", eyebrow:"Sector: JMeter",
    badge:"JMeter Initiate",
    story:"The Handler: <b>\u201cApache JMeter is the industry-standard, free, GUI-based performance testing tool. Time to learn its shape.\u201d</b>",
    objectives:["Understand JMeter as a GUI-based performance testing tool","Recognize JMeter's core building blocks","Understand when JMeter is a strong choice"],
    explainHTML:`<p><strong>Apache JMeter</strong> is a free, open-source, GUI-based tool for building and running performance tests via visual <strong>Test Plans</strong> — a tree of Thread Groups, Samplers, Assertions, Timers, Controllers, and Listeners. It's especially strong for teams that prefer visual configuration and need broad protocol support.</p>`,
    tip:"JMeter's GUI is great for building and debugging a test plan, but for actually running large-scale load tests, JMeter is normally run in headless/command-line mode — the GUI adds overhead that skews results.",
    mistake:"Running a large-scale load test through JMeter's GUI mode, not realizing the GUI itself consumes resources that skew the very results being measured.",
    example:"NimbusCart's performance team builds and debugs test plans visually in JMeter's GUI, then executes the actual large-scale runs in headless mode via the command line.",
    activity:{ type:"matching", instructions:"Click a JMeter term, then click its correct meaning.",
      pairs:[
        {term:"Test Plan", def:"The overall tree structure defining a JMeter test"},
        {term:"Thread Group", def:"Configures the number of virtual users and how they ramp up"},
        {term:"Sampler", def:"Defines an actual request to send, like an HTTP request"},
        {term:"Listener", def:"Collects and displays test results"}
      ]},
    quiz:[
      {q:"JMeter is best described as...", opts:["A paid service that runs load tests from several countries","A free tool built around visual test plans","A database testing tool only","A mobile-only testing tool"], correct:1, exp:"JMeter's defining feature is its visual Test Plan builder."},
      {q:"Why avoid running large-scale load tests through JMeter's GUI mode?", opts:["The GUI has no real downside","The GUI uses resources and skews the results","GUI mode is required for accurate results","The GUI sends its requests one after another instead of in parallel"], correct:1, exp:"Headless/command-line mode is the standard for real large-scale runs."},
      {q:"A JMeter Sampler defines...", opts:["The number of virtual users","An actual request to send, like an HTTP request","How results are displayed","A wait time between requests"], correct:1, exp:"Samplers are the actual actions/requests being tested."}
    ]
  },
  {
    id:"c9", num:9, title:"Test Plans &amp; Thread Groups", eyebrow:"Sector: JMeter",
    badge:"Thread Group Configurator",
    story:"The Handler: <b>\u201cEvery JMeter test starts with a Thread Group. Configure one for NimbusCart's realistic peak traffic.\u201d</b>",
    objectives:["Configure a Thread Group's number of users","Configure a realistic ramp-up period","Configure a loop count"],
    explainHTML:`<p>A <strong>Thread Group</strong> configures: <strong>Number of Threads (Users)</strong> — how many virtual users to simulate; <strong>Ramp-Up Period</strong> — how many seconds to spread out starting all those users (avoiding an unrealistic instant burst); and <strong>Loop Count</strong> — how many times each user repeats their actions.</p>`,
    tip:"A very short ramp-up for a large number of users creates an unrealistic instant burst — real users don't all arrive in the same single second.",
    mistake:"Setting ramp-up to 0 or 1 second for a large number of users, effectively testing an unrealistic spike instead of the intended steady load.",
    example:"Simulating NimbusCart's realistic peak traffic might use 50 users ramping up over 30 seconds — a much more realistic arrival pattern than an instant burst.",
    activity:{ type:"jmeterbuilder", instructions:"Configure a Thread Group simulating NimbusCart's realistic peak traffic.",
      task:"Set Number of Threads between 20-100, Ramp-Up Period between 10-60 seconds, and Loop Count to 5.",
      fields:[
        {key:"threads", label:"Number of Threads (Users)", type:"number", placeholder:"e.g. 50", check:(v)=> v>=20 && v<=100, hint:"Choose a realistic peak-traffic user count, between 20 and 100."},
        {key:"rampup", label:"Ramp-Up Period (seconds)", type:"number", placeholder:"e.g. 30", check:(v)=> v>=10 && v<=60, hint:"Spread user arrival over a realistic window, between 10 and 60 seconds."},
        {key:"loops", label:"Loop Count", type:"number", placeholder:"e.g. 5", check:(v)=> v===5, hint:"Set exactly 5 — each simulated user repeats their actions 5 times."}
      ]},
    quiz:[
      {q:"Ramp-Up Period controls...", opts:["How many users are simulated","How many seconds arrival of all virtual users is spread across","The wait time between individual requests","The response code to check"], correct:1, exp:"Ramp-up avoids an unrealistic all-at-once user arrival."},
      {q:"Why avoid a ramp-up of 0-1 seconds for many users?", opts:["It's the most realistic option","All the users arrive at the same moment","JMeter needs several seconds to create the report for each user","Short ramp-up is always required"], correct:1, exp:"Real users don't all arrive in the same instant."},
      {q:"Loop Count controls...", opts:["The number of virtual users","How often each user repeats the actions","The ramp-up duration","How many seconds each user waits between two actions"], correct:1, exp:"Loop Count repeats the user's action sequence that many times."}
    ]
  },
  {
    id:"c10", num:10, title:"HTTP Request Samplers &amp; Assertions", eyebrow:"Sector: JMeter",
    badge:"Sampler Configurator",
    story:"The Handler: <b>\u201cA Thread Group with nothing to actually do is useless. Add the real request, and a way to verify it worked.\u201d</b>",
    objectives:["Configure an HTTP Request Sampler","Add a Response Assertion","Understand assertions as automatic pass/fail verification"],
    explainHTML:`<p>An <strong>HTTP Request Sampler</strong> defines the actual request: method, path, and body. A <strong>Response Assertion</strong> automatically checks the result (like verifying a 200 status code) — without assertions, JMeter only measures speed, never actual correctness.</p>`,
    tip:"Always add assertions to your samplers — a fast response that's actually wrong (like a 500 error) is a false positive if you're only measuring response time.",
    mistake:"Building a load test with no assertions at all, so a server quietly returning errors under load looks identical to a fully successful, fast test run.",
    example:"An HTTP Request Sampler targeting NimbusCart's POST /api/auth/login, paired with a Response Assertion checking for status code 200, catches both slowness AND correctness failures.",
    activity:{ type:"jmeterbuilder", instructions:"Configure an HTTP Request Sampler and Response Assertion for NimbusCart's login endpoint.",
      task:"Set the HTTP method to POST, the path to /api/auth/login, and the Response Assertion's expected status code to 200.",
      fields:[
        {key:"method", label:"HTTP Method", type:"select", options:["GET","POST","PUT","DELETE"], check:(v)=> v==="POST", hint:"Login is a POST request."},
        {key:"path", label:"Path", type:"text", placeholder:"/api/...", check:(v)=> v.trim()==="/api/auth/login", hint:"The exact login endpoint path is /api/auth/login"},
        {key:"assertcode", label:"Response Assertion: Status Code", type:"number", placeholder:"e.g. 200", check:(v)=> v===200, hint:"A successful login should return 200."}
      ]},
    quiz:[
      {q:"Without any assertions, a JMeter test only measures...", opts:["Correctness only","Speed, not correctness","The number of users, but not how long they waited","Only error rate"], correct:1, exp:"Assertions are what add correctness verification on top of raw timing."},
      {q:"A fast response that's actually a 500 error, with no assertion checking status code, would appear as...", opts:["A timeout that is left out of the final report","A successful, fast result", "Impossible to happen","Automatically flagged regardless"], correct:1, exp:"Without assertions, JMeter can't distinguish a fast success from a fast failure."},
      {q:"An HTTP Request Sampler defines...", opts:["The number of virtual users","The method, path and body of a request","The response assertion only","The number of users and how quickly they are started"], correct:1, exp:"Samplers configure what request is actually made."}
    ]
  },
  {
    id:"c11", num:11, title:"Timers &amp; Controllers", eyebrow:"Sector: JMeter",
    badge:"Flow Configurator",
    story:"The Handler: <b>\u201cReal users pause between actions, and don't always do the same thing. Model that realistically.\u201d</b>",
    objectives:["Add a realistic think-time using a Timer","Choose the correct Controller for conditional logic","Understand why unrealistic pacing skews results"],
    explainHTML:`<p>A <strong>Timer</strong> (like a Uniform Random Timer) adds realistic pauses ('think time') between requests — real users don't fire requests instantly back-to-back. A <strong>Controller</strong> (like an If Controller) adds conditional logic — for example, only attempting checkout if login actually succeeded.</p>`,
    tip:"A Uniform Random Timer (varying pause duration within a range) models real human behavior far better than a fixed Constant Timer, since real think-time naturally varies.",
    mistake:"Omitting timers entirely, causing every virtual user to fire requests as fast as technically possible — an unrealistic worst-case that doesn't represent real traffic.",
    example:"NimbusCart's checkout flow test uses an If Controller to only proceed to the checkout step if the preceding login step actually succeeded, exactly like a real user would.",
    activity:{ type:"jmeterbuilder", instructions:"Configure realistic pacing and conditional flow for NimbusCart's checkout test.",
      task:"Choose a Uniform Random Timer with a delay between 500-3000ms, and an If Controller for conditional checkout logic.",
      fields:[
        {key:"timertype", label:"Timer Type", type:"select", options:["None","Constant Timer","Uniform Random Timer"], check:(v)=> v==="Uniform Random Timer", hint:"A Uniform Random Timer better models real, varying human think-time."},
        {key:"timerms", label:"Timer Delay (ms)", type:"number", placeholder:"e.g. 1500", check:(v)=> v>=500 && v<=3000, hint:"A realistic think-time is roughly 500-3000ms."},
        {key:"controller", label:"Controller", type:"select", options:["Simple Controller","Loop Controller","If Controller"], check:(v)=> v==="If Controller", hint:"An If Controller lets checkout only run conditionally, based on login's result."}
      ]},
    quiz:[
      {q:"A Timer's purpose in a JMeter test is to...", opts:["Speed up the test artificially","Copy the pauses of real users","Replace the need for a Thread Group","Stop the test when it has run for too long"], correct:1, exp:"Timers simulate the natural pacing of real user behavior."},
      {q:"Why prefer a Uniform Random Timer over a fixed Constant Timer?", opts:["A random timer lets JMeter create more users on the same machine","Real people do not pause for a fixed time","Constant timers are always more realistic","Random timers are faster to configure"], correct:1, exp:"Varying delay better reflects genuine human behavior."},
      {q:"An If Controller is useful for...", opts:["Setting the number of virtual users","Running a step only if another succeeded","Repeating a step until the response time is acceptable","Adding a fixed delay"], correct:1, exp:"Controllers add branching logic to a test plan's flow."}
    ]
  },
  {
    id:"c12", num:12, title:"Listeners &amp; Reading Reports", eyebrow:"Sector: JMeter",
    badge:"Report Reader",
    story:"The Handler: <b>\u201cA test that ran tells you nothing without a way to actually see the results.\u201d</b>",
    objectives:["Understand JMeter Listeners as result collectors","Read a JMeter HTML report's key sections","Interpret aggregate report metrics correctly"],
    explainHTML:`<p><strong>Listeners</strong> collect and display results — a Summary Report shows aggregate stats (average, min, max, error %); a View Results Tree shows individual request/response detail, useful for debugging but too heavy for large-scale runs. JMeter can also generate a full <strong>HTML dashboard report</strong> after a headless run, with graphs for response time, throughput, and error rate over time.</p>`,
    tip:"Use View Results Tree only for small-scale debugging runs — it's too resource-heavy to leave enabled during a real, large-scale load test.",
    mistake:"Leaving View Results Tree enabled during a large load test, causing the listener itself to become a bottleneck that skews the very results being measured.",
    example:"NimbusCart's team debugs a new test plan with View Results Tree on a handful of users, then disables it before running the real 100-user load test.",
    activity:{ type:"matching", instructions:"Click a Listener/report concept, then click its correct purpose.",
      pairs:[
        {term:"Summary Report", def:"Shows aggregate stats — average, min, max, error percentage"},
        {term:"View Results Tree", def:"Shows individual request/response detail, useful for debugging"},
        {term:"HTML Dashboard Report", def:"A full graphical report generated after a headless run"},
        {term:"Error %", def:"The percentage of requests that failed during the test"}
      ]},
    quiz:[
      {q:"View Results Tree is best used for...", opts:["Large-scale load test runs","Small-scale debugging, due to its resource overhead","Replacing the Summary Report entirely","Configuring Thread Groups"], correct:1, exp:"Its detail comes at a resource cost too heavy for large runs."},
      {q:"Why disable heavy listeners before a real large-scale load test?", opts:["It doesn't matter","The listener itself can become a bottleneck, skewing the very results being measured","Listeners are required to be disabled by JMeter","Disabling listeners prevents any results from being collected"], correct:1, exp:"Resource-heavy listeners can distort load test accuracy."},
      {q:"A Summary Report's Error % metric shows...", opts:["The share of requests that were slower than average","The share of requests that failed","The number of virtual users","The ramp-up period"], correct:1, exp:"Error % is a direct correctness/reliability signal from the test run."}
    ]
  },
  {
    id:"c13", num:13, title:"Parameterization &amp; Correlation", eyebrow:"Sector: JMeter",
    badge:"Dynamic Data Specialist",
    story:"The Handler: <b>\u201cEvery virtual user logging in with the identical hardcoded data isn't a realistic test. Learn to vary it.\u201d</b>",
    objectives:["Understand parameterization for varying test data","Understand correlation for handling dynamic values","Recognize why both matter for realistic, working tests"],
    explainHTML:`<p><strong>Parameterization</strong> feeds different data (like different usernames) to each virtual user, instead of every user hitting the exact same hardcoded values — more realistic, and avoids artificial collisions. <strong>Correlation</strong> extracts a dynamic value from one response (like a session token from login) and reuses it in a later request — without it, a test recorded once will fail immediately on replay, since tokens change every real run.</p>`,
    tip:"Any value that changes between test runs (tokens, session IDs, CSRF tokens) needs correlation — a test that hardcodes yesterday's token will fail the moment it's replayed.",
    mistake:"Recording a test plan once, hardcoding whatever token appeared during recording, and being confused when the replayed test immediately fails with 401 Unauthorized.",
    example:"NimbusCart's checkout test plan must correlate the JWT token from the login response and reuse it in every subsequent authenticated request — exactly as a real client would.",
    activity:{ type:"decision", instructions:"Decide the correct technique for this scenario.",
      scenario:"A JMeter test plan hardcodes the same JWT token captured during recording. On replay a day later, every authenticated request fails with 401 Unauthorized. What's the fix?",
      options:[
        {label:"Increase the number of virtual users", correct:false, feedback:"Incorrect — this doesn't address the actual root cause, an expired hardcoded token."},
        {label:"Correlate the token: extract it dynamically from each run's real login response and reuse it in later requests", correct:true, feedback:"Correct — correlation ensures the test always uses the CURRENT, valid token, not a stale hardcoded one."},
        {label:"Remove all assertions so the failures aren't reported", correct:false, feedback:"Incorrect — this hides the problem instead of fixing it, and defeats the purpose of testing."}
      ]},
    quiz:[
      {q:"Parameterization is used to...", opts:["Hardcode identical data for every virtual user","Feed different, varied data to each virtual user for a more realistic test","Remove the need for assertions","Slow down the test intentionally"], correct:1, exp:"Parameterization avoids unrealistic, identical-data test runs."},
      {q:"Correlation is necessary because...", opts:["All values stay the same across every test run","Dynamic values like tokens change between runs, so hardcoding them breaks replay","Correlation is only relevant to GET requests","JMeter doesn't support dynamic values at all"], correct:1, exp:"Without correlation, dynamic values captured once quickly go stale."},
      {q:"A test failing with 401 Unauthorized on replay, after working during recording, most likely indicates...", opts:["The server blocks any request that was recorded earlier","An expired token was hardcoded", "Too many virtual users","A missing Thread Group"], correct:1, exp:"This is the classic symptom of missing correlation on a dynamic auth token."}
    ]
  },
  {
    id:"c14", num:14, title:"Interactive Load Lab — Product Search", eyebrow:"Sector: Real Load Lab",
    badge:"Load Test Operator",
    story:"The Handler: <b>\u201cEnough configuration screens. Time to send real concurrent traffic at a real, running server.\u201d</b>",
    objectives:["Configure and execute a real load test against a live endpoint","Interpret real measured response times and error rate","Verify results against predefined pass/fail thresholds"],
    explainHTML:`<p>This chapter's lab sends genuine concurrent <code>fetch()</code> requests from your browser to NimbusCart's real, running API — not simulated numbers. You'll configure virtual users, run the test, and read real measured response times.</p>`,
    tip:"Notice how response times can shift as you increase virtual users — this is real observed behavior from a real server, exactly what a load test is meant to reveal.",
    mistake:"Running a load test once and treating a single result as definitive — real performance testing typically runs multiple times to account for natural variance.",
    example:"NimbusCart's product search should stay fast even under concurrent load — this lab lets you verify that claim directly, against the real thing.",
    activity:{ type:"loadlab", instructions:"Configure and run a real load test against NimbusCart's product search endpoint.",
      task:"Run a load test with at least 10 virtual users and confirm the p95 response time stays under 500ms with a 0% error rate.",
      targetPath:"/api/products?limit=10&sortBy=price",
      method:"GET",
      minVUs:10,
      thresholds:{ p95:500, errorRatePct:0 }
    },
    quiz:[
      {q:"You press Run in the load lab and the numbers differ each time. Why?", opts:["They are picked at random from a prepared list","They are measured on your machine","The server returns a different set of products each time","The first run uses fewer users than the ones that follow it"], correct:1, exp:"These are real timings, so they vary. Repeat a run and compare the shape before you draw a conclusion."},
      {q:"Why run a load test more than once before drawing conclusions?", opts:["It's unnecessary — one run is always definitive","Natural variance means a single run might not represent typical behavior","Repeated runs always produce identical results","Running twice is required by JMeter specifically"], correct:1, exp:"Multiple runs account for natural performance variance."},
      {q:"A 0% error rate threshold in this lab means...", opts:["Some errors are always expected","Every single request during the test should complete successfully","Error rate is irrelevant to this test","100% of requests should fail"], correct:1, exp:"A 0% threshold requires full, real reliability under the tested load."}
    ]
  },
  {
    id:"c15", num:15, title:"Interactive Load Lab — Analyzing Heavier Load", eyebrow:"Sector: Real Load Lab",
    badge:"Bottleneck Analyst",
    story:"The Handler: <b>\u201cNow push harder, and actually watch what happens as load increases.\u201d</b>",
    objectives:["Run a real load test at a heavier concurrency level","Compare response time behavior across different load levels","Practice interpreting results rather than just reading a pass/fail badge"],
    explainHTML:`<p>Running the same real endpoint at a higher virtual user count reveals whether response times stay flat or start climbing — real, observable evidence of how a system behaves as concurrency increases.</p>`,
    tip:"A system that stays fast at 10 concurrent users but degrades sharply at 20 has revealed something real and useful about its actual capacity — that's exactly what this kind of comparison is for.",
    mistake:"Only ever testing at one load level and never comparing behavior across increasing concurrency, missing exactly the kind of degradation pattern performance testing exists to catch.",
    example:"Comparing NimbusCart's product search at 10 vs 20 virtual users shows directly whether the system holds steady or starts to strain.",
    activity:{ type:"loadlab", instructions:"Run a heavier real load test and observe the results — this exercise is about interpretation, not a strict pass/fail bar.",
      task:"Run the load test with 20 virtual users at least once, and observe how the results compare to the previous chapter's 10-user run.",
      targetPath:"/api/products?limit=10&sortBy=price",
      method:"GET",
      minVUs:20,
      thresholds:null
    },
    quiz:[
      {q:"Comparing response times at 10 vs 20 virtual users helps reveal...", opts:["Whether both runs return the same list of products","Whether it slows down as load grows","Only the ramp-up period","Only the HTTP method used"], correct:1, exp:"Comparing across load levels is exactly how degradation patterns are found."},
      {q:"You have no agreed limit for response time yet. What can a load test still give you?", opts:["Proof that the system is fast enough for real users","A baseline to compare with later","The exact number of users who will visit on a busy day","Nothing, because a test without a limit has no use at all"], correct:1, exp:"Record the numbers first. A baseline helps you agree on a limit and notice when things get worse."},
      {q:"A system staying fast at low load but degrading sharply at higher load has revealed...", opts:["A fault in the tool, which cannot create enough users","A limit of its capacity","A testing tool malfunction","That load testing is unnecessary"], correct:1, exp:"This is exactly the kind of real, actionable finding load testing produces."}
    ]
  },
  {
    id:"c16", num:16, title:"Introduction to k6", eyebrow:"Sector: k6",
    badge:"k6 Initiate",
    story:"The Handler: <b>\u201ck6 takes a completely different approach from JMeter: performance tests written as real JavaScript code.\u201d</b>",
    objectives:["Understand k6 as a code-first, developer-friendly performance testing tool","Recognize k6's core structure: options, default function, checks","Compare k6's approach to JMeter's GUI-based approach conceptually"],
    explainHTML:`<p><strong>k6</strong> is a modern, code-first performance testing tool — tests are written as JavaScript, version-controlled like any other code, and run from the command line. A basic k6 script exports an <code>options</code> object (like virtual users and duration) and a default function containing the actual test logic, using <code>check()</code> for assertions.</p>`,
    tip:"Because k6 scripts are real, version-controlled JavaScript files, they integrate naturally into CI pipelines and code review — a genuine advantage over GUI-only tools for code-centric teams.",
    mistake:"Assuming k6 and JMeter are simply interchangeable — each has real strengths suited to different team preferences and workflows.",
    example:"NimbusCart's real k6 scripts (login-load-test.js, checkout-stress-test.js) live in version control right alongside the application code they test.",
    activity:{ type:"matching", instructions:"Click a k6 concept, then click its correct meaning.",
      pairs:[
        {term:"options", def:"Configures virtual users, duration, and thresholds for the test"},
        {term:"export default function", def:"Contains the actual test logic each virtual user executes"},
        {term:"check()", def:"k6's assertion mechanism, verifying a response meets expectations"},
        {term:"thresholds", def:"Defines automatic pass/fail criteria for the whole test run"}
      ]},
    quiz:[
      {q:"k6 tests are written as...", opts:["A visual drag-and-drop tree","Real JavaScript code","XML configuration only","A spreadsheet"], correct:1, exp:"k6's defining feature is code-first, JavaScript-based test authoring."},
      {q:"Why is k6's code-based approach a genuine advantage for some teams?", opts:["Scripts need fewer users to reach the same load on a server","Scripts can be reviewed and versioned","Code-based tools are always strictly better","JMeter can't be version-controlled at all"], correct:1, exp:"Code-first tooling fits naturally into a code-centric development workflow."},
      {q:"k6's check() function is used to...", opts:["Configure virtual users","Verify that a response is correct","Generate an HTML report","Stop the script when the server becomes too slow"], correct:1, exp:"check() is how k6 tests verify correctness, not just measure speed."}
    ]
  },
  {
    id:"c17", num:17, title:"Writing k6 Scripts", eyebrow:"Sector: k6",
    badge:"k6 Script Writer",
    story:"The Handler: <b>\u201cTime to write a real k6 script yourself, targeting NimbusCart's real product search endpoint.\u201d</b>",
    objectives:["Write a basic k6 script with options and a default function","Use http.get() to make a request","Use check() to verify the response"],
    explainHTML:`<p>A basic k6 script structure: <code>export const options = { vus: N, duration: "Ns" };</code> configures the load; <code>export default function() { ... }</code> runs once per virtual user per iteration, typically making a request with <code>http.get()</code> or <code>http.post()</code> and verifying it with <code>check()</code>.</p>`,
    tip:"Always include sleep() between actions in a k6 script — without it, each virtual user hammers the server as fast as technically possible, an unrealistic worst-case.",
    mistake:"Forgetting check() entirely, so the script measures raw speed without ever verifying the responses were actually correct.",
    example:"NimbusCart's real product-search-load-test.js (verified against the live backend) follows exactly this options + default function + check() structure.",
    activity:{ type:"codelab", instructions:"Write a basic k6 script load-testing NimbusCart's product search endpoint.",
      task:"Configure options with 5 vus and a 10s duration, then write a default function that GETs /api/products and checks for a 200 status.",
      starterCode:"// your code here\n",
      hint:"import http from \"k6/http\";\nimport { check, sleep } from \"k6\";\n\nexport const options = {\n  vus: 5,\n  duration: \"10s\",\n};\n\nexport default function () {\n  const res = http.get(\"http://localhost:3000/api/products\");\n  check(res, { \"status is 200\": (r) => r.status === 200 });\n  sleep(1);\n}",
      requiredPatterns:[
        {regex:/export\s+const\s+options\s*=\s*\{[\s\S]*?vus\s*:\s*5[\s\S]*?\}/, label:"Configures options with vus: 5"},
        {regex:/duration\s*:\s*"10s"/, label:"Sets duration to \"10s\""},
        {regex:/export\s+default\s+function/, label:"Defines the default exported function"},
        {regex:/http\.get\s*\(\s*"http:\/\/localhost:3000\/api\/products"\s*\)/, label:"Sends a GET request to /api/products"},
        {regex:/check\s*\([\s\S]*?status\s*===\s*200/, label:"Checks the response status is 200"}
      ]},
    quiz:[
      {q:"In a k6 script, the default exported function...", opts:["Configures virtual users only","Contains the actual test logic each virtual user runs","Only runs once total, regardless of virtual users","Generates the HTML report"], correct:1, exp:"The default function is what each VU actually executes, repeatedly."},
      {q:"Why include sleep() in a k6 script?", opts:["The server needs a moment to clear the results of the last request","Real users pause between their actions","sleep() replaces the need for check()","sleep() configures virtual users"], correct:1, exp:"Pacing makes the simulated traffic more realistic."},
      {q:"Forgetting check() in a k6 script means...", opts:["The script won't run at all","The script measures speed without verifying the responses were actually correct","Nothing changes","check() is required for the script to even parse"], correct:1, exp:"Without checks, correctness goes unverified — only timing is measured."}
    ]
  },
  {
    id:"c18", num:18, title:"k6 Mission — Stress Test Checkout", eyebrow:"Sector: k6",
    badge:"Stress Test Engineer",
    story:"The Handler: <b>\u201cLast k6 mission. Write a real stress test for NimbusCart's checkout flow, and get the pass condition right.\u201d</b>",
    objectives:["Write a k6 stress test using staged virtual user ramping","Write a multi-step flow: login, add to cart, checkout","Write a correct pass condition distinguishing graceful throttling from real failure"],
    explainHTML:`<p>A stress test typically uses <strong>staged</strong> virtual users (<code>stages: [...]</code>) to ramp well past normal load. A realistic multi-step k6 script chains real requests — login, then use the returned token for authenticated calls. Critically, a correct stress test verifies the server never <em>crashes</em> (5xx) under pressure — a clean 429 (rate limited) is graceful, expected behavior, not a failure.</p>`,
    tip:"This exact lesson was learned for real while building this module's k6 project — see the real checkout-stress-test.js script and its README for the full story of a genuine load-testing gotcha.",
    mistake:"Asserting every single request must return a success status during a deliberate stress test — a stress test's whole purpose is to find where the system starts to strain, and graceful throttling (429) is a valid, expected outcome, not a bug.",
    example:"NimbusCart's real checkout-stress-test.js ramps to 25 virtual users and asserts only that the server never returns a 5xx error — exactly the correct way to write this kind of test.",
    activity:{ type:"codelab", instructions:"Write a k6 stress test for NimbusCart's checkout flow with a correct, graceful pass condition.",
      task:"Configure staged options ramping to 25 VUs, and write a check verifying the response status is always less than 500 (never a server crash), not that it always equals 200.",
      starterCode:"export const options = {\n  stages: [\n    // your stages here\n  ],\n};\n\nexport default function () {\n  // your request + check here\n}",
      hint:"export const options = {\n  stages: [\n    { duration: \"5s\", target: 10 },\n    { duration: \"10s\", target: 25 },\n    { duration: \"5s\", target: 0 },\n  ],\n};\n\nexport default function () {\n  const res = http.post(\"http://localhost:3000/api/auth/login\", JSON.stringify({ email: \"shopper@nimbuscart.com\", password: \"Shopper!123\" }), { headers: { \"Content-Type\": \"application/json\" } });\n  check(res, { \"no server crash\": (r) => r.status < 500 });\n}",
      requiredPatterns:[
        {regex:/stages\s*:\s*\[[\s\S]*?target\s*:\s*25/, label:"Configures staged ramping up to target: 25"},
        {regex:/check\s*\([\s\S]*?status\s*<\s*500/, label:"Checks status < 500 (never a server crash), not a strict 200 equality"}
      ]},
    quiz:[
      {q:"A correct stress test pass condition should verify...", opts:["Every single request returns exactly 200","The server never returns a 5xx error","Nothing — stress tests don't need checks","The response time stays the same from the first user to the last"], correct:1, exp:"Graceful degradation, not universal success, is the correct bar for a stress test."},
      {q:"A clean 429 Too Many Requests during a deliberate stress test represents...", opts:["A critical bug that must be fixed immediately","The rate limiter working exactly as designed under intentional pressure","A server crash","An impossible response"], correct:1, exp:"429 under deliberate stress is expected, graceful behavior."},
      {q:"stages: [...] in k6 options configures...", opts:["A single fixed number of virtual users","A number of users that changes over time","Only the test's duration","A list of pages that every user visits one after another"], correct:1, exp:"Stages let load ramp up, hold, and ramp down over the test's timeline."}
    ]
  },
  {
    id:"c19", num:19, title:"Comparing JMeter and k6", eyebrow:"Sector: Tool Strategy",
    badge:"Tool Strategist",
    story:"The Handler: <b>\u201cTwo excellent, different tools. A senior QA engineer knows exactly when to reach for each.\u201d</b>",
    objectives:["Compare JMeter and k6 across key dimensions","Recommend the right tool for a given team/situation","Recognize both as valid, industry-standard choices"],
    explainHTML:`<p><strong>JMeter</strong>: GUI-based, broad protocol support, large plugin ecosystem, often preferred by teams wanting visual configuration or non-HTTP protocol testing. <strong>k6</strong>: code-first, lightweight, CI/CD-friendly, often preferred by developer-heavy teams already comfortable with JavaScript and version control.</p>`,
    tip:"There's no universally 'better' tool — the right choice depends on team skill set, CI/CD integration needs, and protocol requirements, not a fixed industry consensus.",
    mistake:"Treating this as a question with one universally correct answer, instead of a genuine tradeoff depending on team context and needs.",
    example:"A team already deep in JavaScript and CI/CD pipelines might naturally prefer k6; a team needing broad protocol support and visual configuration might prefer JMeter.",
    activity:{ type:"decision", instructions:"Decide the correct recommendation for this scenario.",
      scenario:"A development team is entirely JavaScript-based, already has a mature CI/CD pipeline, and wants performance tests to live alongside application code in version control. Which tool fits better?",
      options:[
        {label:"JMeter, because it's the older, more established tool", correct:false, feedback:"Incorrect — 'older' isn't the relevant factor here; this team's specific context points elsewhere."},
        {label:"k6, because its code-first, JavaScript-based approach fits naturally with this team's existing skills and CI/CD workflow", correct:true, feedback:"Correct — matching the tool to the team's actual context and workflow is the right approach."},
        {label:"Neither tool matters — the choice is arbitrary", correct:false, feedback:"Incorrect — the choice genuinely does matter and should be grounded in real team context."}
      ]},
    quiz:[
      {q:"JMeter's relative strength includes...", opts:["Scripts in JavaScript that are easy to review in Git","A GUI and support for many protocols","No plugin ecosystem","Being unusable in CI/CD"], correct:1, exp:"JMeter's visual approach and protocol breadth are real strengths."},
      {q:"k6's relative strength includes...", opts:["A visual editor in which testers can record a browser session","A code-first style that suits CI/CD","GUI-only configuration","No scripting capability"], correct:1, exp:"k6's code-first nature is its core CI/CD-friendly advantage."},
      {q:"Is there a universally 'correct' tool between JMeter and k6?", opts:["No, a team has to run both tools and use the average of the results","Yes, JMeter is always better","No, it depends on the team and the job","No, neither tool is ever appropriate"], correct:2, exp:"This is a genuine, context-dependent tradeoff, not a fixed answer."}
    ]
  },
  {
    id:"c20", num:20, title:"Mini Company Simulation — Design a Test Strategy", eyebrow:"Sector: Strategy",
    badge:"Strategy Practitioner",
    story:"The Handler: <b>\u201cOne more practice run before your final assessment. Put the whole pipeline together.\u201d</b>",
    objectives:["Sequence a complete performance testing workflow","Connect every concept from this module into one coherent process","Prepare for the Final Boss production-readiness assessment"],
    explainHTML:`<p>The complete workflow: <strong>Define objectives \u2192 Model realistic workload \u2192 Set pass/fail criteria \u2192 Build the test (JMeter or k6) \u2192 Execute \u2192 Analyze results \u2192 Identify bottlenecks \u2192 Report findings \u2192 Recommend improvements</strong>.</p>`,
    tip:"When a real performance investigation feels overwhelming, this sequence is your anchor — it tells you what should be happening right now, and what comes next.",
    mistake:"Jumping straight to running a tool (JMeter or k6) without first defining objectives and pass/fail criteria — this produces numbers nobody can properly interpret.",
    example:"NimbusCart's own development followed exactly this sequence — objectives first, then real tests, then analysis, then a documented, verified fix.",
    activity:{ type:"order", instructions:"Arrange the complete performance testing workflow in the correct order.",
      items:["Define clear objectives","Model realistic workload and traffic patterns","Set measurable pass/fail criteria","Build the test in JMeter or k6","Execute the test","Analyze results and identify bottlenecks","Report findings and recommend improvements"]},
    quiz:[
      {q:"What should happen before ever opening JMeter or k6?", opts:["Nothing — jump straight into building the test","Defining clear objectives and pass/fail criteria","Writing the final report","Nothing needs to happen first"], correct:1, exp:"Strategy and criteria come before tool execution."},
      {q:"Where does 'Analyze results and identify bottlenecks' fall in the sequence?", opts:["Before executing the test","After executing the test, before the final report","At the very start","It isn't part of the workflow"], correct:1, exp:"Analysis follows real execution and precedes reporting."},
      {q:"Why keep this sequence in mind during a real, complex investigation?", opts:["It's not useful in practice","It provides a clear anchor for what should happen next, even under pressure","Real investigations never follow a sequence","Only the Final Boss mission uses this sequence"], correct:1, exp:"A clear process is especially valuable when things feel overwhelming."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"loadlab", label:"Stage 1 — Load Test: Product Search Under Normal Traffic",
    intro:"Verify NimbusCart's product search handles normal expected traffic within acceptable limits.",
    cfg:{ targetPath:"/api/products?limit=10", method:"GET", minVUs:10, thresholds:{ p95:500, errorRatePct:0 } } },
  { key:"loadlab", label:"Stage 2 — Stress Test: Push Well Past Normal Load",
    intro:"Push concurrency well past normal load and confirm the system still responds without total failure.",
    cfg:{ targetPath:"/api/products?limit=10", method:"GET", minVUs:25, thresholds:null } },
  { key:"decision", label:"Stage 3 — Identify the Bottleneck",
    intro:"Analyze a real production scenario and identify the most likely bottleneck.",
    cfg:{ scenario:"Response times for product search degrade sharply under load, while CPU and memory both stay well within normal limits. What's the most likely bottleneck category to investigate next?",
      options:[
        {label:"CPU — always assume CPU is the bottleneck by default", correct:false, feedback:"Incorrect — the scenario explicitly states CPU stays within normal limits, so this isn't the likely cause."},
        {label:"Database query performance — an unindexed or slow query is a classic cause of degradation with normal CPU/memory", correct:true, feedback:"Correct — this exact pattern (degraded response time, normal CPU/memory) is the classic signature of a database-layer bottleneck."},
        {label:"The frontend's CSS — styling has no bearing on backend response time under load", correct:false, feedback:"Incorrect — CSS doesn't affect backend API response times at all."}
      ]}},
  { key:"codelab", label:"Stage 4 — Write a k6 Stress Test",
    intro:"Write a correct k6 stress test with a graceful, professional pass condition.",
    cfg:{ task:"Configure staged options ramping to 25 VUs, and check that response status is always less than 500.",
      starterCode:"export const options = {\n  stages: [\n    // your stages here\n  ],\n};\n\nexport default function () {\n  // your request + check here\n}",
      hint:"export const options = {\n  stages: [\n    { duration: \"5s\", target: 10 },\n    { duration: \"10s\", target: 25 },\n    { duration: \"5s\", target: 0 },\n  ],\n};\n\nexport default function () {\n  const res = http.get(\"http://localhost:3000/api/products\");\n  check(res, { \"no server crash\": (r) => r.status < 500 });\n}",
      requiredPatterns:[
        {regex:/stages\s*:\s*\[[\s\S]*?target\s*:\s*25/, label:"Configures staged ramping up to target: 25"},
        {regex:/check\s*\([\s\S]*?status\s*<\s*500/, label:"Checks status < 500, the correct graceful stress-test condition"}
      ]}},
  { key:"decision", label:"Stage 5 — Interpret an Endurance Test Finding",
    intro:"A 2-hour endurance test just completed. Interpret the finding correctly.",
    cfg:{ scenario:"During a 2-hour endurance test at steady moderate load, response times stayed flat for the first hour, then gradually climbed for the second hour, with memory usage steadily increasing the whole time. What does this most likely indicate?",
      options:[
        {label:"Nothing concerning — response time naturally varies over time", correct:false, feedback:"Incorrect — a steadily climbing memory usage paired with degrading response time over a sustained period is a real, classic warning sign, not normal variance."},
        {label:"A likely memory leak — steadily increasing memory correlated with gradually degrading response time over sustained load is a classic endurance-test finding", correct:true, feedback:"Correct — this is exactly the pattern endurance testing exists to catch, and load or stress testing alone would likely have missed it."},
        {label:"The test was run incorrectly and should be discarded", correct:false, feedback:"Incorrect — this is a real, valid, and valuable finding, not a flawed test run."}
      ]}},
  { key:"decision", label:"Stage 6 — Make the Release Recommendation",
    intro:"With testing complete, decide whether NimbusCart is ready for production release.",
    cfg:{ scenario:"Load and stress testing show the system handles normal and elevated traffic gracefully (no crashes, only expected rate-limiting under extreme stress). The endurance test revealed a likely memory leak that the engineering team has already fixed and re-verified. What's the correct release recommendation?",
      options:[
        {label:"Block the release indefinitely — any past issue, even a fixed and re-verified one, is disqualifying", correct:false, feedback:"Overly cautious — a genuinely fixed and re-verified issue shouldn't indefinitely block release."},
        {label:"Recommend release — load, stress, and endurance testing all show acceptable behavior, including the previously-found issue now fixed and re-verified", correct:true, feedback:"Correct — this reflects a thorough, evidence-based, risk-appropriate release decision."},
        {label:"Skip re-verifying the fix and just trust the engineering team's word that it's resolved", correct:false, feedback:"Incorrect — a professional QA recommendation should be grounded in actually re-verified evidence, not just trust."}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Present the Performance Report",
    intro:"Document your final performance assessment for the team.",
    cfg:{
      scenario:"You executed load, stress, and endurance testing on NimbusCart. Load and stress testing passed cleanly; endurance testing found a memory leak, which engineering fixed and you re-verified as resolved.",
      fields:[
        {key:"title", label:"Report Title",
          options:[
            {text:"Performance testing done", tier:"weak", feedback:"Too vague — doesn't summarize the actual findings or outcome."},
            {text:"Performance results, mostly good", tier:"ok", feedback:"Better, but not specific or professional enough for a real report."},
            {text:"NimbusCart Performance Assessment: load/stress passed; endurance-testing memory leak found, fixed, and re-verified", tier:"best", feedback:"Specific, professional, and states the actual outcome including the fixed issue."}
          ]},
        {key:"steps", label:"What Was Executed",
          options:[
            {text:"Ran some tests", tier:"weak", feedback:"No real detail on what was actually executed."},
            {text:"Ran load and stress tests", tier:"ok", feedback:"Better, but missing the endurance test and its finding."},
            {text:"Executed load testing (normal traffic), stress testing (25 VUs, graceful degradation confirmed), and a 2-hour endurance test that revealed a memory leak, subsequently fixed and re-verified", tier:"best", feedback:"Precise and complete — exactly what a performance report needs."}
          ]},
        {key:"recommendation", label:"Final Recommendation",
          options:[
            {text:"Not sure yet", tier:"weak", feedback:"A readiness report needs a clear recommendation, not uncertainty."},
            {text:"Probably fine to ship", tier:"ok", feedback:"Too casual and non-committal for a professional recommendation."},
            {text:"Recommend release — load, stress, and endurance testing all show acceptable, verified behavior, including the resolved memory leak", tier:"best", feedback:"Clear, professional, and grounded in the actual testing evidence."}
          ]}
      ]
    }}
];

return {
  lead: "Your eleventh assignment as a QA OPS recruit. Learn JMeter, k6, and load testing — using a real lab that sends genuine traffic to a real running server.",
  brief: "by the end of this module you'll understand performance testing types and metrics, be able to configure a JMeter test plan conceptually, write real k6 scripts, and run genuine load tests to find real bottlenecks.",
  outcomes: ["20 hands-on chapters, including a real load-testing lab against a live server","An honest JMeter Test Plan Builder and real k6 script-writing exercises","A Final Boss production-readiness assessment across load, stress, and reporting"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart — Performance QA Production Readiness Assessment", stages: BOSS_STAGES,
    debrief: "You ran real load and stress tests against the live backend, correctly diagnosed a database-pattern bottleneck, wrote a genuinely correct k6 stress test, interpreted a real endurance-testing finding, made a risk-based release call, and presented a professional performance report — the complete job of a Performance QA Engineer." }
};
});
