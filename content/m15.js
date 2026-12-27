/* m15. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m15", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to AI in QA", eyebrow:"Sector: AI Foundations",
    badge:"AI-Assisted Recruit",
    story:"The Handler opens the AI module. <b>\u201cAI won't replace you, recruit. But a QA engineer who uses it well will out-produce one who doesn't. Learn to wield it responsibly.\u201d</b>",
    objectives:["Understand AI's role as a QA productivity tool","Recognize AI supports, not replaces, testing judgment","Preview how this module builds on every prior skill"],
    explainHTML:`<p>Modern AI assistants can accelerate test case generation, draft automation code, suggest SQL queries, and summarize documentation — but they don't replace domain knowledge, critical thinking, or the verification discipline built across the earlier modules. Every AI-assisted output still needs a QA engineer's real judgment behind it.</p>`,
    tip:"Treat AI output the same way you'd treat a claim from any teammate — useful, often correct, but always worth verifying before it ships.",
    mistake:"Treating AI-generated content as automatically correct simply because it sounds confident and well-formatted.",
    example:"An AI can draft ten API test ideas in seconds — but knowing which ones actually matter, and which are missing, still requires real QA expertise.",
    activity:{ type:"decision", instructions:"Decide the correct framing for AI's role in QA work.",
      scenario:"A teammate says 'once we use AI, we don't need to review its output carefully — it's already correct.' Is this accurate?",
      options:[
        {label:"Yes — AI output can be trusted and used directly without review", correct:false, feedback:"Incorrect — AI output, however confident-sounding, still requires the same verification discipline as any other unverified claim."},
        {label:"No — AI accelerates QA work, but every output still needs critical review and verification before use", correct:true, feedback:"Correct — AI is a productivity multiplier for QA judgment, not a replacement for it."},
        {label:"No — AI has no useful role in QA work at all", correct:false, feedback:"Incorrect — AI provides real, significant value when used with appropriate review."}
      ]},
    quiz:[
      {q:"AI in QA work is best understood as...", opts:["A replacement for QA judgment","A productivity tool that still requires critical review of its output","Something QA engineers should avoid entirely","Only useful for documentation"], correct:1, exp:"AI accelerates work but doesn't replace verification discipline."},
      {q:"Why should AI-generated content be reviewed like any teammate's claim?", opts:["It shouldn't be reviewed at all","Confident-sounding output isn't the same as verified-correct output","AI is always wrong","Review only applies to human-written content"], correct:1, exp:"Confidence in tone doesn't guarantee correctness."},
      {q:"AI writes 20 test cases in a minute. What is still your job?", opts:["Typing them again, so that they are your own work","Deciding which ones are right and useful","Running all of them, because a tool wrote them","Asking the AI if it is sure about each of them"], correct:1, exp:"The speed is real, but so are the mistakes. Your knowledge of the product decides what stays."}
    ]
  },
  {
    id:"c2", num:2, title:"How Large Language Models Work", eyebrow:"Sector: AI Foundations",
    badge:"LLM Analyst",
    story:"The Handler: <b>\u201cYou don't need a PhD in machine learning. You need to understand enough to know when to trust it, and when not to.\u201d</b>",
    objectives:["Understand LLMs conceptually, at a high level","Recognize that LLMs predict likely text, not retrieve verified facts","Connect this to why verification matters"],
    explainHTML:`<p>A <strong>Large Language Model (LLM)</strong> generates text by predicting the most statistically likely next words, based on patterns learned from enormous amounts of training text — it isn't looking up facts in a verified database. This is exactly why AI output can sound confident and fluent while still being factually wrong.</p>`,
    tip:"Understanding that LLMs predict plausible text (not retrieve verified facts) is the single most important mental model for using AI responsibly in QA work.",
    mistake:"Assuming fluent, confident-sounding AI output implies factual accuracy — fluency and accuracy are genuinely independent qualities in LLM output.",
    example:"An AI might confidently describe a Selenium method that sounds plausible but doesn't actually exist in the real API — fluent, but wrong.",
    activity:{ type:"diagram", instructions:"Click through the conceptual stages of how an LLM generates a response.",
      nodes:[
        {label:"Training", detail:"The model learns patterns from a huge amount of text, not a verified fact database."},
        {label:"Your Prompt", detail:"Your input becomes the starting context the model predicts from."},
        {label:"Next-Token Prediction", detail:"The model predicts the most statistically likely next word, repeatedly."},
        {label:"Generated Response", detail:"The final output — fluent, but not guaranteed factually correct."},
        {label:"Your Verification", detail:"The essential final step: checking the output against real, known-correct information."}
      ]},
    quiz:[
      {q:"An LLM generates text by...", opts:["Looking up facts in a verified database","Predicting likely next words","Running real code to check accuracy","Searching its training data for a page with the answer"], correct:1, exp:"Prediction, not retrieval, is the core mechanism."},
      {q:"Why can AI output be fluent and confident while still being wrong?", opts:["This is impossible","Fluency and factual accuracy are independent qualities in LLM-generated text","AI never generates fluent text","Wrong output is always obviously poorly written"], correct:1, exp:"Plausible-sounding text isn't the same as verified-correct text."},
      {q:"What's the essential final step after receiving any AI output?", opts:["Nothing further is needed","Verification against real, known-correct information","Immediately publishing it","Assuming it's correct if it sounds confident"], correct:1, exp:"Verification remains essential regardless of how fluent the output sounds."}
    ]
  },
  {
    id:"c3", num:3, title:"Strengths of AI for QA Work", eyebrow:"Sector: AI Foundations",
    badge:"Capability Analyst",
    story:"The Handler: <b>\u201cUsed well, this genuinely saves real time. Know exactly where it shines.\u201d</b>",
    objectives:["Recognize AI's genuine strengths for QA productivity","Identify tasks where AI assistance provides real value","Connect strengths to specific QA activities"],
    explainHTML:`<p>AI genuinely excels at: drafting initial test case lists quickly, suggesting edge cases you might not think of immediately, generating boilerplate automation code structure, summarizing long documentation, and rephrasing bug reports more clearly. These are real, valuable accelerations of QA work.</p>`,
    tip:"AI is strongest as a fast first draft generator — the real value comes from your review and refinement on top of that starting point.",
    mistake:"Underusing AI out of excessive caution, missing genuine time savings on tasks where AI assistance is actually well-suited.",
    example:"Asking AI to draft an initial boundary-value test list for a numeric input field is a strong, appropriate use — you then verify and refine it.",
    activity:{ type:"matching", instructions:"Click a QA task, then click why AI is genuinely well-suited for it.",
      pairs:[
        {term:"Drafting initial test case lists", def:"AI quickly generates a starting point you can refine, faster than starting from a blank page"},
        {term:"Suggesting edge cases", def:"AI can surface edge cases based on patterns from vast training data you might not immediately think of"},
        {term:"Summarizing long documentation", def:"AI condenses lengthy text quickly, though summaries still need spot-checking for accuracy"},
        {term:"Rephrasing bug reports", def:"AI can help improve clarity and structure of already-gathered real information"}
      ]},
    quiz:[
      {q:"AI is particularly strong at...", opts:["Verifying its own accuracy","Generating a fast first draft you then review and refine","Replacing the need for domain expertise","Guaranteeing correctness"], correct:1, exp:"Speed on drafts, not guaranteed correctness, is AI's core strength."},
      {q:"Why is under-using AI out of excessive caution also a real cost?", opts:["You lose access, because unused accounts are removed","You lose time it could have saved","Caution is never appropriate","AI should always be avoided"], correct:1, exp:"Balanced, appropriate use captures real value without over-trusting output."},
      {q:"Asking AI to summarize long documentation still requires...", opts:["No further action","Spot-checking the summary for accuracy", "Rewriting the documentation from scratch","Ignoring the original source entirely"], correct:1, exp:"Summaries, like all AI output, need verification."}
    ]
  },
  {
    id:"c4", num:4, title:"Limitations of AI for QA Work", eyebrow:"Sector: AI Foundations",
    badge:"Limitation Analyst",
    story:"The Handler: <b>\u201cKnow the edges of what it can actually do reliably — that's what keeps you from getting burned.\u201d</b>",
    objectives:["Recognize AI's genuine limitations for QA work","Identify tasks where AI assistance is unreliable","Understand why domain-specific accuracy remains a real risk"],
    explainHTML:`<p>AI genuinely struggles with: knowledge of your specific, private codebase (it wasn't trained on it), verifying real runtime behavior (it can't actually execute your code), staying current on very recent library changes, and precise, guaranteed-correct technical claims about specific API methods or library versions.</p>`,
    tip:"Whenever AI makes a specific, checkable technical claim — an exact method name, a specific status code, a library version behavior — verify it against real, authoritative documentation before trusting it.",
    mistake:"Trusting an AI's specific claim about your own private codebase's behavior, when the AI was never trained on that codebase and has no actual access to it.",
    example:"An AI can't know that NimbusCart's specific /api/auth/login route has particular rate-limiting behavior — that's real, private knowledge only your own testing (the API module) can confirm.",
    activity:{ type:"matching", instructions:"Click a limitation, then click its correct explanation.",
      pairs:[
        {term:"No knowledge of your private codebase", def:"AI wasn't trained on your specific, non-public code"},
        {term:"Can't verify real runtime behavior", def:"AI can't actually execute your code to confirm a claim is true"},
        {term:"May not reflect very recent changes", def:"AI's training has a cutoff and doesn't automatically know about brand-new library updates"},
        {term:"Specific technical claims need verification", def:"Exact method names or status codes should be checked against real documentation"}
      ]},
    quiz:[
      {q:"Why can't AI reliably describe your specific private codebase's behavior?", opts:["It can, perfectly, every time","It was never trained on your specific, non-public code","This is a solved problem for all AI tools","Private code doesn't affect AI's knowledge"], correct:1, exp:"AI has no actual access to code it was never trained on."},
      {q:"Why verify a specific, checkable AI claim (like an exact method name) before trusting it?", opts:["Verification is never necessary","Exact details are often invented","Exact details are left out unless you ask for them twice","Only vague claims need checking"], correct:1, exp:"Precise, checkable claims are worth the quick verification effort."},
      {q:"AI's inability to execute your code means it...", opts:["Can still fully verify runtime behavior","Cannot actually confirm a claim about real runtime behavior is true","Has no limitations at all","Only affects mobile testing"], correct:1, exp:"AI generates plausible text, not verified execution results."}
    ]
  },
  {
    id:"c5", num:5, title:"Hallucinations", eyebrow:"Sector: AI Foundations",
    badge:"Hallucination Detective",
    story:"The Handler: <b>\u201cAn AI 'hallucination' is a confidently stated falsehood. Learn to spot one before it costs you.\u201d</b>",
    objectives:["Define AI hallucination precisely","Recognize common hallucination patterns in QA contexts","Practice spotting a real hallucinated claim"],
    explainHTML:`<p>A <strong>hallucination</strong> is AI generating plausible-sounding but factually incorrect information — a Selenium method that doesn't exist, an HTTP status code that doesn't apply, a library feature that was never actually released. Hallucinations are especially dangerous because they're delivered with the exact same confident tone as accurate information.</p>`,
    tip:"The confident TONE of an AI response tells you nothing about its accuracy — tone and correctness are completely independent in LLM output.",
    mistake:"Assuming a hallucination would somehow 'sound uncertain' or be easy to spot by tone alone — hallucinations are stated with identical confidence to accurate information.",
    example:"Below is a real AI response about NimbusCart's login endpoint. One claim is a hallucination — spot it.",
    activity:{ type:"decision", instructions:"Read the AI response below and identify which claim is the hallucination.",
      scenario:"AI response: \"NimbusCart's POST /api/auth/login endpoint accepts email and password, returns a 200 status with a JWT token on success, uses the header 'X-Auth-Token' to return the token, and returns 401 for invalid credentials.\" Based on the API module's real API (which returns the token in the JSON response body, not a custom header), which claim is the hallucination?",
      options:[
        {label:"\"Returns a 200 status with a JWT token on success\"", correct:false, feedback:"This is accurate — login does return 200 with a token on success."},
        {label:"\"Uses the header 'X-Auth-Token' to return the token\"", correct:true, feedback:"Correct — this is the hallucination. NimbusCart's real login response returns the token in the JSON response body, not a custom X-Auth-Token header."},
        {label:"\"Returns 401 for invalid credentials\"", correct:false, feedback:"This is accurate — invalid credentials do correctly return 401."}
      ]},
    quiz:[
      {q:"An AI hallucination is best defined as...", opts:["A visual glitch in the AI's interface","Plausible-sounding but factually incorrect generated information","A crash in the AI system","Slow response time"], correct:1, exp:"Hallucinations are confidently-stated falsehoods, not technical glitches."},
      {q:"Why are hallucinations especially dangerous in professional use?", opts:["They're always obviously wrong","They sound as confident as the truth", "They appear only in answers that are longer than one page","They only affect casual conversations"], correct:1, exp:"Tone provides no reliable signal distinguishing hallucinated from accurate content."},
      {q:"The safest defense against hallucinations is...", opts:["Trusting AI output that sounds confident","Verifying specific, checkable claims against real, authoritative sources","Avoiding AI entirely","Assuming longer responses are more accurate"], correct:1, exp:"Direct verification remains the reliable defense."}
    ]
  },
  {
    id:"c6", num:6, title:"Prompt Engineering Fundamentals", eyebrow:"Sector: Prompting",
    badge:"Prompt Fundamentals Analyst",
    story:"The Handler: <b>\u201cThe quality of what you get out depends heavily on the quality of what you put in. Learn the fundamentals.\u201d</b>",
    objectives:["Understand prompt engineering as a real, learnable skill","Recognize the core elements of an effective prompt","Compare a weak prompt against a strong one"],
    explainHTML:`<p><strong>Prompt engineering</strong> is the practice of crafting inputs that reliably produce useful AI output. Effective prompts typically include: clear context (what system/situation), a specific task (exactly what you want), and a desired format (how you want the answer structured).</p>`,
    tip:"A vague prompt like 'write some test cases' produces a vague, generic response — specificity in your prompt is what drives specificity in the output.",
    mistake:"Writing a one-line, context-free prompt and being surprised when the response is too generic to be immediately useful.",
    example:"\"Write test cases\" is weak. \"Write 5 boundary-value test cases for a checkout quantity field that accepts 1-10 items, including expected results\" is strong.",
    activity:{ type:"decision", instructions:"Decide which prompt is more likely to produce a genuinely useful response.",
      scenario:"Comparing two prompts for the same underlying need — which is the stronger prompt?",
      options:[
        {label:"\"Write test cases.\"", correct:false, feedback:"Too vague — no context about what's being tested, no scope, no format guidance."},
        {label:"\"Write 5 boundary-value test cases for a checkout quantity field that accepts 1-10 items. Include steps and expected results for each.\"", correct:true, feedback:"Correct — this prompt includes context (checkout quantity field), scope (1-10 items, boundary-value), quantity (5), and format (steps + expected results)."},
        {label:"\"Tell me about testing.\"", correct:false, feedback:"Far too broad — this invites a generic overview, not an actionable test asset."}
      ]},
    quiz:[
      {q:"Effective prompts typically include...", opts:["A polite greeting and a promise that the answer will be checked","Context, a clear task and an output format","Only the task, never context","Random unrelated details"], correct:1, exp:"These three elements drive genuinely useful, specific output."},
      {q:"Why does a vague prompt produce a vague response?", opts:["It doesn't — vague prompts always produce great responses","The AI has no specific signal to guide toward a specific, useful answer","Vague prompts are actually preferred","This is unrelated to prompt quality"], correct:1, exp:"Specificity in, specificity out is the core prompt engineering principle."},
      {q:"Prompt engineering is best understood as...", opts:["An unlearnable, purely intuitive skill","A real, learnable skill with identifiable, improvable techniques","Irrelevant to getting useful AI output","Only relevant for developers, not QA"], correct:1, exp:"This module treats prompting as a concrete, practiceable professional skill."}
    ]
  },
  {
    id:"c7", num:7, title:"AI Prompt Lab — Prompt Structure", eyebrow:"Sector: Real Prompt Lab",
    badge:"Prompt Structurer",
    story:"The Handler: <b>\u201cTime to actually write one. This lab's simulated AI responds based on how well-structured your real prompt is.\u201d</b>",
    objectives:["Write a prompt including context, task, and format","Observe how prompt quality directly affects the (simulated) response quality","Practice iterating on a weak prompt to improve it"],
    explainHTML:`<p>This lab's AI is a <strong>simulated</strong> assistant — its response quality depends on rule-based pattern matching against your real prompt, not a live model call (a standalone file has no safe way to call a real AI API). But the underlying lesson is completely real: specific, well-structured prompts produce more useful results.</p>`,
    tip:"If your first response comes back generic, that's the lab working as intended — revise your prompt to add the missing context, scope, or format, exactly like you'd do with a real AI tool.",
    mistake:"Accepting a generic first response instead of treating it as feedback to revise and strengthen your prompt.",
    example:"NimbusCart's login flow is a great real prompt target — you already know its real behavior from the API module, so you can judge the response's accuracy directly.",
    activity:{ type:"promptlab", instructions:"Write a well-structured prompt asking for login test cases, including context, scope, and format.",
      task:"Ask for login test cases for NimbusCart's login form — include specific scope (e.g. valid/invalid cases) and a requested format (e.g. steps + expected result).",
      placeholder:"Write your prompt here...",
      requiredKeywords:["login","test case","expected"],
      minLength:40,
      weakResponse:"Here are some test cases:\n1. Test login\n2. Test wrong password\n3. Test empty fields",
      strongResponse:"Login Test Cases:\n\n1. Valid credentials \u2192 Steps: enter correct email/password, click Login \u2192 Expected: 200 response, redirected to products page\n2. Invalid password \u2192 Steps: enter correct email, wrong password \u2192 Expected: 401, generic 'invalid email or password' message\n3. Unregistered email \u2192 Steps: enter unregistered email \u2192 Expected: 401, same generic message (no account enumeration)\n4. Empty password field \u2192 Steps: submit with password blank \u2192 Expected: 400 validation error\n5. Account locked (5+ failed attempts) \u2192 Steps: attempt login after lockout triggered \u2192 Expected: 423 Locked",
      hint:"Include: what you're testing (login), the scope (valid/invalid/edge cases), and the format you want (steps + expected result)."
    },
    quiz:[
      {q:"You ask an AI tool about your own product. What can it not know by itself?", opts:["How to write a test case in a table with columns","How your product really behaves", "What the words \"boundary value analysis\" mean","Which fields a bug report normally contains"], correct:1, exp:"It knows general patterns. The rules of your product have to come from you, in the prompt."},
      {q:"A generic first response from this lab should be treated as...", opts:["A final, unchangeable result","A sign that the prompt needs more detail","A sign that the tool cannot help with this kind of task","A reason to stop trying"], correct:1, exp:"Iterative refinement is the whole point of the exercise."},
      {q:"Why start practising with a feature you know well?", opts:["The AI has seen the feature before and answers faster","You can tell when the answer is wrong","A known feature needs no context in the prompt","The answer can be used without anyone reading it"], correct:1, exp:"If you cannot judge the answer, you cannot learn from it. Start where you can."}
    ]
  },
  {
    id:"c8", num:8, title:"Few-Shot Prompting", eyebrow:"Sector: Prompting",
    badge:"Few-Shot Practitioner",
    story:"The Handler: <b>\u201cSometimes the fastest way to get the right format is to just show an example.\u201d</b>",
    objectives:["Understand few-shot prompting conceptually","Recognize when providing an example improves output quality","Compare zero-shot vs few-shot approaches"],
    explainHTML:`<p><strong>Few-shot prompting</strong> means including one or more examples of the desired output format directly in your prompt, rather than only describing what you want (zero-shot). This is especially effective when you need a very specific, consistent structure — the example does more work than a lengthy description could.</p>`,
    tip:"When a description alone isn't producing the exact format you need, switch to few-shot — showing one concrete example often works better than adding more descriptive instructions.",
    mistake:"Writing increasingly long, complex format descriptions instead of simply providing one clear example of the desired output.",
    example:"Providing one example bug report in your exact team's format, then asking AI to write a new one 'in this same format,' reliably produces consistent structure.",
    activity:{ type:"decision", instructions:"Decide the correct application of few-shot prompting.",
      scenario:"You need AI-generated bug reports to consistently match your team's exact five-field format, but plain descriptions keep producing inconsistent structure. What's the best fix?",
      options:[
        {label:"Write an even longer, more detailed description of the desired format", correct:false, feedback:"This can help somewhat, but often less reliably than simply showing a concrete example."},
        {label:"Include one real example bug report in your team's exact format, then ask AI to follow that same structure for the new one", correct:true, feedback:"Correct — this is few-shot prompting, often more reliable than lengthy description alone for exact structural consistency."},
        {label:"Give up on AI assistance for bug reports entirely", correct:false, feedback:"Incorrect — this abandons real, achievable value rather than adjusting the prompting technique."}
      ]},
    quiz:[
      {q:"Few-shot prompting means...", opts:["Asking very short questions only","Showing examples of the output you want","Asking the same question several times and comparing","Only usable for code generation"], correct:1, exp:"Concrete examples, not just descriptions, define few-shot prompting."},
      {q:"Zero-shot prompting differs from few-shot because it...", opts:["Always produces better results","Relies only on description, without providing a concrete example","Is identical to few-shot","Only applies to test case generation"], correct:1, exp:"The presence or absence of examples is the key distinction."},
      {q:"When is few-shot prompting especially useful?", opts:["When the question is so simple that one word would answer it","When the output must follow an exact structure","Only for casual conversation","Only when the AI refuses to respond"], correct:1, exp:"Format consistency is few-shot's core strength."}
    ]
  },
  {
    id:"c9", num:9, title:"Chain-of-Thought Prompting", eyebrow:"Sector: Prompting",
    badge:"Reasoning Prompt Analyst",
    story:"The Handler: <b>\u201cSometimes you want the AI to show its work, not just jump to an answer.\u201d</b>",
    objectives:["Understand chain-of-thought prompting conceptually","Recognize when asking for step-by-step reasoning improves output quality","Apply this to a real QA reasoning task"],
    explainHTML:`<p><strong>Chain-of-thought prompting</strong> means explicitly asking the AI to reason through a problem step by step before giving a final answer, rather than jumping straight to a conclusion. This is especially valuable for genuinely complex reasoning tasks — like risk analysis or root-cause investigation — where the reasoning itself is as valuable as the final answer.</p>`,
    tip:"For complex analysis tasks (not simple lookups), explicitly asking 'think through this step by step' often produces more thorough, defensible reasoning than asking for a direct answer alone.",
    mistake:"Asking for a direct final answer on a genuinely complex analysis task, then having no visibility into the reasoning behind it — making the answer harder to verify or trust.",
    example:"Asking AI to 'analyze the risk of this requirement step by step, considering user impact, technical complexity, and historical defect patterns' produces more useful, verifiable reasoning than just asking for a risk score.",
    activity:{ type:"decision", instructions:"Decide when chain-of-thought prompting adds real value.",
      scenario:"For which of these tasks would explicitly asking for step-by-step reasoning add the most real value?",
      options:[
        {label:"\"What does HTTP status code 404 mean?\"", correct:false, feedback:"This is a simple factual lookup — step-by-step reasoning adds little value here."},
        {label:"\"Analyze the risk of releasing this payment feature without full regression testing, reasoning through user impact, technical complexity, and historical defect patterns step by step.\"", correct:true, feedback:"Correct — this is genuinely complex analysis where visible reasoning adds real, verifiable value."},
        {label:"\"What's the capital of France?\"", correct:false, feedback:"A simple factual question — chain-of-thought reasoning isn't relevant here."}
      ]},
    quiz:[
      {q:"Chain-of-thought prompting means...", opts:["Asking for the shortest possible answer","Explicitly asking the AI to reason step by step before concluding","Asking multiple unrelated questions at once","Avoiding all context in the prompt"], correct:1, exp:"Visible step-by-step reasoning is the core technique."},
      {q:"Chain-of-thought is especially valuable for...", opts:["Simple factual lookups","Genuinely complex analysis tasks where the reasoning itself has real value","Every single prompt, regardless of complexity","Only mathematical questions"], correct:1, exp:"Complex reasoning tasks benefit most from visible step-by-step thinking."},
      {q:"A benefit of visible reasoning in AI output is...", opts:["It's always slower with no benefit","It's easier to verify and trust than a bare final answer alone","It replaces the need for verification entirely","It only matters for casual use"], correct:1, exp:"Visible reasoning supports the verification discipline this whole module emphasizes."}
    ]
  },
  {
    id:"c10", num:10, title:"AI Prompt Lab — Role Prompting", eyebrow:"Sector: Real Prompt Lab",
    badge:"Role Prompt Specialist",
    story:"The Handler: <b>\u201cTelling the AI WHO to be can be as powerful as telling it WHAT to do.\u201d</b>",
    objectives:["Understand role prompting conceptually","Write a prompt assigning a specific professional persona","Observe its effect on the simulated response's tone and depth"],
    explainHTML:`<p><strong>Role prompting</strong> means asking the AI to respond as if it were a specific kind of expert — \"You are a senior API test engineer...\" — which tends to shape the depth, vocabulary, and focus of the response toward that persona's genuine priorities.</p>`,
    tip:"Combine role prompting with a specific task for the strongest effect — 'You are a senior security-focused QA engineer, reviewing this login endpoint for common OWASP risks' does more work than either the role or the task alone.",
    mistake:"Assigning a role without also giving a specific task, resulting in a response that has the right tone but is still too generic to be immediately useful.",
    example:"The security module's whole security testing mindset can be evoked with a role prompt asking AI to think like a security-focused QA reviewer.",
    activity:{ type:"promptlab", instructions:"Write a role-based prompt asking AI to generate API test ideas as a specific expert persona.",
      task:"Assign AI a specific QA role (e.g. \"senior API test engineer\") and ask for API test ideas for NimbusCart's product search endpoint.",
      placeholder:"Write your role-based prompt here...",
      requiredKeywords:["api","senior","test"],
      minLength:35,
      weakResponse:"Test the API. Check if it returns products. Check errors.",
      strongResponse:"As a senior API test engineer reviewing NimbusCart's GET /api/products endpoint:\n\n1. Valid request with default params \u2192 expect 200, paginated product array\n2. Invalid 'sortBy' value \u2192 expect graceful handling, not a 500 error\n3. Extremely large 'limit' value \u2192 expect reasonable capping, not unbounded response\n4. SQL-special characters in 'search' param \u2192 expect safe handling (parameterized queries), no injection risk\n5. Missing auth on a public endpoint \u2192 expect this to work fine, since product search shouldn't require authentication",
      hint:"Try: \"You are a senior API test engineer. Generate test ideas for...\" — combine the role with a specific task."
    },
    quiz:[
      {q:"Role prompting means...", opts:["Asking the AI to respond as a specific kind of expert persona","Refusing to give the AI any context","Only usable for creative writing","Identical to few-shot prompting"], correct:0, exp:"Role prompting assigns the AI a specific expert persona to shape the tone and focus of its response."},
      {q:"Combining a role with a specific task tends to produce...", opts:["A worse result than either alone","A more focused, appropriately-detailed response than either alone","Identical results to no context at all","Only relevant for security testing"], correct:1, exp:"Role plus specific task together provide the strongest signal."},
      {q:"An example of effective role prompting for QA is...", opts:["\"Tell me about testing\"","\"You are a security tester. Review this login endpoint.\"","\"You are the best assistant in the world. Tell me everything about testing.\"","\"What is an API?\""], correct:1, exp:"This combines a specific expert persona with a specific, focused task."}
    ]
  },
  {
    id:"c11", num:11, title:"AI Prompt Lab — Requirement Analysis with AI", eyebrow:"Sector: Real Prompt Lab",
    badge:"AI-Assisted Analyst",
    story:"The Handler: <b>\u201cRemember the gift-wrap fee ambiguity from the internship module? Let's see if AI assistance can help surface that kind of gap faster.\u201d</b>",
    objectives:["Use AI to assist with requirement ambiguity detection","Apply this to a real, previously-encountered requirement","Practice combining AI speed with human domain judgment"],
    explainHTML:`<p>AI can help surface potential ambiguities in a requirement quickly — but recognizing which ones are actually significant (like the internship module's gift-wrap fee edge case) still requires real QA judgment about the specific system and business context.</p>`,
    tip:"Ask AI to list potential ambiguities or edge cases in a requirement as a fast first pass, then apply your own judgment about which ones actually matter for this specific system.",
    mistake:"Treating every ambiguity AI surfaces as equally important, without applying real judgment about which ones carry genuine business or technical risk.",
    example:"This directly revisits the internship module's gift-wrap fee requirement — a great real example for practicing AI-assisted requirement analysis.",
    activity:{ type:"promptlab", instructions:"Write a prompt asking AI to identify potential ambiguities in the gift-wrap fee requirement from the internship module.",
      task:"Ask AI to analyze this requirement for ambiguity: 'Customers pick a wrap style at checkout, one flat fee, applies to the whole order.' Request specific edge cases.",
      placeholder:"Write your requirement analysis prompt here...",
      requiredKeywords:["ambiguous","requirement","edge case"],
      minLength:35,
      weakResponse:"This requirement seems clear. No major issues found.",
      strongResponse:"Potential ambiguities in this requirement:\n\n1. What happens to the flat fee if items are added/removed after gift-wrap is selected?\n2. Does the fee apply once per order or could a customer select it multiple times?\n3. Is gift-wrap available for partial orders (e.g., only some items shipped now)?\n4. What happens if gift-wrap is selected but the order is later modified to remove ALL items?\n5. Is there a maximum order size where gift-wrap doesn't apply (e.g., bulk orders)?",
      hint:"Ask specifically for ambiguities or edge cases, not just a general summary of the requirement."
    },
    quiz:[
      {q:"AI-assisted requirement analysis is most valuable for...", opts:["Replacing human judgment about which issues matter","A first list of possible gaps to judge","Guaranteeing all real ambiguities are found","A final list of gaps, so that no review meeting is needed"], correct:1, exp:"Speed on the first pass, human judgment on what actually matters."},
      {q:"Why not treat every AI-surfaced ambiguity as equally important?", opts:["All ambiguities are always equally important","Risk decides which ones matter","The order in the answer already shows which ones matter most","This is irrelevant to requirement analysis"], correct:1, exp:"AI generates candidates; human judgment prioritizes them."},
      {q:"A requirement says \"orders can be gift-wrapped\". Which question should AI help you find?", opts:["Which programming language is used for the order page?","Is wrapping refunded when an order is returned?","How many developers will work on the new feature?","Who had the idea for the feature, and in which meeting?"], correct:1, exp:"Good questions look for cases the text forgot: returns, several items, free orders, limits."}
    ]
  },
  {
    id:"c12", num:12, title:"AI Prompt Lab — Generating Test Scenarios", eyebrow:"Sector: Real Prompt Lab",
    badge:"Scenario Generator",
    story:"The Handler: <b>\u201cScenarios first, detailed cases later. Practice the right level of abstraction.\u201d</b>",
    objectives:["Use AI to generate high-level test scenarios, not detailed cases yet","Understand the distinction between scenarios and test cases","Apply appropriate scope to the prompt"],
    explainHTML:`<p><strong>Test scenarios</strong> are high-level 'what to test' statements (\"verify checkout with an expired coupon\"), distinct from detailed step-by-step test cases (the test design module's distinction). Asking AI for scenarios first, before diving into detailed cases, keeps the initial pass appropriately broad.</p>`,
    tip:"If AI responds with overly detailed step-by-step cases when you asked for scenarios, that's a sign to clarify the abstraction level explicitly in your prompt.",
    mistake:"Asking for 'test scenarios' but actually wanting detailed test cases (or vice versa), leading to a response at the wrong level of detail for your current planning stage.",
    example:"This directly reuses the test design module's scenario-vs-case distinction, now applied to AI-assisted planning.",
    activity:{ type:"promptlab", instructions:"Write a prompt asking for high-level test scenarios (not detailed cases) for NimbusCart's checkout flow.",
      task:"Ask for test scenarios (not detailed test cases) covering NimbusCart's checkout flow, including edge cases.",
      placeholder:"Write your scenario-generation prompt here...",
      requiredKeywords:["scenario","checkout"],
      minLength:30,
      weakResponse:"Test checkout. Test with items. Test without items.",
      strongResponse:"Checkout Test Scenarios:\n\n1. Successful checkout with valid payment\n2. Checkout with an expired/invalid coupon\n3. Checkout when cart becomes empty mid-flow\n4. Checkout with insufficient product stock\n5. Checkout with a session that expires mid-flow\n6. Checkout with gift-wrap fee applied and items later removed\n7. Checkout under a real load-testing scenario (concurrent users)",
      hint:"Ask specifically for high-level scenarios, not detailed step-by-step cases — that distinction matters for the response's scope."
    },
    quiz:[
      {q:"Test scenarios differ from test cases because they're...", opts:["Longer documents that list each step together with its test data","Short statements of what to test","Only used for API testing","Less important than test cases"], correct:1, exp:"This is the test design module's foundational scenario-vs-case distinction."},
      {q:"Why specify 'scenarios, not detailed cases' explicitly in your prompt?", opts:["The tool gives shorter answers to prompts that mention scenarios","You get the level of detail you need now","Detailed cases are always what you want","Scenarios and cases always look identical"], correct:1, exp:"Explicit scope guidance keeps the response at the right abstraction level."},
      {q:"AI returns 30 scenarios for a login form. What do you do next?", opts:["Turn all 30 into detailed cases in the order they came","Remove duplicates and rank them by risk","Ask for 30 more, because a larger list covers more","Send the list to the developers as the finished test plan"], correct:1, exp:"Volume is not coverage. Keep the scenarios that could reveal a real problem and add the ones that are missing."}
    ]
  },
  {
    id:"c13", num:13, title:"AI Prompt Lab — Generating Detailed Test Cases", eyebrow:"Sector: Real Prompt Lab",
    badge:"Test Case Generator",
    story:"The Handler: <b>\u201cNow go one level deeper — real steps, real expected results.\u201d</b>",
    objectives:["Use AI to generate detailed, step-by-step test cases","Request the specific format your team actually uses","Verify AI-generated cases against real, known system behavior"],
    explainHTML:`<p>Once scenarios are identified, detailed test cases need real steps and specific expected results — exactly the format from the test design module. AI can draft this structure quickly, but the specific expected results still need verification against real system behavior.</p>`,
    tip:"When AI generates expected results for a system you can actually test (like NimbusCart), verify at least the most important ones against the real, live behavior — don't just trust the draft.",
    mistake:"Accepting AI-generated expected results without verifying them against the real system's actual behavior, especially for specific status codes or messages.",
    example:"The API module already taught you NimbusCart's real login behavior — perfect for checking whether AI's drafted expected results are actually accurate.",
    activity:{ type:"promptlab", instructions:"Write a prompt asking for a detailed test case with steps and expected results.",
      task:"Ask for one detailed test case (with numbered steps and specific expected results) for testing an expired coupon at checkout.",
      placeholder:"Write your detailed test case prompt here...",
      requiredKeywords:["steps","expected result","coupon"],
      minLength:35,
      weakResponse:"Test expired coupon. Should not work.",
      strongResponse:"Test Case: Checkout with Expired Coupon\n\nPreconditions: Cart has items, an expired coupon code is available\n\nSteps:\n1. Navigate to checkout\n2. Enter the expired coupon code\n3. Click 'Apply Coupon'\n4. Attempt to complete checkout\n\nExpected Results:\n- Step 3: A clear error message appears stating the coupon has expired\n- Step 3: The discount is NOT applied to the order total\n- Step 4: Checkout proceeds normally at full price if the customer continues without the coupon",
      hint:"Request numbered steps AND specific expected results for each meaningful step, not just a one-line description."
    },
    quiz:[
      {q:"A detailed test case, unlike a scenario, should include...", opts:["Only a one-line summary","Numbered steps and specific expected results","No expected results at all","Only the test's title"], correct:1, exp:"This is the structured detail level the test design module established."},
      {q:"Why verify AI-generated expected results against real system behavior when possible?", opts:["It's unnecessary","AI-drafted expected results are a starting point, not guaranteed-accurate without verification","AI always knows your system's exact behavior","Verification only applies to automation, not manual cases"], correct:1, exp:"This connects to the whole module's core verification theme."},
      {q:"AI writes \"expect status 400\" for a wrong password. How do you check that?", opts:["Ask the AI whether it is certain about the status code","Send the request and read the specification","Accept it, because 400 is the usual code for an error","Change the API so that it returns what the test expects"], correct:1, exp:"Expected results come from the product and its specification. Many APIs answer a wrong password with 401."}
    ]
  },
  {
    id:"c14", num:14, title:"AI Prompt Lab — API Tests &amp; SQL Queries", eyebrow:"Sector: Real Prompt Lab",
    badge:"AI-Assisted API/SQL Analyst",
    story:"The Handler: <b>\u201cAI-generated queries and API ideas are fast to get, but a wrong SQL query run against a real database can do real damage. Extra care here.\u201d</b>",
    objectives:["Use AI to draft API test ideas and SQL validation queries","Apply extra scrutiny to AI-generated SQL specifically","Connect to the API and SQL modules' real verification skills"],
    explainHTML:`<p>AI can quickly draft plausible SQL queries and API test ideas — but SQL especially deserves extra scrutiny before running it against any real database, since an incorrect query (especially a mutating one) can cause real damage. The SQL module's safe, isolated SQL Lab habit remains essential here.</p>`,
    tip:"Always review an AI-generated SQL query's WHERE clause carefully before running it — a missing or wrong condition is exactly the kind of subtle error that's easy to miss and costly to run.",
    mistake:"Running an AI-generated SQL query directly against a real, non-isolated database without first reviewing exactly what it does.",
    example:"This directly reuses the SQL module's real, isolated SQL Lab habits — exactly where you'd verify an AI-suggested query safely.",
    activity:{ type:"promptlab", instructions:"Write a prompt asking for both an API test idea and a SQL validation query for verifying a completed order.",
      task:"Ask AI for an API test checking order creation, plus a SQL query to verify the order actually exists in the database.",
      placeholder:"Write your combined API + SQL prompt here...",
      requiredKeywords:["api","sql","order"],
      minLength:35,
      weakResponse:"Test the order API. Check the database has the order.",
      strongResponse:"API Test: POST /api/orders should return 201 with the new order's id, status, and total after a successful checkout.\n\nSQL Validation Query (to run in an isolated lab, not production):\nSELECT * FROM orders WHERE id = <new_order_id>;\n\nThis confirms the order record was actually created with the correct status and total, not just that the API claimed success.",
      hint:"Ask for both: an API-level check AND a SQL query to verify the underlying data — and note that any AI-suggested SQL should be reviewed before running it."
    },
    quiz:[
      {q:"Why does AI-generated SQL deserve extra scrutiny specifically?", opts:["SQL never needs review","An incorrect query, especially a mutating one, can cause real damage to a real database","SQL is always safe to run without review","This applies equally to every kind of AI output with no special case"], correct:1, exp:"The potential for real data damage makes SQL a higher-stakes category to review carefully."},
      {q:"Where should an AI-suggested SQL query be tested first?", opts:["On production, with a LIMIT so that few rows are affected","On a separate test database","Nowhere — never test AI-suggested queries","Only in a code review comment"], correct:1, exp:"Isolated testing avoids real risk while still verifying correctness."},
      {q:"AI suggests DELETE FROM orders WHERE status = 'test'. What do you run first?", opts:["The same DELETE inside a script, so it can be repeated","A SELECT with the same condition","The DELETE on production, in the evening when it is quiet","A backup of the AI conversation, to know who suggested it"], correct:1, exp:"The SELECT shows exactly which rows would disappear, before anything is lost."}
    ]
  },
  {
    id:"c15", num:15, title:"AI Prompt Lab — Selenium &amp; Appium Code", eyebrow:"Sector: Real Prompt Lab",
    badge:"AI-Assisted Automation Reviewer",
    story:"The Handler: <b>\u201cAI-generated automation code looks convincing. Convincing isn't the same as correct — review it like you would a teammate's pull request.\u201d</b>",
    objectives:["Use AI to draft Selenium/Appium code structure","Apply the Selenium and mobile modules' code review discipline to AI-generated code","Recognize common AI code-generation pitfalls"],
    explainHTML:`<p>AI can quickly draft Page Object Model structure, locators, and test method skeletons — but AI-generated automation code commonly contains subtle issues: outdated API syntax, missing waits (Thread.sleep instead of explicit waits), or locators that look plausible but don't match your actual application.</p>`,
    tip:"Review AI-generated automation code with the exact same rigor as a human teammate's pull request — check for the same known pitfalls (Thread.sleep, brittle locators) from the Selenium and mobile modules.",
    mistake:"Copy-pasting AI-generated Selenium/Appium code directly into a real framework without reviewing it for exactly the kind of issues the Selenium and mobile modules already taught you to watch for.",
    example:"The Selenium module's real automation framework used explicit waits throughout — exactly the pattern to check for when reviewing AI-generated test code.",
    activity:{ type:"promptlab", instructions:"Write a prompt asking for a Selenium Page Object method, specifying explicit waits are required.",
      task:"Ask AI to generate a Page Object method for clicking NimbusCart's login button, explicitly requiring an explicit wait, not Thread.sleep.",
      placeholder:"Write your automation code-generation prompt here...",
      requiredKeywords:["explicit wait","selenium","login"],
      minLength:35,
      weakResponse:"public void clickLogin() {\n    Thread.sleep(2000);\n    driver.findElement(By.id(\"login-btn\")).click();\n}",
      strongResponse:"public void clickLogin() {\n    WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));\n    wait.until(ExpectedConditions.elementToBeClickable(By.id(\"login-btn\"))).click();\n}\n\nNote: uses an explicit wait instead of Thread.sleep, matching the Selenium module's real framework pattern. Always verify the locator (By.id(\"login-btn\")) actually matches your application before use.",
      hint:"Explicitly require 'explicit wait, not Thread.sleep' in your prompt — otherwise AI may default to the weaker pattern."
    },
    quiz:[
      {q:"A common AI code-generation pitfall in Selenium tests is...", opts:["Always using explicit waits by default","Using Thread.sleep() to wait","Waiting for a condition before each click on the page","Perfect accuracy every time"], correct:1, exp:"This exact pitfall connects to the Selenium module's waits lesson."},
      {q:"Why review AI-generated automation code with the same rigor as a teammate's pull request?", opts:["It's unnecessary since AI code is always correct","It can contain the same mistakes","It is usually written in an older version of the language","Only human-written code needs review"], correct:1, exp:"The same review discipline applies regardless of who/what wrote the code."},
      {q:"Even syntactically correct AI-generated locators still need...", opts:["No further verification","Verification that they actually match your real application's current elements","Nothing — syntax correctness guarantees they work","Only verification if the code doesn't compile"], correct:1, exp:"Syntax validity doesn't guarantee the locator targets the right real element."}
    ]
  },
  {
    id:"c16", num:16, title:"Debugging &amp; Reviewing AI-Generated Code", eyebrow:"Sector: Review Practice",
    badge:"AI Code Reviewer",
    story:"The Handler: <b>\u201cHere's a real AI-generated snippet with a real bug hiding in it. Find it before it ships.\u201d</b>",
    objectives:["Apply systematic code review to AI-generated automation code","Spot a realistic, subtle AI-generated bug","Practice the debugging discipline from the Selenium module"],
    explainHTML:`<p>AI-generated code needs the same debugging discipline as any code — read it carefully, don't assume correctness, and check each line against what it's actually supposed to do.</p>
    <div class="example-box"><span class="tag">AI-generated snippet under review</span><code style="display:block; white-space:pre; font-size:13px; margin-top:6px;">public void addToCart(String productId) {
    driver.findElement(By.cssSelector(".add-to-cart-btn")).click();
    // Note: clicks the FIRST matching button, not the one for productId
}</code></div>`,
    tip:"A method that ignores its own parameter (like productId here, never actually used to target a specific product) is a subtle but real bug worth catching in review.",
    mistake:"Reviewing AI-generated code only for syntax correctness, missing logical bugs like an unused parameter that silently breaks the method's actual intended behavior.",
    example:"This exact 'ignored parameter' pattern is a realistic AI code-generation mistake — plausible-looking code that doesn't actually do what its signature promises.",
    activity:{ type:"decision", instructions:"Identify the real bug in the AI-generated snippet above.",
      scenario:"The addToCart(String productId) method above always clicks the FIRST '.add-to-cart-btn' element on the page, completely ignoring the productId parameter. What's the correct assessment?",
      options:[
        {label:"This is fine — the method name suggests it works correctly", correct:false, feedback:"Incorrect — a method's name is not proof of its actual behavior; the code ignores its own parameter entirely."},
        {label:"This is a real bug — the method never actually uses productId, so it will always add the wrong product except when the target happens to be first on the page", correct:true, feedback:"Correct — this is exactly the kind of subtle, easy-to-miss logical bug that code review is meant to catch."},
        {label:"This is fine as long as the code compiles without errors", correct:false, feedback:"Incorrect — compiling successfully only confirms syntax validity, not correct logical behavior."}
      ]},
    quiz:[
      {q:"The bug in this chapter's example snippet is that it...", opts:["Clicks the right button but does not wait for the cart","Always clicks the first matching button", "Uses too many explicit waits","Has a typo in the method name"], correct:1, exp:"The parameter is declared but never actually used to target the right element."},
      {q:"Why is 'it compiles successfully' insufficient proof of correctness?", opts:["It's actually sufficient proof","Compiling only confirms syntax validity, not correct logical behavior","Compilation errors are the only kind of bug that matters","This is irrelevant to code review"], correct:1, exp:"Logical bugs can exist in perfectly compilable code."},
      {q:"AI-written code passes its test. What should a reviewer still ask?", opts:["Was the code written by the newest version of the model?","Would the test fail if the code were wrong?","Is the code longer than what a person would write?","Did the AI also write a comment for each line of the code?"], correct:1, exp:"A test that cannot fail proves nothing. Break the code on purpose and watch the test turn red."}
    ]
  },
  {
    id:"c17", num:17, title:"Improving AI-Generated Bug Reports &amp; Documentation", eyebrow:"Sector: Review Practice",
    badge:"AI Content Improver",
    story:"The Handler: <b>\u201cAI can draft a bug report fast. Whether it's actually GOOD is a separate question — one only you can answer.\u201d</b>",
    objectives:["Evaluate AI-generated bug report quality against the bug reporting module's standards","Identify what's missing from a weak AI draft","Select the strongest improved version"],
    explainHTML:`<p>An AI-generated bug report draft might be well-formatted but still miss real substance — vague steps, no expected-vs-actual distinction, no severity/priority. The bug reporting module's standards apply exactly the same way to AI-assisted drafts as to any other report.</p>`,
    tip:"Run any AI-generated bug report through the same checklist you'd use for a human-written one — clear steps, expected vs actual, severity, priority — AI drafts aren't exempt from these standards.",
    mistake:"Accepting an AI-generated bug report's polished formatting as a substitute for actually checking whether the real substance (clear steps, expected vs actual) is present.",
    example:"This directly reuses the bug reporting module's quality standards, now applied to evaluating an AI-assisted first draft.",
    activity:{ type:"decision", instructions:"Decide which version of this AI-assisted bug report is actually ready to submit.",
      scenario:"Comparing three AI-drafted versions of the same bug report, which one meets the bug reporting module's real quality standard?",
      options:[
        {label:"\"Checkout is broken sometimes. Please fix.\"", correct:false, feedback:"No real steps, no expected vs actual, no severity/priority — not close to submission-ready despite being brief."},
        {label:"\"Steps: 1) Add item to cart 2) Apply expired coupon 3) Click checkout. Expected: error message shown, discount not applied. Actual: discount is incorrectly applied despite the coupon being expired. Severity: Medium (incorrect pricing, not a crash). Priority: High (affects real revenue).\"", correct:true, feedback:"Correct — clear steps, explicit expected vs actual, and defensible severity/priority — this meets the bug reporting module's real standard."},
        {label:"\"This is definitely a critical, must-fix-immediately bug that will destroy the company.\"", correct:false, feedback:"Overly dramatic with no actual steps, evidence, or defensible severity reasoning — not a professional, submission-ready report."}
      ]},
    quiz:[
      {q:"An AI-generated bug report should be evaluated against...", opts:["No particular standard, since AI drafted it","The same standard as any other report","A lower standard than human-written reports","A stricter standard, because AI reports are longer than others"], correct:1, exp:"AI-assisted drafts don't get an exemption from real quality standards."},
      {q:"Polished formatting in an AI draft is...", opts:["Proof the report is complete and correct","No proof that the content is right","A good reason to skip the review and send it to the developer","Always a sign of a low-quality report"], correct:1, exp:"Formatting and substance are genuinely separate qualities to check."},
      {q:"A defensible severity/priority assessment requires...", opts:["The label that the AI chose, together with the date","Reasons based on real impact","Always labeling everything Critical","Skipping severity/priority entirely"], correct:1, exp:"This connects directly to the bug reporting module's severity/priority framework."}
    ]
  },
  {
    id:"c18", num:18, title:"AI Prompt Lab — Risk Analysis with AI", eyebrow:"Sector: Real Prompt Lab",
    badge:"AI-Assisted Risk Analyst",
    story:"The Handler: <b>\u201cRelease week. Leadership wants a fast risk read. AI can help you move quickly — if you prompt it right.\u201d</b>",
    objectives:["Use AI to assist with structured risk analysis","Apply chain-of-thought prompting to a real risk scenario","Combine AI speed with real QA judgment on the final call"],
    explainHTML:`<p>Risk analysis benefits from combining chain-of-thought prompting (Chapter 9) with role prompting (Chapter 10) — asking AI to reason step by step, as an experienced QA risk analyst, through likelihood and impact for a real release scenario.</p>`,
    tip:"For a genuinely high-stakes decision like a release risk assessment, use AI to accelerate your OWN reasoning process, but make sure the final judgment call remains clearly yours, grounded in real evidence.",
    mistake:"Delegating a genuinely high-stakes release risk decision entirely to AI's output, without applying your own final, evidence-based judgment.",
    example:"This connects to the internship module's real release-decision discipline — AI can help structure the analysis, but the final call remains a human QA judgment.",
    activity:{ type:"promptlab", instructions:"Write a chain-of-thought, role-based prompt asking for a structured risk analysis of releasing gift-wrap with one known non-critical issue.",
      task:"Ask AI, acting as a senior QA risk analyst, to reason step by step through the risk of releasing with one known non-critical security finding.",
      placeholder:"Write your risk analysis prompt here...",
      requiredKeywords:["risk","step by step"],
      minLength:35,
      weakResponse:"This is probably fine to release.",
      strongResponse:"As a senior QA risk analyst, reasoning step by step:\n\n1. Likelihood of the known issue being exploited: Low (requires specific conditions, no active exploit).\n2. Impact if it did occur: Low-Medium (missing header, not a data breach vector on its own).\n3. Mitigating factors: Issue is tracked, fix scheduled for next cycle, no other blocking findings.\n4. Business context: Release timing is time-sensitive (marketing push).\n\nConclusion: Acceptable risk to proceed with release, provided the finding remains tracked and transparently communicated — not silently ignored.",
      hint:"Combine role prompting (senior QA risk analyst) with chain-of-thought (\"reasoning step by step\") for the strongest structured analysis."
    },
    quiz:[
      {q:"This chapter combines which two earlier prompting techniques?", opts:["Few-shot and zero-shot","Chain-of-thought and role prompting","Only role prompting","Few-shot prompting and asking for a shorter answer"], correct:1, exp:"Both Chapter 9 and Chapter 10's techniques combine well for structured analysis."},
      {q:"For a high-stakes release risk decision, AI should be used to...", opts:["Decide when the team cannot agree before the deadline","Support your reasoning, not decide", "Replace the need for real evidence","Avoid human involvement entirely"], correct:1, exp:"AI assists the process; human judgment makes the final call."},
      {q:"The AI recommends \"ship it\" and you see an open payment defect. What do you do?", opts:["Ship, because the AI has looked at more data than you","Decide from the evidence and explain why","Ask a second AI, and follow the answer they agree on","Remove the defect from the prompt and ask the question again"], correct:1, exp:"You answer for the release. The recommendation is one input, and an open payment defect outweighs it."}
    ]
  },
  {
    id:"c19", num:19, title:"Responsible AI Usage &amp; Privacy", eyebrow:"Sector: Professional Practice",
    badge:"Responsible AI Practitioner",
    story:"The Handler: <b>\u201cWhat you paste into an AI tool matters. Some things never belong there.\u201d</b>",
    objectives:["Recognize what information is safe vs unsafe to share with AI tools","Understand confidentiality risk in AI-assisted work","Apply this to realistic real-world scenarios"],
    explainHTML:`<p>Real customer data, credentials, proprietary source code, and confidential business information generally should NOT be pasted into external AI tools without explicit organizational approval and appropriate data handling agreements. Generic, anonymized, or already-public information is typically safe to share for assistance.</p>`,
    tip:"When in doubt about whether something is safe to share with an AI tool, treat it the same way you'd treat sharing it with an outside vendor — if that would need approval, so does this.",
    mistake:"Pasting real customer data, API keys, or proprietary code directly into an external AI tool without considering the real confidentiality and data-handling implications.",
    example:"Asking AI 'how should I structure a test case for a login field' is safe; pasting a real customer's actual email and password from production data is not.",
    activity:{ type:"sorting", instructions:"Sort each scenario into Safe to Share or Not Safe to Share with an external AI tool.",
      buckets:["Safe to Share","Not Safe to Share"],
      items:[
        {label:"A generic question about Selenium wait strategies", bucket:0},
        {label:"A real customer's actual email and password from production data", bucket:1},
        {label:"An anonymized example requirement with no real business details", bucket:0},
        {label:"Your company's actual API signing secret or private key", bucket:1},
        {label:"A general question about HTTP status code meanings", bucket:0},
        {label:"Proprietary, unreleased source code from a confidential internal project", bucket:1}
      ]},
    quiz:[
      {q:"Real customer data should generally...", opts:["Always be freely shared with any AI tool","Stay out of external AI tools without approval", "Only be shared if it's a small amount","Be shared only after the names have been replaced by initials"], correct:1, exp:"Customer data confidentiality doesn't relax for AI tool convenience."},
      {q:"A generic, anonymized question about Selenium wait strategies is...", opts:["Never safe to ask any AI tool","Generally safe, since it contains no confidential or identifying information","Only safe with special approval","Identical in risk to pasting real credentials"], correct:1, exp:"Generic technical questions with no confidential content are typically low-risk."},
      {q:"A useful mental test for AI-sharing safety is...", opts:["Would the tool give me a better answer if I shared this?","Would I need approval to send this to a vendor?", "Always share everything for maximum AI usefulness","Never share anything, ever, under any circumstances"], correct:1, exp:"This is a practical, transferable heuristic for real workplace judgment."}
    ]
  },
  {
    id:"c20", num:20, title:"Mini Company Simulation — AI-Assisted Test Strategy", eyebrow:"Sector: Applied Practice",
    badge:"AI Strategy Practitioner",
    story:"The Handler: <b>\u201cOne more practice run before your Final Boss. Put the whole AI-assisted workflow together.\u201d</b>",
    objectives:["Sequence a complete AI-assisted QA workflow","Connect every concept from this module into one coherent process","Prepare for the Final Boss AI QA Engineer assessment"],
    explainHTML:`<p>The complete AI-assisted QA workflow: <strong>craft a specific, well-structured prompt \u2192 generate a first-pass AI output \u2192 critically review for accuracy and completeness \u2192 verify specific/checkable claims against real sources \u2192 refine and correct \u2192 apply real domain judgment \u2192 finalize and use</strong>.</p>`,
    tip:"This sequence is your anchor for every future AI-assisted QA task — craft, generate, review, verify, refine, judge, finalize.",
    mistake:"Skipping straight from 'generate' to 'use,' bypassing the critical review and verification steps that make AI assistance actually safe and professional.",
    example:"Every promptlab chapter in this module followed exactly this sequence, whether you noticed it explicitly or not.",
    activity:{ type:"order", instructions:"Arrange the complete AI-assisted QA workflow in the correct order.",
      items:["Craft a specific, well-structured prompt","Generate a first-pass AI output","Critically review for accuracy and completeness","Verify specific, checkable claims against real sources","Refine the prompt or correct the output as needed","Apply real domain judgment to the final result","Finalize and use the result professionally"]},
    quiz:[
      {q:"What comes immediately after generating a first-pass AI output?", opts:["Immediately using it as final","Critically reviewing it for accuracy and completeness","Deleting it and starting over every time","Nothing further is needed"], correct:1, exp:"Review always follows generation, before any use."},
      {q:"Why does 'verify specific, checkable claims' appear as its own distinct step?", opts:["It's the same as general review","Exact claims need a check against a source","Exact claims are the ones that a reviewer finds hardest to read","Only applies to code generation"], correct:1, exp:"This connects to the whole module's hallucination-awareness lesson."},
      {q:"Skipping from 'generate' straight to 'use' risks...", opts:["Getting a longer answer than the one you really needed","Using mistakes a review would have caught","Only affects casual, low-stakes work","Making the process faster with no real downside"], correct:1, exp:"The skipped steps are exactly what make AI assistance professionally safe."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"decision", label:"Stage 1 — Analyze the New Requirement",
    intro:"A new feature is delivered: 'Customers can save favorite items for later.' Decide the correct first move.",
    cfg:{ scenario:"Before generating any AI-assisted test assets, what should you do first?",
      options:[
        {label:"Immediately ask AI to generate a full test plan with no further analysis", correct:false, feedback:"Incorrect — jumping straight to generation skips identifying real requirement ambiguities first."},
        {label:"Use AI to help identify potential ambiguities in the requirement, then apply your own judgment about which ones genuinely matter", correct:true, feedback:"Correct — this is the AI-assisted requirement analysis workflow from earlier in this module."},
        {label:"Skip requirement analysis entirely since AI will handle everything downstream", correct:false, feedback:"Incorrect — this undermines the whole verification discipline this module teaches."}
      ]}},
  { key:"promptlab", label:"Stage 2 — Generate Test Scenarios",
    intro:"Write a well-structured prompt for test scenarios covering the new 'save for later' feature.",
    cfg:{ task:"Ask for high-level test scenarios covering the 'save for later' feature, including edge cases.",
      placeholder:"Write your scenario-generation prompt here...",
      requiredKeywords:["scenario","save"],
      minLength:30,
      weakResponse:"Test saving items. Test removing items.",
      strongResponse:"Save-for-Later Test Scenarios:\n1. Save an in-stock item for later\n2. Save an item that later goes out of stock\n3. Move a saved item back to the active cart\n4. Save the same item twice\n5. Save an item as a guest, then log in — verify it's preserved",
      hint:"Ask specifically for scenarios (not detailed cases), and mention edge cases explicitly."
    }},
  { key:"decision", label:"Stage 3 — Spot the Hallucination",
    intro:"AI claims: \"Saved items are stored in a new 'favorites' table with a foreign key to users, and the API returns them via GET /api/saved-items with a 200 status.\" You haven't verified this table or endpoint exist yet.",
    cfg:{ scenario:"What's the correct response to this specific, checkable AI claim about your real system?",
      options:[
        {label:"Accept it as accurate since it sounds technically plausible", correct:false, feedback:"Incorrect — plausible-sounding specific technical claims are exactly what need verification, not automatic trust."},
        {label:"Verify the claim directly — check whether this table and endpoint actually exist in the real codebase/database before relying on it", correct:true, feedback:"Correct — specific, checkable claims always deserve direct verification, exactly this module's core lesson."},
        {label:"Reject the claim outright without checking, assuming AI is always wrong", correct:false, feedback:"Incorrect — the claim might be accurate; the correct response is verification, not blind rejection either."}
      ]}},
  { key:"promptlab", label:"Stage 4 — Generate Automation Code",
    intro:"Write a prompt for Selenium automation code, explicitly requiring explicit waits.",
    cfg:{ task:"Ask for a Selenium method to click a 'Save for Later' button, explicitly requiring an explicit wait.",
      placeholder:"Write your automation code-generation prompt here...",
      requiredKeywords:["explicit wait","selenium"],
      minLength:30,
      weakResponse:"driver.findElement(By.id(\"save-btn\")).click();",
      strongResponse:"WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));\nwait.until(ExpectedConditions.elementToBeClickable(By.id(\"save-for-later-btn\"))).click();\n\nNote: verify the actual locator id matches your real application before use.",
      hint:"Explicitly require 'explicit wait' in your prompt to avoid a Thread.sleep default."
    }},
  { key:"decision", label:"Stage 5 — Improve a Weak Bug Report",
    intro:"AI drafted: \"Save for later is broken. Fix it.\" Decide the correct next step.",
    cfg:{ scenario:"This AI-drafted bug report is clearly too weak to submit. What's the correct fix?",
      options:[
        {label:"Submit it as-is since AI generated it", correct:false, feedback:"Incorrect — AI-generated reports don't get an exemption from the bug reporting module's real quality standards."},
        {label:"Rewrite it with clear steps, expected vs actual results, and a defensible severity/priority, using AI's draft only as a rough starting point", correct:true, feedback:"Correct — this is exactly the review-and-improve discipline this whole module teaches."},
        {label:"Discard AI assistance entirely for bug reports going forward", correct:false, feedback:"Incorrect — this overreacts to one weak draft instead of applying proper review and refinement."}
      ]}},
  { key:"decision", label:"Stage 6 — Protect Confidential Information",
    intro:"A teammate wants to paste real customer order data into an external AI tool to 'get better test case suggestions.'",
    cfg:{ scenario:"What's the correct response to this request?",
      options:[
        {label:"Approve it — more real data always produces better AI suggestions", correct:false, feedback:"Incorrect — real customer data is exactly the kind of confidential information that shouldn't be pasted into external AI tools without proper approval."},
        {label:"Decline, and suggest using anonymized or synthetic example data instead, which is typically safe to share for the same kind of assistance", correct:true, feedback:"Correct — this protects confidentiality while still capturing real AI assistance value."},
        {label:"Approve it as long as only a small amount of data is shared", correct:false, feedback:"Incorrect — the amount of data doesn't change whether it's confidential customer information."}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Present the AI-Assisted QA Strategy",
    intro:"Present your final AI-assisted QA strategy for the 'save for later' feature to the team.",
    cfg:{
      scenario:"You used AI to assist with requirement analysis, test scenario generation, and automation code drafting for 'save for later' — reviewing and verifying every output before use.",
      fields:[
        {key:"title", label:"Strategy Title",
          options:[
            {text:"AI helped with testing", tier:"weak", feedback:"Too vague — doesn't convey what was actually done or verified."},
            {text:"AI-assisted test strategy", tier:"ok", feedback:"Better, but doesn't convey the review discipline applied."},
            {text:"Save-for-Later: AI-Accelerated Test Strategy, Fully Reviewed and Verified", tier:"best", feedback:"Specific and states both the acceleration AND the verification discipline applied."}
          ]},
        {key:"approach", label:"Approach Summary",
          options:[
            {text:"Used AI for everything", tier:"weak", feedback:"No detail on the actual review discipline applied — this undersells the real professional work."},
            {text:"Used AI to draft scenarios and code, then reviewed them", tier:"ok", feedback:"Better, but missing the specific verification steps (checking claims, catching a hallucination)."},
            {text:"Used AI to accelerate requirement analysis, scenario generation, and automation code drafting; critically reviewed every output, verified a specific technical claim before trusting it, and caught a weak bug report draft before it was submitted", tier:"best", feedback:"Complete, specific, and demonstrates the real professional discipline behind the acceleration."}
          ]},
        {key:"principle", label:"Guiding Principle Statement",
          options:[
            {text:"AI does the work now", tier:"weak", feedback:"This misrepresents AI's actual role and undermines the module's core lesson."},
            {text:"AI helps sometimes", tier:"ok", feedback:"Too vague to be a real guiding principle for the team."},
            {text:"AI accelerates QA work, but every output is reviewed, verified, and refined with real domain judgment before use — AI supports our expertise, it doesn't replace it", tier:"best", feedback:"This is the exact professional principle this entire module was built to teach."}
          ]}
      ]
    }}
];

return {
  lead: "Your fifteenth assignment. Learn prompt engineering and AI-assisted testing — using every real skill built across this entire course to critically evaluate what AI gives you back.",
  brief: "by the end of this module you'll understand how LLMs work at a high level, be able to write effective prompts using real techniques (structure, few-shot, chain-of-thought, role prompting), and — most importantly — critically review, verify, and improve AI-generated QA content rather than trusting it blindly.",
  outcomes: ["20 hands-on chapters, including a real prompt-writing lab across many QA use cases","A hallucination-detection exercise grounded in NimbusCart's actual real behavior","A Final Boss assessment: the complete AI-assisted QA workflow, start to finish"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart — AI-Enabled QA Engineer Assessment", stages: BOSS_STAGES,
    debrief: "You analyzed a real requirement with AI assistance, generated test scenarios and automation code through well-structured prompts, caught a real hallucinated technical claim before trusting it, improved a weak AI-drafted bug report, protected confidential customer data, and presented a complete AI-assisted QA strategy grounded in real verification discipline — the complete job of an AI-Enabled QA Engineer." }
};
});
