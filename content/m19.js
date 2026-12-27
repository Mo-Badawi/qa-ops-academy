/* m19. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m19", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Building Your QA Career", eyebrow:"Sector: Career Launch",
    badge:"Career Builder",
    story:"The Handler: <b>\u201cEighteen modules built the engineer. This one launches the career, recruit. Last stretch.\u201d</b>",
    objectives:["Understand this module's shift from skill-building to career launch","Preview the real Career Center components ahead","Recognize this as the academy's final module"],
    explainHTML:`<p>This module turns eighteen modules of real, accumulated skill into a genuine career launch: a real resume you actually build, a real portfolio drawn from your actual completed work, honest interview practice, and a Final Hiring Simulation with a genuinely branching outcome.</p>`,
    tip:"Everything in this module works FROM your real, actual progress in this browser — the more of the earlier modules you've genuinely completed, the richer your real portfolio and resume suggestions will be.",
    mistake:"Treating career-prep material as separate from the technical skill already built — the strongest resume and interview answers draw directly on real, specific work you actually did.",
    example:"NimbusCart's real backend, tests, pipelines, and strategy documents across this entire course are exactly the real material this module helps you present professionally.",
    activity:{ type:"decision", instructions:"Decide the correct approach to this final module.",
      scenario:"A learner considers skipping the resume/portfolio chapters and jumping straight to interview practice. Is this the best approach?",
      options:[
        {label:"Yes — interview practice is the only part that really matters", correct:false, feedback:"Incorrect — a strong resume and portfolio give you the concrete, specific material your interview answers should actually draw on."},
        {label:"No — building the resume and portfolio first gives you real, specific material to draw on during interview practice, rather than practicing in a vacuum", correct:true, feedback:"Correct — this module's real components build on each other in sequence for a reason."},
        {label:"Yes, since resumes don't matter for technical roles", correct:false, feedback:"Incorrect — a resume remains a genuine, real part of the hiring process, including for technical QA roles."}
      ]},
    quiz:[
      {q:"What should a junior candidate show instead of years of experience?", opts:["A long list of tools they have read about","Work that others can open and check","A certificate for each month spent on learning","References from friends who work in other companies"], correct:1, exp:"A repository, a bug report or a test plan lets an employer judge your skill directly."},
      {q:"Why build the resume/portfolio before practicing interviews?", opts:["The interviewer asks for the documents before the first question","You then have real examples to talk about","Interviews never reference the resume","This is arbitrary busywork"], correct:1, exp:"Sequential building supports more concrete, specific practice."},
      {q:"You finished the course and found no job yet. What is the best next step?", opts:["Start the whole course again from the first lesson","Do one more real project and publish it","Wait until a company asks for exactly your skills","Apply only for senior roles, because they are paid better"], correct:1, exp:"New work gives you something new to show and to talk about, and keeps your skills fresh."}
    ]
  },
  {
    id:"c2", num:2, title:"The Modern QA Job Market", eyebrow:"Sector: Career Launch",
    badge:"Market Analyst",
    story:"The Handler: <b>\u201cKnow the real landscape before you walk into it. Titles, roles, and expectations vary more than you'd think.\u201d</b>",
    objectives:["Understand common QA role titles and their real distinctions","Recognize how automation skill affects real market positioning","Apply this to realistic self-assessment"],
    explainHTML:`<p>Real, common titles: <strong>Manual/Functional QA</strong> (execution-focused), <strong>QA Automation Engineer</strong> (code-heavy, framework-building), <strong>SDET</strong> (Software Development Engineer in Test — often the most code-intensive), and <strong>QA Lead/Manager</strong> (strategy-focused, the strategy module's territory). Real market demand increasingly favors candidates with genuine automation skill, even for primarily manual-testing-focused roles.</p>`,
    tip:"Your real skill profile across this course (manual through the strategy module's work) genuinely spans multiple real title categories — be honest with yourself about where your strongest, most demonstrable skills actually sit.",
    mistake:"Applying broadly to automation-heavy SDET roles without genuine, demonstrable automation skill, when a Manual/Functional QA role might better match real current strengths.",
    example:"NimbusCart's real Selenium framework (the Selenium module) and k6 scripts (the performance module) are genuine, demonstrable automation evidence relevant to automation-focused roles specifically.",
    activity:{ type:"decision", instructions:"Decide the correct self-assessment approach.",
      scenario:"A learner strong in manual testing, API testing, and SQL, but with limited hands-on automation coding experience, is deciding which roles to target first. What's the most honest, strategic approach?",
      options:[
        {label:"Apply only to SDET roles requiring heavy, independent framework-building experience", correct:false, feedback:"Incorrect — this doesn't honestly match the demonstrated real skill profile yet."},
        {label:"Target Manual/Functional QA or QA Analyst roles that value the genuine, demonstrated strengths (manual, API, SQL), while continuing to build automation skill", correct:true, feedback:"Correct — honest self-assessment leads to a stronger, more genuine match and real interview confidence."},
        {label:"Avoid applying to any QA roles until every possible skill is perfected", correct:false, feedback:"Incorrect — this is an unrealistic bar; real hiring doesn't require perfection in every category."}
      ]},
    quiz:[
      {q:"An SDET role typically involves...", opts:["Purely manual execution only","Building automation and frameworks","Running manual tests and writing the reports about them","Only management responsibilities"], correct:1, exp:"SDET roles tend to be the most code-intensive QA title."},
      {q:"Why honestly match role targets to real demonstrated strengths?", opts:["It doesn't matter what roles you apply to","It leads to a stronger match and more genuine interview confidence","Honesty is irrelevant to job applications","All QA roles are identical"], correct:1, exp:"Genuine alignment supports both application success and real interview performance."},
      {q:"Real market demand increasingly favors...", opts:["Purely manual skill with no automation exposure","Candidates with genuine automation skill, even in primarily manual-focused roles","Ignoring technical skill entirely","Only senior-level candidates"], correct:1, exp:"Automation literacy has real, growing market value across QA roles."}
    ]
  },
  {
    id:"c3", num:3, title:"Real Resume Builder — Section by Section", eyebrow:"Sector: Real Career Center",
    badge:"Resume Architect",
    story:"The Handler: <b>\u201cWrite it for real. This isn't a worksheet — what you type here is your actual draft.\u201d</b>",
    objectives:["Build real resume content section by section","Receive skill suggestions genuinely derived from your real completed modules","Understand ATS-friendly resume principles"],
    explainHTML:`<p>This lab saves what you genuinely type — a real draft, not a filled-in worksheet. Its skill suggestions are derived from which <code>qaops_caseXX_v1</code> keys actually exist in this browser (real completion data), not a fabricated generic list. <strong>ATS-friendly</strong> means: standard section headers, no tables/graphics that parsing software can't read, and keywords matching real job description language.</p>`,
    tip:"Whatever skills this lab suggests based on your real completed modules, only include ones you can genuinely, specifically speak to in an interview — don't pad the list with real course exposure that didn't produce genuine confidence yet.",
    mistake:"Copy-pasting generic resume bullets instead of writing real, specific ones grounded in actual work — like NimbusCart's real backend, real bug found in the performance module, or real WCAG audit from the accessibility module.",
    example:"\"Wrote automated Selenium tests\" is generic. \"Built a Page Object Model automation framework covering login, cart, and checkout flows, catching a real race condition under concurrent load\" is real and specific.",
    activity:{ type:"resumebuilder", instructions:"Write real content for each resume section below.",
      task:"Fill in a real professional summary and at least one specific, real project bullet point."},
    quiz:[
      {q:"This lab's skill suggestions are derived from...", opts:["A fixed, generic list unrelated to your real progress","Which qaops_caseXX_v1 keys genuinely exist in this browser — real completion data","Random selection","Nothing real"], correct:1, exp:"Suggestions are grounded in your own actual, real course progress."},
      {q:"ATS-friendly resume formatting means...", opts:["Heavy use of tables and graphics","Simple headings and readable text","Avoiding all keywords","A PDF in which the text is part of a well-designed picture"], correct:1, exp:"ATS systems need clean, parseable text structure."},
      {q:"\"Built a Page Object Model framework catching a real race condition under load\" is a stronger bullet than a generic one because...", opts:["It uses technical words that a recruiter has to look up first","It is specific and can be checked","Length is what matters most","Generic bullets are always preferred"], correct:1, exp:"Specificity and real evidence make resume claims genuinely credible."}
    ]
  },
  {
    id:"c4", num:4, title:"Real Portfolio Generator", eyebrow:"Sector: Real Career Center",
    badge:"Portfolio Curator",
    story:"The Handler: <b>\u201cLet's see what you've actually built. This reads your real, saved progress across every module.\u201d</b>",
    objectives:["Generate a real portfolio index from actual completed course work","Understand what makes a QA portfolio genuinely compelling","Recognize gaps worth filling before applying"],
    explainHTML:`<p>This lab reads REAL localStorage data across every <code>qaops_caseXX_v1</code> key (01-18) — exactly like the internship and strategy modules' honest pattern — and lists your genuinely completed modules as real, presentable portfolio artifacts. Modules not actually completed in this browser show as real, honest gaps, not fabricated entries.</p>`,
    tip:"A portfolio with a few genuinely deep, well-explained real artifacts (like NimbusCart's actual security hardening from the security module) is more compelling than a shallow, padded list of everything you've ever touched.",
    mistake:"Presenting course completion alone as portfolio evidence, without being ready to speak to the SPECIFIC real work done within each completed module.",
    example:"\"Completed a Security Testing module\" is weak. \"Found and fixed a real logout vulnerability where revoked JWT tokens remained valid, verified via live curl testing\" is a genuinely compelling, specific real portfolio story.",
    activity:{ type:"portfolio", instructions:"Review your real, generated portfolio index below.",
      task:"Review which modules show as genuinely completed, and identify one you could speak to in specific, real detail."},
    quiz:[
      {q:"Which item belongs at the top of a portfolio?", opts:["The first project you made, to show how you have grown","Your best project, with a short explanation","A list of all the courses you started in the last years","A photo of your certificates in the order you got them"], correct:1, exp:"Many readers look at one thing only. Make it the best one, and say what they are looking at."},
      {q:"A compelling QA portfolio favors...", opts:["A long, shallow list of every topic ever touched","A few genuinely deep, specific, well-explained real artifacts","Course completion certificates alone","Vague, generic descriptions"], correct:1, exp:"Depth and specificity beat breadth without substance."},
      {q:"\"Found and fixed a real logout vulnerability, verified via live curl testing\" (the security module) is compelling because...", opts:["It names a weakness, which employers always like to hear","It is specific and shows real work","It's generic","Specificity doesn't matter in portfolios"], correct:1, exp:"Concrete, real, verifiable detail makes portfolio claims credible."}
    ]
  },
  {
    id:"c5", num:5, title:"Organizing GitHub Projects", eyebrow:"Sector: Career Launch",
    badge:"GitHub Curator",
    story:"The Handler: <b>\u201cA messy GitHub profile undersells real work. Presentation matters as much as substance here.\u201d</b>",
    objectives:["Understand professional GitHub profile organization","Recognize README quality as a real differentiator","Apply this to organizing NimbusCart's real project artifacts"],
    explainHTML:`<p>A professional GitHub profile: pinned repositories showing your BEST real work first, clear README files explaining what each project does and why (not just raw code), and consistent, meaningful commit messages (the Git module's real Git skills, now presented professionally).</p>`,
    tip:"A README that clearly explains WHY a project matters and WHAT real problem it solves is often more persuasive to a reviewer than the code itself — most reviewers skim code but read READMEs.",
    mistake:"Uploading real project code with no README or context, leaving a reviewer unable to quickly understand what the real work actually demonstrates.",
    example:"NimbusCart's real qa-ops-api backend (built across this entire course) would benefit from a clear README explaining its real security hardening, CI pipeline, and test coverage — not just raw file listings.",
    activity:{ type:"decision", instructions:"Decide the correct GitHub organization priority.",
      scenario:"A learner has real projects from this course but an empty GitHub profile with no README files. What's the highest-value first step?",
      options:[
        {label:"Upload every single file from every module with no organization or explanation", correct:false, feedback:"Incorrect — volume without context doesn't help a reviewer understand real value quickly."},
        {label:"Pin the 2-3 strongest real projects and write clear README files explaining what each demonstrates and why it matters", correct:true, feedback:"Correct — curated quality with real context is far more persuasive than raw volume."},
        {label:"Keep the profile empty until every single project from the course is perfect", correct:false, feedback:"Incorrect — this delays real, valuable progress unnecessarily."}
      ]},
    quiz:[
      {q:"A professional GitHub profile prioritizes...", opts:["Uploading everything with no context","Pinning the strongest real work with clear README explanations","An empty profile until perfection","Random organization"], correct:1, exp:"Curated, well-explained work is more persuasive than raw volume."},
      {q:"Why does README quality matter so much?", opts:["GitHub hides a repository when its README is too short","Reviewers read it before the code","READMEs are purely decorative","Code quality alone is always sufficient"], correct:1, exp:"Clear context often carries more real persuasive weight than raw code."},
      {q:"What does a clean commit history tell an employer?", opts:["That you wrote the whole project in a single day","That you work in small, explained steps","That the project does not contain any defects","That somebody else has reviewed each of the changes"], correct:1, exp:"Small commits with clear messages show how you work, and that is what a team wants to know."}
    ]
  },
  {
    id:"c6", num:6, title:"LinkedIn Profile &amp; Personal Branding", eyebrow:"Sector: Career Launch",
    badge:"Personal Brand Strategist",
    story:"The Handler: <b>\u201cRecruiters find you before you find them. Your online presence works while you sleep.\u201d</b>",
    objectives:["Understand LinkedIn profile essentials for QA roles","Recognize personal branding as consistent, honest self-presentation","Apply this to a realistic profile draft"],
    explainHTML:`<p>A strong LinkedIn profile: a clear, specific headline (not just "QA Tester" — something like "QA Engineer | API, Automation & Security Testing"), a summary highlighting real, specific skills and projects, and genuine engagement (not just a static, never-updated profile). Personal branding means consistent, honest self-presentation across resume, LinkedIn, and GitHub — the same real story, told consistently.</p>`,
    tip:"Your LinkedIn headline is real, high-value real estate — a specific, skill-forward headline gets found in more relevant recruiter searches than a generic job title alone.",
    mistake:"Using a vague, generic headline like just \"QA Tester\" instead of a specific one reflecting genuine, real skill areas that actually match target roles.",
    example:"\"QA Engineer | Manual, API & Security Testing | Building toward Automation\" is specific, honest, and genuinely searchable — reflecting real skills from this course.",
    activity:{ type:"decision", instructions:"Decide the strongest LinkedIn headline for this profile.",
      scenario:"A learner has real, demonstrated strength in manual testing, API testing, and security testing, with growing automation skill. Which headline is strongest?",
      options:[
        {label:"\"QA Tester\"", correct:false, feedback:"Too generic — this misses genuine, specific skill areas that would actually get found in relevant searches."},
        {label:"\"QA Engineer | Manual, API & Security Testing | Building Automation Skills\"", correct:true, feedback:"Correct — specific, honest, and genuinely reflects real, demonstrated strengths."},
        {label:"\"Automation Expert\" despite limited real automation experience", correct:false, feedback:"Incorrect — this overstates real current skill and risks a credibility gap in interviews."}
      ]},
    quiz:[
      {q:"A strong LinkedIn headline should be...", opts:["As vague as possible","Specific and skill-forward, reflecting genuine, real strengths","Identical for every job seeker","Focused only on job title, nothing else"], correct:1, exp:"Specificity improves real discoverability and honest self-presentation."},
      {q:"Personal branding means...", opts:["Different stories on different platforms","Telling the same honest story everywhere","Exaggerating skills for effect","Choosing a different specialty for each profile you have online"], correct:1, exp:"Consistency and honesty build genuine, durable credibility."},
      {q:"Claiming \"Automation Expert\" with limited real automation experience risks...", opts:["A higher salary offer than the company is able to pay","Questions you cannot answer","Always helping regardless of truth","Nothing since nobody checks"], correct:1, exp:"Overstated claims risk real damage once tested in interviews."}
    ]
  },
  {
    id:"c7", num:7, title:"Writing Cover Letters", eyebrow:"Sector: Career Launch",
    badge:"Cover Letter Writer",
    story:"The Handler: <b>\u201cMost cover letters get skimmed in ten seconds. Make those ten seconds count.\u201d</b>",
    objectives:["Understand what makes a cover letter genuinely effective","Recognize common cover letter mistakes","Apply this to a realistic, tailored draft"],
    explainHTML:`<p>An effective cover letter: opens with genuine specificity (why THIS role, THIS company — not a generic template), connects real, specific experience to the job description's actual real requirements, and stays concise (most are skimmed, not read word-for-word).</p>`,
    tip:"Mirror 2-3 specific keywords/phrases from the real job description in your cover letter — this shows genuine attention and often helps with both human skimmers and ATS keyword matching.",
    mistake:"Sending the same generic, unmodified cover letter to every application, missing the real opportunity to connect specific experience to each specific role's actual stated needs.",
    example:"Instead of \"I am a hardworking QA professional,\" a stronger opener connects real, specific experience: \"Your posting emphasizes API test automation — I built and maintained a real Postman-style API test suite covering NimbusCart's authentication and order flows throughout this course.\"",
    activity:{ type:"decision", instructions:"Decide the stronger cover letter opening.",
      scenario:"A job posting specifically emphasizes 'strong API testing and SQL validation skills.' Which opening better connects to this?",
      options:[
        {label:"\"I am a hardworking and dedicated QA professional seeking new opportunities.\"", correct:false, feedback:"Generic — this doesn't connect to the posting's specific, stated real requirements at all."},
        {label:"\"Your posting's emphasis on API testing and SQL validation matches real, hands-on experience I built testing NimbusCart's authentication endpoints and validating order data directly against its database.\"", correct:true, feedback:"Correct — this directly connects specific, real experience to the posting's actual stated needs."},
        {label:"\"I have completed many online courses and am eager to learn.\"", correct:false, feedback:"Vague — this doesn't demonstrate any specific, real, relevant capability."}
      ]},
    quiz:[
      {q:"An effective cover letter opening should...", opts:["Be as generic as possible for reuse","Connect genuine, specific experience to the specific role's actual stated requirements","Focus only on personal interests unrelated to the role","Be as long as possible"], correct:1, exp:"Specific, tailored connection is what makes a cover letter genuinely effective."},
      {q:"Why mirror keywords from the real job description?", opts:["Employers count them, and the highest number wins the job","People and software both look for them","Keywords never actually matter","This should always be avoided"], correct:1, exp:"Genuine keyword alignment serves both human and automated screening."},
      {q:"Sending the same generic cover letter to every application...", opts:["Is the most efficient, effective approach","Does not show why you fit this role","Always produces the best results","Saves time and shows that you are interested in many jobs"], correct:1, exp:"Tailored specificity outperforms generic reuse."}
    ]
  },
  {
    id:"c8", num:8, title:"HR Interview Practice", eyebrow:"Sector: Real Interview Simulator",
    badge:"HR Interview Practitioner",
    story:"The Handler: <b>\u201cFirst real practice round. \u2018Tell me about yourself\u2019 — everyone gets this question. Answer it for real.\u201d</b>",
    objectives:["Practice a real HR interview question with genuine written practice","Understand what makes a 'tell me about yourself' answer effective","Receive honest, rule-based feedback on your real answer"],
    explainHTML:`<p>This lab is a <strong>rule-based practice coach, not a live AI interviewer</strong> — your real typed answer is scored against genuine specificity signals (length, concrete details), and a model answer is always shown for real learning value, regardless of your score. A strong "tell me about yourself" answer: brief background, 1-2 specific real strengths/projects, and a clear connection to the target role.</p>`,
    tip:"Structure this answer as Present \u2192 Past \u2192 Future: what you do now (or are prepared for), relevant real experience that got you here, and what you're looking for next — concise and concrete.",
    mistake:"Giving a rambling, unfocused answer with no clear structure, or reciting your entire resume line by line instead of a concise, compelling real narrative.",
    example:"\"I've spent the last several months building hands-on QA skills — from manual testing through API, SQL, automation, security, and accessibility testing on a real backend project. I'm especially drawn to API and security testing, and I'm looking for a QA role where I can keep growing into automation.\"",
    activity:{ type:"interviewsim", instructions:"Write your real answer to this HR interview question.",
      question:"Tell me about yourself and why you're interested in QA.",
      qtag:"HR Interview — Opening Question",
      requiredKeywords:["qa","test"],
      minLength:60,
      modelAnswer:"I've spent the last several months building real, hands-on QA skills — from manual testing through API, SQL, automation, security, and accessibility testing on a real backend project. I'm especially drawn to [specific area], and I'm looking for a QA role where I can keep growing, particularly in [specific growth area]."
    },
    quiz:[
      {q:"How do you get the most from a practice interview?", opts:["Read the strong answer first and learn it by heart","Answer aloud, then compare with a strong answer", "Write down the answer and never say it to another person","Practise only the questions that you already answer well"], correct:1, exp:"Speaking is a different skill from knowing. Say it aloud, compare, and say it again."},
      {q:"A strong 'tell me about yourself' structure follows...", opts:["A random order with no structure","Present, past, future", "Reciting the entire resume verbatim","Childhood, education, hobbies, and then your current job"], correct:1, exp:"This structure keeps the answer concise and purposeful."},
      {q:"Why does this lab always show a model answer, even for a strong response?", opts:["It's unnecessary","Real learning value comes from seeing a strong example regardless of your own score","Model answers should be hidden from strong performers","This is arbitrary"], correct:1, exp:"Consistent access to a model answer supports genuine learning."}
    ]
  },
  {
    id:"c9", num:9, title:"Behavioral Questions", eyebrow:"Sector: Real Interview Simulator",
    badge:"Behavioral Interview Practitioner",
    story:"The Handler: <b>\u201cThey want to know how you actually handled something hard. Tell a real story, structured well.\u201d</b>",
    objectives:["Understand the STAR method for behavioral answers","Practice a real behavioral question with genuine written practice","Draw on real, specific course moments as answer material"],
    explainHTML:`<p>The <strong>STAR method</strong> structures behavioral answers: <strong>Situation</strong> (real context), <strong>Task</strong> (what needed doing), <strong>Action</strong> (what YOU specifically did), <strong>Result</strong> (the real outcome, ideally with impact). The internship module's real crisis sprint (production outage, flaky test investigation) provides genuine, specific STAR material.</p>`,
    tip:"The ACTION step should be specific and personal (\"I investigated X by doing Y\"), not vague or team-attributed (\"we worked on it\") — interviewers are assessing YOUR specific real contribution.",
    mistake:"Answering a behavioral question with a vague, hypothetical, or team-only story instead of a specific real moment where YOUR individual actions and reasoning are clear.",
    example:"The internship module's flaky-test investigation (was it really flaky, or a real bug?) is genuine, specific STAR material: Situation (intermittent CI failure), Task (determine root cause), Action (investigated wait strategy), Result (found and fixed a genuine timing issue).",
    activity:{ type:"interviewsim", instructions:"Write your real STAR-structured answer to this behavioral question.",
      question:"Tell me about a time you had to investigate a difficult or confusing bug. What did you do?",
      qtag:"Behavioral Interview — STAR Method",
      requiredKeywords:["investigat","bug"],
      minLength:70,
      modelAnswer:"Situation: [describe the real bug/context]. Task: I needed to determine the real root cause. Action: I [specific real steps you took — checked logs, reproduced it, isolated variables]. Result: I found that [specific real cause], which led to [specific real fix/outcome]."
    },
    quiz:[
      {q:"STAR stands for...", opts:["Skills, Talent, Ability, Results","Situation, Task, Action, Result","Strategy, Test, Analyze, Report","None of these"], correct:1, exp:"STAR structures a clear, complete behavioral answer."},
      {q:"The Action step should specifically describe...", opts:["What the whole team did generically","What YOU specifically did, with concrete detail","Only the final result","Nothing about your own reasoning"], correct:1, exp:"Interviewers assess individual, specific contribution."},
      {q:"You tell a story about a flaky test. Which part do candidates forget most often?", opts:["The name of the test framework that was used","The result","The date on which the test failed for the first time","The name of the colleague who wrote the test"], correct:1, exp:"Situation and action are easy to tell. Finish with what changed, with a number if you have one."}
    ]
  },
  {
    id:"c10", num:10, title:"Technical QA Interview Fundamentals", eyebrow:"Sector: Real Interview Simulator",
    badge:"Technical Interview Fundamentals Analyst",
    story:"The Handler: <b>\u201cTechnical interviews test whether you actually understand what you claim to know. Prepare accordingly.\u201d</b>",
    objectives:["Understand common technical QA interview question categories","Recognize the value of explaining REASONING, not just definitions","Prepare a realistic approach to unfamiliar technical questions"],
    explainHTML:`<p>Technical QA interviews commonly probe: core testing concepts (severity vs priority, black-box vs white-box), the bug lifecycle, and practical scenario reasoning. Strong answers explain the REASONING behind a concept (the bug reporting module's real severity/priority framework), not just a memorized definition — this demonstrates genuine understanding, not rote recall.</p>`,
    tip:"If asked about an unfamiliar tool or concept, honestly say so, then reason through how you'd approach learning or investigating it — this demonstrates real problem-solving more effectively than guessing.",
    mistake:"Reciting a memorized definition without being able to explain WHY it matters or apply it to a realistic scenario when asked a natural follow-up.",
    example:"Explaining severity vs priority (the bug reporting module) with a real example — a rare-but-catastrophic bug vs a common-but-cosmetic one — demonstrates genuine understanding, not memorization.",
    activity:{ type:"decision", instructions:"Decide the correct response to an unfamiliar technical interview question.",
      scenario:"An interviewer asks about a specific tool you've never used. What's the strongest response?",
      options:[
        {label:"Confidently guess and hope it sounds plausible", correct:false, feedback:"Incorrect — a wrong guess presented confidently risks real credibility damage if probed further."},
        {label:"Honestly acknowledge unfamiliarity, then reason through how you'd approach learning or investigating it, drawing on related real experience", correct:true, feedback:"Correct — this demonstrates genuine honesty and real problem-solving ability, both valued in technical interviews."},
        {label:"Change the subject entirely without addressing the question", correct:false, feedback:"Incorrect — this avoids the question rather than engaging constructively."}
      ]},
    quiz:[
      {q:"Strong technical interview answers explain...", opts:["Only memorized definitions","The reasoning behind a concept, demonstrating genuine understanding","Nothing beyond a one-word answer","Only what the interviewer wants to hear regardless of truth"], correct:1, exp:"Reasoning demonstrates real, applicable understanding."},
      {q:"When asked about an unfamiliar tool, the strongest response is to...", opts:["Confidently guess","Say so, and explain how you would learn it","Describe a similar tool and let them think that you know this one","Claim expertise anyway"], correct:1, exp:"Honest, constructive engagement demonstrates real problem-solving."},
      {q:"\"Give an example of high severity and low priority.\" Which one is right?", opts:["A crash in a report that is used once a year","A wrong company name in the header of the home page","A payment page that fails for all of the customers","A button with a color that is not quite right"], correct:0, exp:"The crash is serious, but almost nobody meets it soon. The wrong name is the opposite case."}
    ]
  },
  {
    id:"c11", num:11, title:"Manual &amp; API Testing Interview Challenges", eyebrow:"Sector: Real Interview Simulator",
    badge:"Manual/API Interview Practitioner",
    story:"The Handler: <b>\u201cA classic live challenge: design test cases on the spot. Show your real thinking, not just a final list.\u201d</b>",
    objectives:["Practice explaining manual test design reasoning aloud (in writing)","Practice explaining API testing approach with real specifics","Draw on real test design and API material"],
    explainHTML:`<p>A common live technical challenge: "design test cases for X" (often a login form or search field). Strong candidates narrate their REASONING — positive, negative, boundary, edge cases — not just a final list. For API questions, real specifics (status codes, response validation, real tools used) demonstrate genuine hands-on experience.</p>`,
    tip:"When asked to design test cases live, narrate your categories out loud (or in writing) as you go — \"let me think about positive cases first, then negative, then boundaries\" — this shows structured thinking, not just a final answer.",
    mistake:"Jumping straight to a final list of test cases without narrating the underlying reasoning categories, missing the chance to demonstrate structured, professional thinking.",
    example:"NimbusCart's real login test design (the test design module) and real API testing (the API module) provide genuine, specific material for exactly this kind of live challenge.",
    activity:{ type:"interviewsim", instructions:"Write your real answer to this live technical challenge.",
      question:"Design test cases for a login form. Walk me through your thinking.",
      qtag:"Technical Interview — Manual Test Design",
      requiredKeywords:["valid","invalid"],
      minLength:70,
      modelAnswer:"I'd start with positive cases: valid email and password, successful login. Then negative cases: invalid password, unregistered email, empty fields — checking for a generic error message that doesn't reveal which field was wrong. Then boundary/edge cases: very long input, special characters, and account lockout after repeated failed attempts."
    },
    quiz:[
      {q:"When designing test cases live in an interview, strong candidates...", opts:["Jump straight to a final list with no explanation","Narrate their reasoning categories as they think through the problem","Refuse to think out loud","Only mention one test case"], correct:1, exp:"Narrated reasoning demonstrates structured, professional thinking."},
      {q:"For API testing questions, real specifics (status codes, tools used) demonstrate...", opts:["That you prepared by reading the documentation twice","Real experience","Only theoretical knowledge","Irrelevant detail"], correct:1, exp:"Concrete specifics distinguish real experience from memorized concepts."},
      {q:"\"How would you test a login API?\" What do you say first?", opts:["The name of the tool that I like to use for API tests","The rules I need to know","A list of status codes, in order, from 200 to 599","That I would automate it and let the pipeline decide"], correct:1, exp:"Ask about lockout, password rules and roles first. It shows that you think before you test."}
    ]
  },
  {
    id:"c12", num:12, title:"SQL &amp; Automation Interview Challenges", eyebrow:"Sector: Real Interview Simulator",
    badge:"SQL/Automation Interview Practitioner",
    story:"The Handler: <b>\u201cWrite a query on the spot. Explain a framework decision. Both test the same thing: do you actually understand the 'why.'\u201d</b>",
    objectives:["Practice explaining SQL validation reasoning with real specifics","Practice explaining automation framework decisions","Draw on real SQL and Selenium material"],
    explainHTML:`<p>SQL interview questions often ask you to write or explain a query's purpose — real experience (the SQL module's isolated SQL Lab habits) shows both technical skill AND safety awareness. Automation questions often probe framework DECISIONS ("why Page Object Model? why explicit waits over Thread.sleep?") — real reasoning (the Selenium module) matters more than reciting syntax.</p>`,
    tip:"When explaining automation framework decisions, always connect the choice to a real problem it solves (Page Object Model reduces maintenance burden; explicit waits avoid flaky timing failures) — reasoning, not just naming patterns.",
    mistake:"Naming a design pattern (like \"Page Object Model\") without being able to explain the real, specific problem it solves — this suggests memorization rather than genuine understanding.",
    example:"NimbusCart's real SQL Lab habit of testing queries in isolation before running them broadly (the SQL module) is exactly the kind of safety-conscious reasoning worth mentioning in a SQL interview question.",
    activity:{ type:"interviewsim", instructions:"Write your real answer to this technical challenge.",
      question:"Why use explicit waits instead of Thread.sleep() in Selenium automation?",
      qtag:"Technical Interview — Automation Reasoning",
      requiredKeywords:["wait","flaky"],
      minLength:60,
      modelAnswer:"Thread.sleep() pauses for a fixed time regardless of whether the element is actually ready, which either wastes time (too long) or causes flaky failures (too short). Explicit waits instead poll for a specific real condition — like an element becoming clickable — proceeding as soon as it's genuinely ready, making tests both faster and more reliable."
    },
    quiz:[
      {q:"SQL interview questions often assess...", opts:["How many functions of a database you can name from memory","Query skills and safe habits","Nothing related to safety","Only theoretical database design"], correct:1, exp:"The SQL module's real safety habits are genuinely relevant interview material."},
      {q:"Naming a pattern (like Page Object Model) without explaining the real problem it solves suggests...", opts:["Deep, genuine understanding","Possible memorization rather than real, applied understanding","Nothing meaningful","Always sufficient interview preparation"], correct:1, exp:"Reasoning behind a choice matters more than naming it."},
      {q:"Explicit waits solve a real problem that Thread.sleep() doesn't because they...", opts:["Give each page exactly the same time to finish loading","Continue as soon as the condition is true","Never actually work","Are identical to Thread.sleep()"], correct:1, exp:"This is the real, concrete reasoning from the Selenium module."}
    ]
  },
  {
    id:"c13", num:13, title:"Performance &amp; Security Interview Challenges", eyebrow:"Sector: Real Interview Simulator",
    badge:"Performance/Security Interview Practitioner",
    story:"The Handler: <b>\u201cTwo specialized areas, two real stories worth having ready — a performance finding and a security finding.\u201d</b>",
    objectives:["Prepare real, specific performance testing interview material","Prepare real, specific security testing interview material","Apply the performance and security modules' genuine findings as interview evidence"],
    explainHTML:`<p>Performance interview questions benefit from a real, specific story: NimbusCart's real JWT collision bug, found only through actual k6 load testing under concurrency — a genuine, concrete example of why performance testing matters beyond functional correctness. Security questions similarly benefit from the security module's real fixes (session revocation, account lockout, security headers) as concrete evidence of hands-on security awareness.</p>`,
    tip:"Having ONE real, specific, well-rehearsed story for performance and ONE for security — with the actual technical detail of what was found and fixed — outperforms vague general familiarity with either topic.",
    mistake:"Answering performance/security questions only in the abstract, without a specific real example ready that demonstrates genuine, hands-on experience finding and addressing an actual issue.",
    example:"\"I found a real JWT collision bug under concurrent load using k6, traced it to non-unique token generation, and verified the fix by re-running the same load test\" is specific, real, and interview-ready.",
    activity:{ type:"interviewsim", instructions:"Write your real answer to this technical challenge.",
      question:"Tell me about a specific performance or security issue you found and how you addressed it.",
      qtag:"Technical Interview — Performance/Security",
      requiredKeywords:["found","fix"],
      minLength:70,
      modelAnswer:"I found [specific real issue — e.g., a JWT collision under concurrent load, or a logout token that remained valid after revocation]. I traced the real root cause by [specific real investigation steps], and verified the fix by [specific real re-test]. This taught me that [real lesson about performance/security testing's value beyond functional correctness]."
    },
    quiz:[
      {q:"A strong performance/security interview answer includes...", opts:["Only abstract, general familiarity","A real example with details","Vague statements with no real evidence","A definition from a well-known book on software testing"], correct:1, exp:"Specific real evidence demonstrates genuine, hands-on experience."},
      {q:"You found a bug that appears only under load. How do you tell the story?", opts:["The cause first, and then every tool that you tried","The symptom, the measurement, the cause, the fix","The names of everyone who had missed it before you","Only the fix, because employers care about results"], correct:1, exp:"It follows how you really worked, so the listener can see your thinking at each step."},
      {q:"Having one well-rehearsed real story per topic (performance, security) is valuable because it...", opts:["You can use the same story for every question that they ask","You can answer when they ask for an example","Is unnecessary preparation","Never actually comes up in interviews"], correct:1, exp:"Concrete, ready examples handle the common 'tell me about a specific time' pattern."}
    ]
  },
  {
    id:"c14", num:14, title:"System Thinking &amp; Test Strategy Questions", eyebrow:"Sector: Real Interview Simulator",
    badge:"Strategy Interview Practitioner",
    story:"The Handler: <b>\u201cSenior-leaning questions probe how you'd approach a whole problem, not just execute one test.\u201d</b>",
    objectives:["Practice scenario-based strategic reasoning in writing","Draw on real strategy material","Demonstrate structured, risk-aware thinking"],
    explainHTML:`<p>Scenario/strategy interview questions ("how would you test X with limited time?") assess structured, risk-aware thinking — exactly the strategy module's real risk-based prioritization skill. Strong answers explicitly name the real tradeoff being made and the reasoning behind it, not just a list of testing activities.</p>`,
    tip:"When answering a strategy question, explicitly name the tradeoff you're making (\"given limited time, I'd prioritize X over Y because...\") — this demonstrates the real strategic reasoning interviewers are actually assessing.",
    mistake:"Answering a strategy question with a generic list of testing types, without any real prioritization reasoning or acknowledgment of the actual tradeoffs involved.",
    example:"The strategy module's real Strategy Lab (allocating effort across manual/API/mobile/performance/security based on actual feature risk) is exactly the reasoning pattern this kind of interview question is probing for.",
    activity:{ type:"interviewsim", instructions:"Write your real answer to this strategy scenario.",
      question:"You have one week to test a new payment feature before release. How would you approach it?",
      qtag:"Scenario Interview — Test Strategy",
      requiredKeywords:["risk","priorit"],
      minLength:70,
      modelAnswer:"Given the real time constraint, I'd apply risk-based prioritization — payment features carry high business and technical risk, so I'd focus deep testing there: functional correctness, API validation, and security checks around the payment flow specifically. I'd use lighter, targeted regression on lower-risk areas, and rely on the existing automated suite for broader coverage rather than manually re-testing everything."
    },
    quiz:[
      {q:"Scenario/strategy interview questions primarily assess...", opts:["Memorized test case counts","How you think about risk","How many test cases you can list within one minute","Nothing measurable"], correct:1, exp:"These questions probe strategic judgment, not rote execution."},
      {q:"A strong strategy answer should explicitly...", opts:["List every possible testing activity with no prioritization","Name the real tradeoff being made and the reasoning behind it","Avoid mentioning any tradeoffs","Only mention automation"], correct:1, exp:"Explicit, reasoned tradeoffs demonstrate genuine strategic thinking."},
      {q:"\"You have one day to test a release.\" What does a good answer start with?", opts:["A list of all the test types that exist in the industry","What would hurt users most","A request to move the release to the following week","The regression suite, from the first case to the last"], correct:1, exp:"The question is about priorities. Name the biggest risks, then say how you would check them."}
    ]
  },
  {
    id:"c15", num:15, title:"Take-Home QA Assignments", eyebrow:"Sector: Career Launch",
    badge:"Take-Home Assignment Strategist",
    story:"The Handler: <b>\u201cA take-home assignment is a real work sample. Treat it with the same care as an actual job task.\u201d</b>",
    objectives:["Understand what evaluators actually look for in take-home assignments","Recognize the value of documenting reasoning, not just deliverables","Apply time-management strategy to a realistic assignment"],
    explainHTML:`<p>Take-home assignments are typically evaluated on: correctness/completeness, code/documentation QUALITY (not just working output), and clear reasoning about approach and tradeoffs made. Respecting the stated time budget matters too — spending 10x the suggested time signals poor time-management judgment, even if the final result is polished.</p>`,
    tip:"Always include a brief README or notes section explaining your approach and any real tradeoffs made under time constraints — evaluators value seeing your REASONING, not just the final artifact.",
    mistake:"Submitting a technically complete assignment with zero explanation of approach or reasoning, missing the chance to demonstrate the real thinking behind the work.",
    example:"NimbusCart's real README documentation habit (built across this entire course's backend work) is exactly the kind of practice that makes a take-home submission stand out.",
    activity:{ type:"decision", instructions:"Decide the correct approach to this take-home assignment scenario.",
      scenario:"A take-home assignment suggests a 3-hour time budget. A candidate could spend 15 hours to make it more polished. What's the better approach?",
      options:[
        {label:"Spend all 15 hours to maximize polish, ignoring the suggested budget entirely", correct:false, feedback:"Incorrect — significantly exceeding a stated time budget can itself signal poor real-world time-management judgment."},
        {label:"Respect the suggested time budget, submit a genuinely complete solution within it, and include notes on what you'd add with more time", correct:true, feedback:"Correct — this respects the real constraint while still demonstrating awareness of further possible depth."},
        {label:"Submit an incomplete, rushed solution well under the time budget with no real effort", correct:false, feedback:"Incorrect — this doesn't demonstrate genuine competence or effort either."}
      ]},
    quiz:[
      {q:"Take-home assignments are typically evaluated on...", opts:["Only whether it runs without errors","Correct work and clear reasoning","Only how much time was spent","The number of extra features that you added to it"], correct:1, exp:"Evaluators assess the real thinking behind the work, not just output."},
      {q:"Why include a README explaining your approach?", opts:["It protects you if the solution does not run on their machine","It shows your reasoning","READMEs are never read","Only code quality matters"], correct:1, exp:"Documented reasoning adds real, valuable context."},
      {q:"Significantly exceeding a stated time budget...", opts:["Always looks better regardless of the time used","Can itself signal poor real-world time-management judgment", "Is always the correct choice","Has no real signal value"], correct:1, exp:"Respecting real constraints is itself part of what's being evaluated."}
    ]
  },
  {
    id:"c16", num:16, title:"Communication &amp; Presentation Skills", eyebrow:"Sector: Career Launch",
    badge:"Communication Practitioner",
    story:"The Handler: <b>\u201cTechnical skill gets you the interview. Communication often decides the offer.\u201d</b>",
    objectives:["Recognize communication as a genuinely evaluated interview skill","Practice presenting a real project clearly and confidently","Apply the internship module's real communication lessons"],
    explainHTML:`<p>Interviewers genuinely evaluate HOW you explain things, not just WHAT you know: clarity (can a non-expert follow your explanation), structure (organized, not rambling), and confidence balanced with honesty (the internship module's real sprint review communication lesson, now applied to interviews).</p>`,
    tip:"Practice explaining one real, technical project (like NimbusCart's real backend or security fixes) to an imagined non-technical audience — if you can make it clear to them, a technical interviewer will find it even clearer.",
    mistake:"Assuming strong technical skill alone is sufficient, without practicing how to actually EXPLAIN that skill clearly under real interview conditions.",
    example:"The internship module's real sprint review lesson — specific, honest, structured communication beats vague reassurance — applies directly to how you should present real project work in an interview.",
    activity:{ type:"decision", instructions:"Decide the strongest way to present real project work in an interview.",
      scenario:"An interviewer asks you to explain NimbusCart's real security hardening work (the security module). Which response is strongest?",
      options:[
        {label:"\"I did some security stuff, it went fine.\"", correct:false, feedback:"Too vague — this doesn't demonstrate any real, specific understanding or communication skill."},
        {label:"\"I found and fixed three real issues: a session revocation gap where logged-out tokens stayed valid, missing account lockout after repeated failed logins, and missing security headers — verified each fix with live testing.\"", correct:true, feedback:"Correct — clear, specific, structured, and demonstrates genuine understanding communicated well."},
        {label:"Reciting the entire technical implementation in exhaustive, unstructured detail with no clear organization", correct:false, feedback:"Incorrect — clarity and structure matter; an unstructured info-dump is hard to follow even when technically accurate."}
      ]},
    quiz:[
      {q:"Interviewers genuinely evaluate...", opts:["Only technical knowledge, never communication","Both technical knowledge AND how clearly and confidently it's communicated","Only confidence, regardless of accuracy","Neither factor meaningfully"], correct:1, exp:"Communication is a real, separately assessed interview factor."},
      {q:"A good practice exercise for interview communication is to...", opts:["Avoid explaining technical work to anyone before the interview","Practice explaining a real project to an imagined non-technical audience for clarity","Only practice with other QA experts","Memorize a script word-for-word"], correct:1, exp:"Explaining to a non-expert audience tests and builds real clarity."},
      {q:"An interviewer asks something you already explained. What do you do?", opts:["Say that you have already answered that question","Answer again, more simply","Repeat the same sentences more slowly than before","Move on to a topic that you know much better"], correct:1, exp:"They may not have understood you. Explaining it in a simpler way is part of the job."}
    ]
  },
  {
    id:"c17", num:17, title:"Working in Agile Teams &amp; Remote Work", eyebrow:"Sector: Professional Practice",
    badge:"Agile &amp; Remote Work Practitioner",
    story:"The Handler: <b>\u201cMost real QA jobs today mean working in Agile sprints, often partly or fully remote. Know the real expectations.\u201d</b>",
    objectives:["Reinforce Agile ceremony participation as a QA professional","Understand real remote work best practices","Apply this to realistic new-hire expectations"],
    explainHTML:`<p>Reinforcing the Agile module's real Agile skills: active participation in standups, sprint planning, and retrospectives is a genuine, expected professional responsibility, not optional. Real remote work best practices: over-communicate proactively (don't assume visibility), maintain clear async documentation, and respect real response-time norms even across time zones.</p>`,
    tip:"In remote/async environments, proactively over-communicating status and blockers (rather than assuming someone will ask) is a genuinely valued professional habit, not excessive noise.",
    mistake:"Assuming remote work requires less active communication than in-person work, when it genuinely requires MORE proactive, explicit communication to compensate for reduced natural visibility.",
    example:"The internship module's real sprint ceremonies (planning, review, retrospective) with NimbusCart's team are exactly the kind of real Agile participation a new QA hire would be expected to continue.",
    activity:{ type:"matching", instructions:"Click a practice, then click its correct real justification.",
      pairs:[
        {term:"Active standup participation", def:"A genuine, expected professional responsibility, not optional"},
        {term:"Proactive over-communication (remote)", def:"Compensates for reduced natural visibility in remote/async environments"},
        {term:"Clear async documentation", def:"Lets teammates in different time zones stay informed without real-time meetings"},
        {term:"The internship module's sprint ceremonies", def:"A real, direct preview of ongoing professional Agile participation expectations"}
      ]},
    quiz:[
      {q:"Remote work generally requires...", opts:["Less communication than in-person work","More proactive, explicit communication to compensate for reduced natural visibility","Identical communication norms to in-person work","No real communication changes at all"], correct:1, exp:"Remote environments genuinely need more deliberate communication."},
      {q:"Active participation in Agile ceremonies (standups, retros) is...", opts:["Optional for QA engineers","A genuine, expected professional responsibility","Only relevant for developers","Irrelevant to QA work"], correct:1, exp:"This reinforces the Agile module's real Agile participation lesson."},
      {q:"What should you ask in your first week in a new job?", opts:["When will the next salary review take place?","What usually breaks, and who knows why?","Which tests can be deleted, because they are old?","Who made the most mistakes in the last release?"], correct:1, exp:"It tells you where the risk is and introduces you to the people who can help."}
    ]
  },
  {
    id:"c18", num:18, title:"Professional Ethics", eyebrow:"Sector: Professional Practice",
    badge:"Ethics Practitioner",
    story:"The Handler: <b>\u201cYour real professional reputation is built on the small, honest choices nobody's forcing you to get right.\u201d</b>",
    objectives:["Recognize genuine professional ethics scenarios in QA work","Reinforce honesty principles from across this entire course","Apply this to realistic workplace pressure scenarios"],
    explainHTML:`<p>QA professional ethics reinforces threads from across this entire course: never falsifying test results (the internship module's real capstone lesson on honest reporting), respecting confidentiality (the AI module's real AI data-sharing lesson), and giving honest assessments even under real pressure to report good news (the accessibility module's real non-compliant finding, reported honestly).</p>`,
    tip:"When facing real pressure to report a more favorable result than the evidence supports, remember: your professional credibility is a real, cumulative asset built over an entire career — a single dishonest report can damage it permanently.",
    mistake:"Softening or falsifying a real test result under schedule or stakeholder pressure, prioritizing short-term comfort over genuine, real professional integrity.",
    example:"The accessibility module's real Final Boss correctly reported NimbusCart as NOT YET WCAG AA compliant, with real documented findings — exactly the honest, evidence-based reporting this chapter reinforces.",
    activity:{ type:"decision", instructions:"Decide the correct ethical response to this real workplace scenario.",
      scenario:"A manager asks you to mark a test suite as 'fully passed' before a demo, even though 2 real tests are still failing. What's the correct response?",
      options:[
        {label:"Mark it as fully passed as requested, to avoid conflict", correct:false, feedback:"Incorrect — this is a genuine professional integrity violation, falsifying real results."},
        {label:"Honestly report the real status (2 tests still failing), while offering to help find a path forward for the demo that doesn't require misrepresenting the results", correct:true, feedback:"Correct — honest reporting combined with constructive problem-solving is the professional standard."},
        {label:"Quietly delete the two failing tests so the suite technically 'passes'", correct:false, feedback:"Incorrect — this is a serious, dishonest manipulation of real results, not a genuine fix."}
      ]},
    quiz:[
      {q:"Falsifying or softening a real test result under pressure is...", opts:["Acceptable if the pressure is significant enough","A genuine professional integrity violation, regardless of the pressure involved","Standard, expected practice","Irrelevant to QA ethics"], correct:1, exp:"Honest reporting remains the standard regardless of pressure."},
      {q:"A customer wants a report that says \"fully accessible\". You found two failures. What do you write?", opts:["\"Fully accessible\", because two failures are very few","The two failures, and what works","\"Fully accessible\", with the failures in a separate email","Nothing, until the customer has forgotten about the report"], correct:1, exp:"Report what you found, including the good parts. Your signature is worth only as much as your honesty."},
      {q:"The correct response to pressure for a falsely favorable report is to...", opts:["Comply to avoid conflict","Report honestly and suggest a way forward","Quietly manipulate the data","Ask a colleague to sign the report, so that you are not responsible"], correct:1, exp:"Honesty combined with constructive engagement is the professional standard."}
    ]
  },
  {
    id:"c19", num:19, title:"Continuous Learning Roadmap", eyebrow:"Sector: Career Launch",
    badge:"Lifelong Learner",
    story:"The Handler: <b>\u201cGraduating this academy isn't the finish line, recruit. It's the starting gun.\u201d</b>",
    objectives:["Build a realistic continuous learning roadmap","Understand QA as a genuinely evolving field","Identify real, specific next growth areas"],
    explainHTML:`<p>QA is a genuinely evolving field — new tools, AI-assisted testing (the AI module), and evolving best practices mean learning doesn't stop at graduation. A realistic roadmap identifies SPECIFIC next areas (deeper automation framework mastery, a specific certification, contributing to real open-source projects) rather than a vague "keep learning" intention.</p>`,
    tip:"Pick ONE specific, concrete next learning goal (not five vague ones) to start immediately after this course — focused, specific goals are more achievable than broad, unfocused ambition.",
    mistake:"Treating graduation as a finish line rather than a genuine foundation, letting real skills atrophy without a concrete continued-learning plan.",
    example:"A learner strong in manual/API/SQL but newer to automation might set a specific next goal: build one additional real Selenium project independently within the next month.",
    activity:{ type:"order", instructions:"Arrange this continuous learning approach in the correct order.",
      items:["Honestly assess current real strengths and gaps","Pick one specific, concrete next learning goal","Set a realistic timeline for that specific goal","Apply the new skill to a real, hands-on project","Reassess and pick the next specific goal"]},
    quiz:[
      {q:"A realistic learning roadmap should identify...", opts:["A vague, general intention to 'keep learning'","One or a few specific, concrete next learning goals","Nothing beyond graduation","Only certifications, nothing else"], correct:1, exp:"Specificity makes a learning roadmap genuinely achievable."},
      {q:"Why does QA remain a genuinely evolving field?", opts:["It doesn't — QA knowledge is fixed forever","Tools and practices keep changing","Companies replace their testers with new people every few years","This is irrelevant to career planning"], correct:1, exp:"The AI module's-assisted testing material is a direct, real example of this evolution."},
      {q:"Picking one specific next goal rather than five vague ones is better because...", opts:["You can change it each week without telling anyone about it","You are more likely to reach it","Vague goals are more motivating","Specificity doesn't affect achievability"], correct:1, exp:"Concrete focus improves real follow-through."}
    ]
  },
  {
    id:"c20", num:20, title:"Final Hiring Prep — Mini Simulation", eyebrow:"Sector: Applied Practice",
    badge:"Hiring-Ready Practitioner",
    story:"The Handler: <b>\u201cOne more practice run before the real thing. Put the complete job-search-to-interview workflow together.\u201d</b>",
    objectives:["Sequence the complete real job application and interview process","Connect every concept from this module into one coherent process","Prepare for the Final Hiring Simulation"],
    explainHTML:`<p>The complete workflow: <strong>honestly assess real skills \u2192 build a tailored resume \u2192 curate a real portfolio \u2192 research the target role/company \u2192 tailor a cover letter \u2192 practice HR and technical interview questions \u2192 complete any take-home assignment with documented reasoning \u2192 interview with genuine confidence and honesty</strong>.</p>`,
    tip:"This sequence is your anchor for the Final Hiring Simulation — honest self-assessment first, tailored real materials next, genuine practice, then real, confident execution.",
    mistake:"Skipping straight to interviews without the real preparation steps (resume, portfolio, research) that should genuinely inform and support your answers.",
    example:"This module's own real labs (Resume Builder, Portfolio Generator, Interview Simulator) each practiced a distinct, real piece of this exact hiring workflow.",
    activity:{ type:"order", instructions:"Arrange the complete job application and interview workflow in the correct order.",
      items:["Honestly assess real current skills and gaps","Build a tailored, ATS-friendly resume","Curate a real, specific portfolio","Research the target role and company","Tailor a cover letter to the specific role","Practice HR and technical interview questions","Complete any take-home assignment with documented reasoning","Interview with genuine confidence and honesty"]},
    quiz:[
      {q:"What should happen before tailoring a resume?", opts:["Nothing — resume comes first with no prior input","An honest assessment of real current skills and gaps","The interview itself","Nothing needs to happen first"], correct:1, exp:"Honest self-assessment should ground the materials that follow."},
      {q:"Where does interview practice fit in this sequence?", opts:["Before any real materials are built","After the resume and portfolio","It's not part of the real workflow","After the first interview, when you know the questions"], correct:1, exp:"Practice benefits from having concrete real material already prepared."},
      {q:"You were rejected after an interview. What is worth doing the same day?", opts:["Apply again for the same job with a different name","Write down the questions you could not answer","Remove the company from the list of places you know","Rewrite your whole resume in a completely new style"], correct:1, exp:"Those questions are your study plan, and you will forget them in a few days."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"decision", label:"Stage 1 — Resume Screening",
    intro:"NimbusCart's recruiter reviews incoming resumes. Decide the correct approach to passing this stage.",
    cfg:{ scenario:"Which resume approach is most likely to pass real resume screening for a QA Engineer role?",
      options:[
        {label:"A generic resume with no specific projects, sent identically to every application", correct:false, feedback:"Incorrect — generic resumes rarely stand out in real screening."},
        {label:"A tailored, ATS-friendly resume with specific, real project evidence matching the role's actual stated requirements", correct:true, feedback:"Correct — this reflects everything Chapters 3-4 of this module just practiced."},
        {label:"A resume padded with every possible keyword regardless of real relevance", correct:false, feedback:"Incorrect — keyword-stuffing without genuine relevance is easily spotted and undermines credibility."}
      ]}},
  { key:"interviewsim", label:"Stage 2 — Recruiter Phone Screen",
    intro:"A brief real phone screen. Write your real answer.",
    cfg:{ question:"In two or three sentences, why are you interested in a QA role at NimbusCart?",
      qtag:"Recruiter Phone Screen",
      requiredKeywords:["qa"],
      minLength:40,
      modelAnswer:"I've built real, hands-on QA experience across manual, API, automation, and security testing, and I'm drawn to NimbusCart specifically because of [specific real reason — role fit, company mission, tech stack]." } },
  { key:"interviewsim", label:"Stage 3 — HR Interview",
    intro:"A full HR interview question. Write your real, structured answer.",
    cfg:{ question:"Describe a time you disagreed with a teammate's technical decision. How did you handle it?",
      qtag:"HR Interview",
      requiredKeywords:["disagree"],
      minLength:70,
      modelAnswer:"Situation: [real context]. I disagreed about [specific real technical point]. Action: I explained my real reasoning with evidence, listened to their perspective, and we [specific real resolution — reached consensus, escalated constructively, or deferred to evidence]. Result: [real outcome and what you learned]." } },
  { key:"interviewsim", label:"Stage 4 — Technical Interview",
    intro:"A real technical challenge. Write your real, reasoned answer.",
    cfg:{ question:"How would you test a 'save for later' feature that lets users move items between their cart and a saved list?",
      qtag:"Technical Interview",
      requiredKeywords:["test","case"],
      minLength:70,
      modelAnswer:"I'd start with positive test cases: save an item, move it back to cart. Then edge cases: saving an item that later goes out of stock, saving the same item twice, and guest-to-logged-in-user persistence. I'd also verify this via real API and database checks, not just UI clicking, to confirm the underlying data is actually correct." } },
  { key:"decision", label:"Stage 5 — Practical Testing Assignment",
    intro:"A timed take-home assignment. Decide the correct approach under real time pressure.",
    cfg:{ scenario:"The assignment suggests a 2-hour budget. You're at 90 minutes with a working but not fully polished solution. What's the correct approach?",
      options:[
        {label:"Keep working well past the suggested budget to maximize polish", correct:false, feedback:"Incorrect — this repeats the exact mistake Chapter 15 warned against."},
        {label:"Wrap up within the suggested budget, ensure the core solution genuinely works, and add brief notes on what you'd improve with more time", correct:true, feedback:"Correct — this respects the real constraint while still demonstrating awareness of further depth."},
        {label:"Submit immediately with an incomplete, non-functional solution to stay well under time", correct:false, feedback:"Incorrect — this doesn't demonstrate genuine competence either."}
      ]}},
  { key:"interviewsim", label:"Stage 6 — Team Interview",
    intro:"NimbusCart's QA team asks about your real approach to collaboration. Write your real answer.",
    cfg:{ question:"How do you handle receiving critical feedback on your test cases or bug reports?",
      qtag:"Team Interview",
      requiredKeywords:["feedback"],
      minLength:60,
      modelAnswer:"I treat critical feedback as real, valuable information for improving my work, not a personal judgment. I ask clarifying questions if the feedback isn't fully clear, incorporate it genuinely, and follow up to confirm the revised work actually addresses the concern." } },
  { key:"decision", label:"Stage 7 — Final Hiring Manager Interview",
    intro:"The final real interview. Decide the strongest closing approach.",
    cfg:{ scenario:"The hiring manager asks if you have any final questions. What's the strongest approach?",
      options:[
        {label:"\"No, I think you've covered everything.\"", correct:false, feedback:"Incorrect — this misses a genuine opportunity to demonstrate real engagement and interest."},
        {label:"Ask a specific, genuine question about the team's real testing challenges or how success is measured in the role", correct:true, feedback:"Correct — specific, genuine questions demonstrate real engagement and interest in the actual role."},
        {label:"Only ask about salary and benefits at this stage", correct:false, feedback:"Incorrect — while legitimate topics eventually, this isn't the strongest note to end a hiring-manager interview on."}
      ]}}
];

return {
  lead: "The final assignment of the academy. Turn eighteen modules of real, hard-won skill into a genuine resume, portfolio, and interview-ready confidence.",
  brief: "by the end of this module you'll have a real resume draft, a real portfolio index, genuine interview practice reps, and a Final Hiring Simulation with an outcome shaped by your own real choices.",
  outcomes: ["20 hands-on chapters, including real resume, portfolio, and interview practice labs","A branching Final Hiring Simulation across resume screening through final interview","A Graduation Ceremony reading your real, complete career record across all 19 modules"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart — Final Hiring Simulation", stages: BOSS_STAGES,
    debrief: "${esc(outcomeDetail)}" }
};
});
