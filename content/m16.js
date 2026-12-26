/* Case File 16. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m16", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Accessibility", eyebrow:"Sector: Accessibility Foundations",
    badge:"Accessibility Recruit",
    story:"The Handler opens Case File 16. <b>\u201cA feature that works perfectly for most people, but locks out someone using a screen reader, is still broken, recruit.\u201d</b>",
    objectives:["Define accessibility testing as a QA discipline","Understand accessibility as a quality attribute, not an optional extra","Recognize accessibility's real, direct user impact"],
    explainHTML:`<p><strong>Accessibility testing</strong> verifies that an application can genuinely be used by people with disabilities — visual, auditory, motor, and cognitive. It's a real quality attribute, exactly like performance or security, not a nice-to-have layered on afterward.</p>`,
    tip:"Treat an accessibility defect with the same seriousness as any other functional defect — for the affected user, an inaccessible feature is just as broken as a crashing one.",
    mistake:"Treating accessibility as a final, optional polish step instead of a real quality requirement considered throughout development and testing.",
    example:"A checkout button that works perfectly with a mouse but can't be reached by keyboard is completely unusable for someone who can't use a mouse — a real, serious defect.",
    activity:{ type:"decision", instructions:"Decide the correct framing for accessibility testing.",
      scenario:"A teammate says 'accessibility is a nice-to-have if we have extra time at the end of the sprint.' Is this the right framing?",
      options:[
        {label:"Yes — accessibility is optional polish, not a core requirement", correct:false, feedback:"Incorrect — for affected users, an inaccessible feature is completely unusable, exactly like a functional bug."},
        {label:"No — accessibility is a real quality attribute, exactly like performance or security, that deserves consideration throughout the process", correct:true, feedback:"Correct — accessibility defects have real, serious impact and deserve the same priority as other quality attributes."},
        {label:"No — accessibility should only be tested for government or highly regulated products", correct:false, feedback:"Incorrect — accessibility matters for any real product with real users, not only regulated industries."}
      ]},
    quiz:[
      {q:"Accessibility testing verifies...", opts:["Only visual design quality","That an application can genuinely be used by people with disabilities","Only performance under load","Only security controls"], correct:1, exp:"Accessibility testing is about genuine usability for people with disabilities."},
      {q:"Why treat an accessibility defect with the same seriousness as a functional bug?", opts:["It's not actually serious","For the affected user, an inaccessible feature is just as broken as a crashing one","Accessibility bugs are always cosmetic","Only some users' experience matters"], correct:1, exp:"Real impact on real users doesn't diminish because fewer people are affected."},
      {q:"A checkout button unreachable by keyboard is an example of...", opts:["A minor cosmetic issue","A real, serious accessibility defect making the feature completely unusable for some users","Expected, acceptable behavior","Something outside QA's scope"], correct:1, exp:"This is a genuine, serious usability failure for keyboard-dependent users."}
    ]
  },
  {
    id:"c2", num:2, title:"Why Accessibility Matters", eyebrow:"Sector: Accessibility Foundations",
    badge:"Impact Analyst",
    story:"The Handler: <b>\u201cThis isn't charity, recruit. It's real users, real legal exposure, and genuinely better design for everyone.\u201d</b>",
    objectives:["Connect accessibility to real user impact, legal exposure, and business value","Understand the 'curb-cut effect' — accessible design benefiting everyone","Recognize accessibility as good design, not a special case"],
    explainHTML:`<p>Accessibility matters for real, concrete reasons: a significant percentage of real users have some form of disability, legal frameworks (like the ADA) create genuine compliance obligations, and — the <strong>curb-cut effect</strong> — accessible design often benefits everyone, not just disabled users (captions help in noisy environments; good contrast helps everyone in bright sunlight).</p>`,
    tip:"When advocating for accessibility work, the curb-cut effect is a powerful, concrete argument — accessible design frequently improves the experience for every user, not only disabled ones.",
    mistake:"Treating accessibility as benefiting only a small, separate group of users, missing how often accessible design improves the experience broadly.",
    example:"Video captions were designed for deaf users but are now used constantly by everyone watching video in a quiet office or noisy environment.",
    activity:{ type:"matching", instructions:"Click a reason accessibility matters, then click its correct explanation.",
      pairs:[
        {term:"Real user impact", def:"A significant percentage of real users have some form of disability"},
        {term:"Legal exposure", def:"Frameworks like the ADA create genuine compliance obligations"},
        {term:"Curb-cut effect", def:"Accessible design often benefits everyone, not just disabled users"},
        {term:"Captions example", def:"Designed for deaf users, now used constantly by everyone in quiet or noisy settings"}
      ]},
    quiz:[
      {q:"The 'curb-cut effect' refers to...", opts:["A visual design flaw","Accessible design frequently benefiting everyone, not just disabled users","A legal penalty for non-compliance","A type of screen reader"], correct:1, exp:"Accessible design often improves the experience broadly."},
      {q:"Video captions were originally designed for...", opts:["General entertainment only","Deaf users, though now used broadly by everyone","Search engine optimization","Legal compliance only"], correct:1, exp:"This is a classic curb-cut effect example."},
      {q:"Why does legal exposure matter for accessibility?", opts:["It's irrelevant to QA work","Frameworks like the ADA create real compliance obligations with real consequences","Legal frameworks never apply to software","Only government software has legal exposure"], correct:1, exp:"Real legal frameworks create genuine business risk for inaccessible products."}
    ]
  },
  {
    id:"c3", num:3, title:"Inclusive Design &amp; Disability Categories", eyebrow:"Sector: Accessibility Foundations",
    badge:"Inclusive Design Analyst",
    story:"The Handler: <b>\u201cDisability isn't one thing. Learn the real categories, including the ones that are temporary or situational.\u201d</b>",
    objectives:["Understand inclusive design as designing for the full range of human ability","Recognize major disability categories relevant to software","Understand temporary and situational disabilities"],
    explainHTML:`<p><strong>Inclusive design</strong> considers the full range of human ability from the start. Major categories: <strong>visual</strong> (blindness, low vision, color blindness), <strong>auditory</strong> (deafness, hard of hearing), <strong>motor</strong> (limited fine motor control, no mouse use), <strong>cognitive</strong> (memory, attention, reading difficulties). Critically, disabilities can also be <strong>temporary</strong> (a broken arm) or <strong>situational</strong> (holding a baby, bright sunlight glare) — accessible design helps in all these cases.</p>`,
    tip:"Situational disabilities (like using a phone in bright sunlight, or with one hand while holding something) mean accessible design benefits far more real moments than a narrow view of 'disability' might suggest.",
    mistake:"Considering only permanent, visible disabilities, missing the much broader real-world set of temporary and situational accessibility needs.",
    example:"Someone with a temporarily broken arm needs the exact same keyboard/single-hand accessibility support as someone with a permanent motor disability.",
    activity:{ type:"matching", instructions:"Click a disability category, then click a real example.",
      pairs:[
        {term:"Visual", def:"Blindness, low vision, or color blindness"},
        {term:"Motor", def:"Limited fine motor control, or inability to use a mouse"},
        {term:"Temporary disability", def:"A broken arm, affecting motor ability for a limited time"},
        {term:"Situational disability", def:"Using a phone one-handed while holding a baby, or in bright sunlight glare"}
      ]},
    quiz:[
      {q:"Inclusive design means...", opts:["Designing only for a narrow 'average' user","Considering the full range of human ability from the start","Designing exclusively for permanent disabilities","Ignoring disability entirely"], correct:1, exp:"Inclusive design broadly considers real human diversity in ability."},
      {q:"A situational disability example is...", opts:["A permanent visual impairment only","Using a phone one-handed while holding something, temporarily limiting motor ability","Only affects people with diagnosed conditions","Irrelevant to accessible design"], correct:1, exp:"Situational limitations are real, temporary accessibility needs everyone experiences."},
      {q:"Why consider temporary disabilities alongside permanent ones?", opts:["Temporary disabilities don't have real accessibility needs","The same accessible design (e.g., keyboard support) helps both temporary and permanent motor limitations", "Only permanent disabilities matter for testing","Temporary disabilities are too rare to matter"], correct:1, exp:"Good accessible design serves both temporary and permanent needs identically."}
    ]
  },
  {
    id:"c4", num:4, title:"WCAG 2.2 &amp; Compliance Levels", eyebrow:"Sector: Accessibility Foundations",
    badge:"WCAG Analyst",
    story:"The Handler: <b>\u201cWCAG is the industry's real, shared standard. Learn its structure before you start auditing against it.\u201d</b>",
    objectives:["Understand WCAG as the Web Content Accessibility Guidelines standard","Recognize the three compliance levels: A, AA, AAA","Understand which level most real organizations target"],
    explainHTML:`<p><strong>WCAG 2.2</strong> (Web Content Accessibility Guidelines) is the internationally recognized accessibility standard, organized into testable success criteria at three levels: <strong>A</strong> (minimum), <strong>AA</strong> (the level most real organizations target, including most legal requirements), and <strong>AAA</strong> (the highest, often not fully achievable for all content types).</p>`,
    tip:"When a client or government contract requires 'WCAG compliance' without specifying a level, AA is the safe, standard assumption — it's what Case File 16's own Final Boss mission will require.",
    mistake:"Assuming AAA is always the correct target — it's the highest level, but genuinely not achievable for all content, and most real compliance requirements target AA specifically.",
    example:"NimbusCart's government customer in this case file's Final Boss mission requires WCAG 2.2 AA compliance specifically — the real, standard target level.",
    activity:{ type:"matching", instructions:"Click a WCAG level, then click its correct description.",
      pairs:[
        {term:"Level A", def:"The minimum level of conformance"},
        {term:"Level AA", def:"The level most real organizations and legal requirements target"},
        {term:"Level AAA", def:"The highest level, often not fully achievable for all content types"},
        {term:"WCAG 2.2", def:"The internationally recognized Web Content Accessibility Guidelines standard"}
      ]},
    quiz:[
      {q:"WCAG stands for...", opts:["Web Compliance Auditing Group","Web Content Accessibility Guidelines","World Certified Accessibility Grade","None of these"], correct:1, exp:"WCAG is the Web Content Accessibility Guidelines."},
      {q:"Which level do most real organizations and legal requirements target?", opts:["Level A only","Level AA","Level AAA","No specific level"], correct:1, exp:"AA is the standard real-world target level."},
      {q:"Why isn't AAA always the correct target?", opts:["AAA is always achievable and always the right choice","AAA genuinely isn't achievable for all content types, and most requirements target AA specifically","AAA doesn't actually exist","Level doesn't matter at all"], correct:1, exp:"AAA is the highest level but has known, real limitations in universal applicability."}
    ]
  },
  {
    id:"c5", num:5, title:"POUR Principles", eyebrow:"Sector: Accessibility Foundations",
    badge:"POUR Analyst",
    story:"The Handler: <b>\u201cFour letters organize the entire WCAG standard. Learn them, and you can reason about almost any accessibility issue.\u201d</b>",
    objectives:["Understand the POUR principles: Perceivable, Operable, Understandable, Robust","Connect each principle to a real testing concern","Apply POUR as a mental framework for accessibility issues"],
    explainHTML:`<p><strong>POUR</strong>: <strong>Perceivable</strong> — information must be presentable in ways all users can perceive (alt text, captions, contrast). <strong>Operable</strong> — interface components must be usable (keyboard access, enough time). <strong>Understandable</strong> — content and operation must be clear (readable text, predictable behavior). <strong>Robust</strong> — content must work reliably across assistive technologies.</p>`,
    tip:"When evaluating any accessibility concern, ask which POUR principle it violates — this instantly clarifies the real nature of the issue and which fix category applies.",
    mistake:"Treating 'accessibility' as one vague, undifferentiated concern instead of recognizing the four distinct principles actually at stake.",
    example:"Missing alt text violates Perceivable; a keyboard trap violates Operable; confusing error messages violate Understandable; broken ARIA violates Robust.",
    activity:{ type:"diagram", instructions:"Click through each POUR principle to see a real example.",
      nodes:[
        {label:"Perceivable", detail:"Information must be presentable in ways all users can perceive — e.g., missing alt text violates this."},
        {label:"Operable", detail:"Interface components must be usable — e.g., a keyboard trap violates this."},
        {label:"Understandable", detail:"Content and operation must be clear — e.g., confusing error messages violate this."},
        {label:"Robust", detail:"Content must work reliably across assistive technologies — e.g., broken ARIA violates this."}
      ]},
    quiz:[
      {q:"POUR stands for...", opts:["Perceivable, Operable, Understandable, Robust","Portable, Open, Usable, Reliable","Public, Official, Universal, Required","None of these"], correct:0, exp:"POUR organizes WCAG's core principles."},
      {q:"A keyboard trap (can't tab out of an element) violates which principle?", opts:["Perceivable","Operable","Understandable","Robust"], correct:1, exp:"Keyboard operability is a core Operable concern."},
      {q:"Why is POUR a useful mental framework?", opts:["It's not useful in practice","It clarifies the real nature of any accessibility issue and which fix category applies","POUR only applies to visual issues","POUR replaces the need for WCAG entirely"], correct:1, exp:"POUR helps categorize and reason about accessibility concerns systematically."}
    ]
  },
  {
    id:"c6", num:6, title:"Real Accessibility Lab — Missing Alt Text &amp; Labels", eyebrow:"Sector: Real A11y Lab",
    badge:"Label Auditor",
    story:"The Handler: <b>\u201cEnough theory. This is a real, live rendered fragment of NimbusCart's search bar. Scan it for real.\u201d</b>",
    objectives:["Run a real accessibility scan against a genuinely rendered DOM fixture","Identify missing alt text and unlabeled form fields","Understand why these are Perceivable violations"],
    explainHTML:`<p>This lab's \"test surface\" below is a real, live HTML fragment actually rendered on this page — not simulated data. The scan reads its REAL DOM: checking every <code>&lt;img&gt;</code> for a real <code>alt</code> attribute, and every input for a real, properly associated <code>&lt;label&gt;</code>.</p>`,
    tip:"An empty alt=\"\" is actually correct for purely decorative images — the real problem is a MISSING alt attribute entirely, which this scan specifically detects.",
    mistake:"Assuming any image without visible caption text is fine — screen reader users rely entirely on the alt attribute, which has no visual presence to notice by looking at the page.",
    example:"A product thumbnail with no alt attribute is effectively invisible to a screen reader user — they'd hear nothing describing what the image shows.",
    activity:{ type:"a11ylab", instructions:"Run a real accessibility scan against the live search bar fixture below.",
      task:"Click Run Accessibility Scan to check the real fixture for missing alt text and unlabeled fields.",
      surfaceHTML:`<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='%23dfe5ea'/%3E%3Cpath d='M18 34v-8a12 12 0 0 1 24 0v8' fill='none' stroke='%2316181d' stroke-width='4'/%3E%3Crect x='13' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3Crect x='38' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3C/svg%3E" width="60" height="60" class="a11y-fixture-img" style="border-radius:6px;">
        <label style="display:inline-block; margin-top:8px;">Search</label>
        <input type="text" id="a11y-search-input" placeholder="Search products...">
        <button type="button" style="background:#2a5c46; color:#fff;">Go</button>`,
      checks:[
        {label:"Every image has a real, non-empty alt attribute", run:(el)=>{
          const imgs = el.querySelectorAll("img");
          const bad = [...imgs].filter(img=>!img.hasAttribute("alt") || img.getAttribute("alt").trim()==="");
          return { pass: bad.length===0, detail: bad.length===0 ? "All images have alt text." : bad.length+" image(s) found with no real alt attribute." };
        }},
        {label:"Every text input has a real, properly associated label", run:(el)=>{
          const inputs = el.querySelectorAll('input[type="text"]');
          const bad = [...inputs].filter(input=>{
            if(input.id){ const lbl = el.querySelector('label[for="'+input.id+'"]'); if(lbl) return false; }
            return true;
          });
          return { pass: bad.length===0, detail: bad.length===0 ? "All inputs have a real, properly associated label." : bad.length+" input(s) found with no label correctly associated via a matching 'for' attribute." };
        }}
      ]},
    quiz:[
      {q:"An empty alt=\"\" attribute is...", opts:["Always a bug","Actually correct for purely decorative images — the real problem is a MISSING alt attribute entirely","Never acceptable","Identical to a missing alt attribute"], correct:1, exp:"Empty alt is a valid, intentional pattern for decorative images specifically."},
      {q:"Why can't a screen reader user notice a missing alt attribute by looking at the page?", opts:["They can notice it visually","They rely entirely on the alt attribute's text, which has no visual presence on the page at all","Alt text is always visible on screen","This isn't actually a real concern"], correct:1, exp:"Alt text exists specifically for non-visual access — invisible to sighted review alone."},
      {q:"A label correctly associated with an input requires...", opts:["Just visual proximity on the page","A 'for' attribute matching the input's real id","Nothing — any nearby text counts","Only a placeholder attribute"], correct:1, exp:"Proper programmatic association (for/id) is what actually connects a label to its input for assistive technology."}
    ]
  },
  {
    id:"c7", num:7, title:"Real Accessibility Lab — Color Contrast", eyebrow:"Sector: Real A11y Lab",
    badge:"Contrast Auditor",
    story:"The Handler: <b>\u201cThis button's colors are real, rendered pixels. Let's calculate its real contrast ratio using the actual WCAG formula.\u201d</b>",
    objectives:["Understand the WCAG contrast ratio formula conceptually","Run a real contrast calculation against genuinely rendered colors","Recognize the WCAG AA minimum contrast thresholds"],
    explainHTML:`<p>WCAG AA requires a contrast ratio of at least <strong>4.5:1</strong> for normal text (3:1 for large text). This lab calculates the REAL contrast ratio using the actual WCAG relative-luminance formula, reading the genuinely rendered <code>color</code> and <code>background-color</code> from the fixture below via <code>getComputedStyle</code> — not a fabricated number.</p>`,
    tip:"Low-contrast text is a real, common failure mode — subtle gray-on-gray text often looks 'stylish' in design mockups while genuinely failing real users with low vision.",
    mistake:"Judging contrast by eye alone instead of calculating the real ratio — human perception of 'good enough' contrast is an unreliable substitute for the actual WCAG formula.",
    example:"The low-contrast button below might look acceptable at a glance but will genuinely fail the real 4.5:1 calculation.",
    activity:{ type:"a11ylab", instructions:"Run a real contrast ratio calculation against the live button fixture below.",
      task:"Click Run Accessibility Scan to calculate the real WCAG contrast ratio of the button's actual rendered colors.",
      surfaceHTML:`<button type="button" id="a11y-contrast-btn" style="background:#aaaaaa; color:#999999; border:none; padding:10px 18px; border-radius:4px;">Add to Cart</button>`,
      checks:[
        {label:"Button text meets WCAG AA contrast (4.5:1 minimum)", run:(el)=>{
          const btn = el.querySelector("#a11y-contrast-btn");
          const style = getComputedStyle(btn);
          function parseRGB(str){ const m = str.match(/\d+/g); return m ? m.slice(0,3).map(Number) : [0,0,0]; }
          function relLuminance([r,g,b]){
            const [R,G,B] = [r,g,b].map(c=>{ c/=255; return c<=0.03928 ? c/12.92 : Math.pow((c+0.055)/1.055, 2.4); });
            return 0.2126*R + 0.7152*G + 0.0722*B;
          }
          const fg = parseRGB(style.color);
          const bg = parseRGB(style.backgroundColor);
          const L1 = relLuminance(fg), L2 = relLuminance(bg);
          const lighter = Math.max(L1,L2), darker = Math.min(L1,L2);
          const ratio = (lighter+0.05)/(darker+0.05);
          const pass = ratio >= 4.5;
          return { pass, detail: "Real computed contrast ratio: "+ratio.toFixed(2)+":1 — "+(pass?"PASSES":"FAILS")+" WCAG AA (needs 4.5:1 for normal text)." };
        }}
      ]},
    quiz:[
      {q:"WCAG AA's minimum contrast ratio for normal text is...", opts:["1:1","4.5:1","10:1","2:1"], correct:1, exp:"4.5:1 is the real WCAG AA threshold for normal-size text."},
      {q:"Why is judging contrast 'by eye' unreliable?", opts:["It's actually always accurate","Human perception of 'good enough' contrast doesn't reliably match the actual calculated ratio","Eyes are more accurate than formulas","Contrast doesn't need to be measured at all"], correct:1, exp:"The real WCAG formula is the objective, reliable standard, not subjective impression."},
      {q:"This lab's contrast check calculates its result from...", opts:["A fabricated, pre-written number","The genuinely rendered color and background-color read via getComputedStyle","A random value","User input only"], correct:1, exp:"This is a real calculation against real rendered pixel colors."}
    ]
  },
  {
    id:"c8", num:8, title:"Real Accessibility Lab — Keyboard &amp; Tab Order", eyebrow:"Sector: Real A11y Lab",
    badge:"Keyboard Navigation Auditor",
    story:"The Handler: <b>\u201cSome users navigate with nothing but a keyboard. This form's real tab order needs checking.\u201d</b>",
    objectives:["Understand keyboard navigation as an essential accessibility requirement","Run a real tabindex/DOM-order check against a live fixture","Recognize why illogical tab order is a real usability failure"],
    explainHTML:`<p>Keyboard-only users (motor disabilities, and many power users) navigate entirely via Tab, Shift+Tab, and Enter. A logical tab order should generally match visual reading order. This lab checks the REAL <code>tabindex</code> values present on the fixture below.</p>`,
    tip:"Avoid positive tabindex values (1, 2, 3...) entirely if possible — they're a common source of confusing, illogical tab order; tabindex=\"0\" (natural order) or -1 (programmatic focus only) are the safer real-world patterns.",
    mistake:"Adding positive tabindex values to 'fix' perceived ordering issues, which often creates a MORE confusing real tab order than simply following natural DOM order.",
    example:"The fixture below has its Submit button appearing BEFORE the Email field in real tab order, despite Email appearing first visually — a genuine, real defect this scan detects.",
    activity:{ type:"a11ylab", instructions:"Run a real tabindex scan against the live form fixture below.",
      task:"Click Run Accessibility Scan to check whether the real tab order matches the visual order.",
      surfaceHTML:`<label>Email</label><input type="text" id="a11y-email-field" tabindex="2" placeholder="you@example.com">
        <button type="button" id="a11y-submit-btn" tabindex="1" style="background:#2a5c46; color:#fff;">Submit</button>`,
      checks:[
        {label:"Tab order (tabindex values) matches real visual/DOM order", run:(el)=>{
          const emailField = el.querySelector("#a11y-email-field");
          const submitBtn = el.querySelector("#a11y-submit-btn");
          const emailTabIndex = emailField.tabIndex;
          const submitTabIndex = submitBtn.tabIndex;
          const pass = emailTabIndex < submitTabIndex || (emailTabIndex<=0 && submitTabIndex<=0);
          return { pass, detail: "Real tabIndex values — Email: "+emailTabIndex+", Submit: "+submitTabIndex+". "+(pass ? "Order is logical." : "Submit button's real tabindex ("+submitTabIndex+") comes BEFORE the Email field's ("+emailTabIndex+"), even though Email appears first visually — a real tab-order defect.") };
        }}
      ]},
    quiz:[
      {q:"Positive tabindex values (1, 2, 3...) are generally...", opts:["The recommended best practice","A common source of confusing tab order, best avoided in favor of natural DOM order","Required for all interactive elements","Irrelevant to accessibility"], correct:1, exp:"Positive tabindex often creates more confusion than it resolves."},
      {q:"Logical tab order should generally...", opts:["Be completely random","Match the visual reading order of the page","Always go from bottom to top","Skip every other element"], correct:1, exp:"Matching visual order keeps navigation predictable for keyboard users."},
      {q:"This chapter's fixture has a real defect where...", opts:["Everything is in perfect order","The Submit button's real tabindex comes before the Email field's, despite appearing after it visually","There's no fixture to test","Tab order is irrelevant here"], correct:1, exp:"This is a genuine, detectable real ordering defect in the live fixture."}
    ]
  },
  {
    id:"c9", num:9, title:"Focus Management &amp; Skip Links", eyebrow:"Sector: Keyboard Accessibility",
    badge:"Focus Management Analyst",
    story:"The Handler: <b>\u201cKnowing where you are matters as much as being able to move. Focus indicators and skip links solve this.\u201d</b>",
    objectives:["Understand visible focus indicators as an essential requirement","Understand skip links and their purpose","Recognize common focus management mistakes"],
    explainHTML:`<p>A <strong>visible focus indicator</strong> (like a real, visible outline) shows keyboard users exactly which element is currently focused — removing it (e.g., <code>outline: none</code> with no replacement) is a serious, common mistake. A <strong>skip link</strong> ("Skip to main content") lets keyboard users bypass repetitive navigation instead of tabbing through it on every single page.</p>`,
    tip:"If you ever see CSS removing outline without providing a clear, visible replacement focus style, that's an immediate, serious accessibility red flag worth flagging.",
    mistake:"Removing the default focus outline for visual design reasons without providing any visible replacement, leaving keyboard users with no way to see where they currently are.",
    example:"A skip link at the very top of NimbusCart's page would let a keyboard user jump straight to the product grid instead of tabbing through the entire header navigation first.",
    activity:{ type:"decision", instructions:"Decide the correct approach to focus indicator styling.",
      scenario:"A developer wants to remove the default focus outline because 'it doesn't match our design.' What's the correct response?",
      options:[
        {label:"Approve removing it entirely, since visual design should take priority", correct:false, feedback:"Incorrect — removing focus indicators with no replacement leaves keyboard users with no way to see their current position, a serious accessibility failure."},
        {label:"Require a clearly visible custom focus style as a replacement, matching the design while still meeting real accessibility needs", correct:true, feedback:"Correct — visible focus indication is a genuine requirement; a custom style can satisfy both design and accessibility."},
        {label:"Remove it only on mobile, since keyboard navigation doesn't matter there", correct:false, feedback:"Incorrect — external keyboards and other assistive technologies are used on mobile devices too."}
      ]},
    quiz:[
      {q:"Removing the default focus outline with no replacement...", opts:["Is always acceptable for design reasons","Leaves keyboard users with no way to see their current focus position, a serious issue","Only affects a tiny, irrelevant group","Has no real accessibility impact"], correct:1, exp:"Visible focus indication is essential for keyboard navigation."},
      {q:"A skip link's purpose is to...", opts:["Skip past the main content entirely","Let keyboard users bypass repetitive navigation and jump straight to main content","Replace the need for any navigation","Only benefit mouse users"], correct:1, exp:"Skip links save keyboard users from repetitive tabbing on every page."},
      {q:"If a developer wants to remove the focus outline for design reasons, the correct response is to...", opts:["Simply approve the removal","Require a clearly visible custom focus style replacement instead", "Ban all custom design changes","Ignore the request entirely"], correct:1, exp:"A thoughtful custom style can satisfy both design and real accessibility needs."}
    ]
  },
  {
    id:"c10", num:10, title:"Forms &amp; Error Messages", eyebrow:"Sector: Content Accessibility",
    badge:"Form Accessibility Analyst",
    story:"The Handler: <b>\u201cA form that's confusing for a sighted user is often completely broken for a screen reader user.\u201d</b>",
    objectives:["Understand accessible form requirements beyond basic labeling","Recognize accessible error message patterns","Apply this to a realistic form scenario"],
    explainHTML:`<p>Beyond basic labels, accessible forms need: clear instructions before the user needs them (not just as an error afterward), error messages programmatically associated with their specific field (not just visually nearby), and errors that don't rely on color alone (like a red border with no text explanation).</p>`,
    tip:"An error indicated by color alone (like a red border, with no text) is invisible to a color-blind user and completely absent to a screen reader user — always pair color with text.",
    mistake:"Indicating a form error using only a color change (like a red border) without any accompanying text description of what's actually wrong.",
    example:"NimbusCart's real registration form (Case File 07) should pair any error state with clear text like 'Password must be at least 8 characters,' not just a red outline.",
    activity:{ type:"decision", instructions:"Decide the correct accessible error message pattern.",
      scenario:"A registration form shows an invalid password field only by giving it a red border, with no other indication. Is this accessible?",
      options:[
        {label:"Yes — the red border clearly shows there's a problem", correct:false, feedback:"Incorrect — color alone is invisible to color-blind users and completely absent for screen reader users."},
        {label:"No — the error needs an accompanying text description (like 'Password must be at least 8 characters'), programmatically associated with the field, not color alone", correct:true, feedback:"Correct — text description paired with the visual indicator serves all users, including those who can't perceive color or see the screen at all."},
        {label:"Yes, as long as the border is a very bright, obvious red", correct:false, feedback:"Incorrect — no shade of a single color alone solves the underlying accessibility problem."}
      ]},
    quiz:[
      {q:"An error indicated by color alone is...", opts:["Always sufficient","Invisible to color-blind users and absent for screen reader users", "Only a problem for a tiny number of users","The recommended best practice"], correct:1, exp:"Color-only indication fails multiple real user groups."},
      {q:"Accessible error messages should be...", opts:["Only shown as a color change","Clear text descriptions, programmatically associated with their specific field","Hidden until form submission with no field association","Optional if the form is simple"], correct:1, exp:"Text description plus proper association serves all users."},
      {q:"This chapter connects to which real NimbusCart feature from earlier case files?", opts:["The mobile phone simulator","The registration form's validation from Case File 07","The CI/CD pipeline","The SQL Lab"], correct:1, exp:"Real registration validation is a natural, concrete example here."}
    ]
  },
  {
    id:"c11", num:11, title:"ARIA Fundamentals", eyebrow:"Sector: Technical Accessibility",
    badge:"ARIA Analyst",
    story:"The Handler: <b>\u201cARIA fills the gaps native HTML can't cover alone. Powerful, but easy to misuse.\u201d</b>",
    objectives:["Understand ARIA's purpose: filling semantic gaps native HTML can't express","Recognize common ARIA attributes and their use","Understand the 'first rule of ARIA': prefer native HTML when possible"],
    explainHTML:`<p><strong>ARIA</strong> (Accessible Rich Internet Applications) attributes add semantic meaning assistive technology can use — <code>aria-label</code> (accessible name when no visible text exists), <code>aria-expanded</code> (whether a collapsible section is open), <code>role</code> (what kind of widget an element represents). The 'first rule of ARIA': if a native HTML element already provides the semantics you need, use it instead of recreating it with ARIA.</p>`,
    tip:"Incorrect or excessive ARIA is often worse than no ARIA at all — it can actively lie to assistive technology about an element's real state or purpose.",
    mistake:"Adding ARIA roles/attributes to recreate what a native HTML element (like a real <button>) already provides correctly and automatically.",
    example:"A real <button> element already has correct keyboard support and semantics built in — recreating a 'button' with a <div role=\"button\"> requires manually re-adding all of that.",
    activity:{ type:"matching", instructions:"Click an ARIA concept, then click its correct meaning.",
      pairs:[
        {term:"aria-label", def:"Provides an accessible name when no visible text label exists"},
        {term:"aria-expanded", def:"Indicates whether a collapsible section is currently open or closed"},
        {term:"role", def:"Describes what kind of widget an element represents to assistive technology"},
        {term:"First rule of ARIA", def:"Prefer native HTML elements over recreating their semantics with ARIA"}
      ]},
    quiz:[
      {q:"ARIA's core purpose is to...", opts:["Replace all native HTML entirely","Fill semantic gaps that native HTML alone can't express","Only affect visual styling","Slow down page load"], correct:1, exp:"ARIA supplements HTML's native semantics where needed."},
      {q:"The 'first rule of ARIA' states...", opts:["Always use ARIA on everything","Prefer native HTML elements over recreating their semantics with ARIA when possible","Never use ARIA under any circumstances","ARIA should replace all labels"], correct:1, exp:"Native HTML semantics are usually more reliable than recreated ARIA equivalents."},
      {q:"Why can incorrect ARIA be worse than no ARIA at all?", opts:["It's never worse","It can actively lie to assistive technology about an element's real state or purpose","ARIA has no real effect either way","Incorrect ARIA is always ignored by browsers"], correct:1, exp:"Wrong ARIA actively misinforms, rather than simply being absent."}
    ]
  },
  {
    id:"c12", num:12, title:"Semantic HTML", eyebrow:"Sector: Technical Accessibility",
    badge:"Semantic HTML Analyst",
    story:"The Handler: <b>\u201cThe right HTML element, used correctly, solves more accessibility problems than any amount of ARIA.\u201d</b>",
    objectives:["Understand semantic HTML's accessibility value","Recognize semantic vs non-semantic element choices","Apply this to realistic markup decisions"],
    explainHTML:`<p><strong>Semantic HTML</strong> (using <code>&lt;button&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, proper heading levels) communicates real structure and purpose to assistive technology automatically — far more reliably than a generic <code>&lt;div&gt;</code> styled to look the same but carrying none of that real meaning.</p>`,
    tip:"Before reaching for a <div> with a click handler, ask whether a real <button> or <a> would provide the same visual result while getting correct keyboard support and semantics for free.",
    mistake:"Using a <div> with an onclick handler to create something that functions like a button, missing out on the native keyboard support and semantics a real <button> provides automatically.",
    example:"A <div onclick=\"...\"> styled to look like a button gets none of a real <button>'s automatic keyboard Enter/Space activation or screen reader announcement as a button.",
    activity:{ type:"sorting", instructions:"Sort each element choice into Semantic (Correct) or Non-Semantic (Problematic).",
      buckets:["Semantic (Correct)","Non-Semantic (Problematic)"],
      items:[
        {label:"<button> for a clickable action", bucket:0},
        {label:"<div onclick=\"...\"> for a clickable action", bucket:1},
        {label:"<nav> for site navigation", bucket:0},
        {label:"<span> styled to look like a navigation menu", bucket:1},
        {label:"<h1>, <h2>, <h3> used in correct heading order", bucket:0},
        {label:"Multiple <div class=\"heading\"> with no real heading elements", bucket:1}
      ]},
    quiz:[
      {q:"Semantic HTML's accessibility value comes from...", opts:["Its visual appearance alone","Automatically communicating real structure and purpose to assistive technology","Requiring more code than divs","Being harder to style with CSS"], correct:1, exp:"Semantic elements carry meaning, not just visual presentation."},
      {q:"A <div onclick> styled like a button is missing...", opts:["Nothing — it looks the same","Native keyboard activation (Enter/Space) and correct screen reader announcement as a button","Only visual styling","CSS support"], correct:1, exp:"Visual similarity doesn't replicate real semantic/keyboard behavior."},
      {q:"Correct heading order (h1, h2, h3...) matters because...", opts:["It has no real effect","Screen reader users often navigate by heading structure to understand and jump through page organization","Headings are purely decorative","Only search engines care about heading order"], correct:1, exp:"Heading structure is a real navigation tool for screen reader users."}
    ]
  },
  {
    id:"c13", num:13, title:"Screen Reader Simulator", eyebrow:"Sector: Real A11y Lab",
    badge:"Screen Reader Analyst",
    story:"The Handler: <b>\u201cHear it the way a screen reader user actually would. Compare the real bad markup against the real good markup.\u201d</b>",
    objectives:["Understand how a screen reader interprets real page structure","Compare a real 'bad' markup fixture against a real 'good' one","Recognize how semantic HTML and ARIA directly shape real announcements"],
    explainHTML:`<p>This simulator walks the REAL DOM of the fixture currently shown below, generating announcement text based on the actual tag names, roles, and attributes present — genuinely reading real markup, not a scripted transcript. Toggle between the bad and good versions to hear the real difference.</p>`,
    tip:"Notice that the 'bad' version's image and unlabeled input genuinely produce empty or unhelpful announcements — this isn't a simplification, it's what real assistive technology actually encounters.",
    mistake:"Assuming a page 'looks fine' visually means it also announces sensibly to a screen reader — these are genuinely independent qualities, as this real comparison demonstrates.",
    example:"The exact same visual layout can produce a completely broken screen reader experience if the underlying real markup lacks semantics — precisely what this simulator demonstrates live.",
    activity:{ type:"screenreader", instructions:"Toggle between the bad and good fixture versions and run the simulator on each to hear the real difference.",
      task:"Run the simulator on both the bad and good markup versions.",
      badHTML:`<div class="a11y-fixture-img-wrap"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='%23dfe5ea'/%3E%3Cpath d='M18 34v-8a12 12 0 0 1 24 0v8' fill='none' stroke='%2316181d' stroke-width='4'/%3E%3Crect x='13' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3Crect x='38' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3C/svg%3E" width="60" height="60"></div><div>Search</div><input type="text"><div style="background:#2a5c46;color:#fff;padding:8px 14px;display:inline-block;border-radius:4px;">Go</div>`,
      goodHTML:`<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='%23dfe5ea'/%3E%3Cpath d='M18 34v-8a12 12 0 0 1 24 0v8' fill='none' stroke='%2316181d' stroke-width='4'/%3E%3Crect x='13' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3Crect x='38' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3C/svg%3E" width="60" height="60" alt="NimbusCart product photo"><label for="sr-good-input">Search</label><input type="text" id="sr-good-input"><button type="button" style="background:#2a5c46;color:#fff;">Go</button>`
    },
    quiz:[
      {q:"This simulator's announcements are generated by...", opts:["A fixed, pre-written transcript","Genuinely walking the real DOM of the currently shown fixture and reading its actual attributes","Random text generation","Nothing real — it's purely illustrative text"], correct:1, exp:"The simulator reads real, live markup, not a scripted transcript."},
      {q:"Can a page 'look fine' visually while still being broken for screen readers?", opts:["No, visual and screen-reader experience are always identical","Yes — these are genuinely independent qualities, as this chapter's real comparison demonstrates","Only if the page has no images at all","This is impossible in real applications"], correct:1, exp:"Visual appearance and semantic markup quality are independent."},
      {q:"The 'bad' fixture's unlabeled input and non-semantic 'Go' div would produce...", opts:["A perfect screen reader experience","Poor or unhelpful real announcements, exactly like a real user would encounter","No difference from the good version","Only a minor cosmetic issue"], correct:1, exp:"These are genuine, real gaps in the announced experience."}
    ]
  },
  {
    id:"c14", num:14, title:"Zoom &amp; Responsive Accessibility", eyebrow:"Sector: Visual Accessibility",
    badge:"Zoom Accessibility Analyst",
    story:"The Handler: <b>\u201cSome users need the page zoomed to 400% just to read it comfortably. Does NimbusCart survive that?\u201d</b>",
    objectives:["Understand zoom/reflow requirements for low-vision users","Recognize common zoom-related failures","Apply WCAG's real 400% zoom expectation"],
    explainHTML:`<p>WCAG requires content to remain usable when zoomed up to <strong>400%</strong>, without horizontal scrolling for primary reading content and without losing functionality. Common failures: fixed-width containers that clip content, overlapping text, or navigation that becomes completely unusable at high zoom.</p>`,
    tip:"Test zoom accessibility by actually zooming a real browser to 400% and checking whether content reflows sensibly — this is a fast, real check worth including routinely.",
    mistake:"Only testing at 100% zoom and never verifying the real experience at the higher zoom levels many low-vision users actually rely on.",
    example:"NimbusCart's real storefront (Case File 09) should be checked at 400% zoom to confirm the product grid reflows into a single readable column rather than clipping content.",
    activity:{ type:"decision", instructions:"Decide the correct zoom accessibility requirement.",
      scenario:"At 400% zoom, should a page's primary reading content require horizontal scrolling to read normally?",
      options:[
        {label:"Yes — horizontal scrolling at high zoom is expected and acceptable", correct:false, feedback:"Incorrect — WCAG's zoom requirement specifically expects content to reflow without horizontal scrolling for primary reading content."},
        {label:"No — content should reflow to remain usable without horizontal scrolling, even at 400% zoom", correct:true, feedback:"Correct — this is WCAG's real reflow requirement for zoomed content."},
        {label:"It depends entirely on the browser, not the website's design", correct:false, feedback:"Incorrect — while browsers provide zoom, the website's responsive design determines whether content actually reflows sensibly."}
      ]},
    quiz:[
      {q:"WCAG's zoom requirement expects content to remain usable up to...", opts:["110%","400%","1000%","150%"], correct:1, exp:"400% is the real WCAG reflow zoom threshold."},
      {q:"At high zoom, primary reading content should...", opts:["Require horizontal scrolling","Reflow to remain readable without horizontal scrolling","Simply disappear","Only be accessible on desktop"], correct:1, exp:"Reflow avoids the need for horizontal scrolling at high zoom."},
      {q:"A fast, real way to test zoom accessibility is to...", opts:["Never test it directly","Actually zoom a real browser to 400% and check the real reflow behavior","Only imagine how it might look","Rely solely on automated tools"], correct:1, exp:"Direct, real browser testing is a fast and reliable check."}
    ]
  },
  {
    id:"c15", num:15, title:"Dialogs &amp; Modals", eyebrow:"Sector: Interactive Accessibility",
    badge:"Modal Accessibility Analyst",
    story:"The Handler: <b>\u201cA modal that traps focus incorrectly can leave a keyboard user completely stuck. Learn the real requirements.\u201d</b>",
    objectives:["Understand accessible modal/dialog requirements","Recognize proper focus trapping (correctly implemented)","Identify common modal accessibility failures"],
    explainHTML:`<p>An accessible modal must: move focus INTO the modal when it opens, trap Tab navigation within the modal while open (a correctly-implemented focus trap, not a bug), and return focus to the triggering element when closed. A common, serious failure: focus remains on background content, letting a keyboard/screen reader user interact with a page 'behind' the modal they can't even see is open.</p>`,
    tip:"A CORRECT focus trap (keeping Tab navigation inside an open modal) is a real accessibility requirement, not a bug — the failure mode is the OPPOSITE: focus escaping to background content behind the modal.",
    mistake:"Confusing a properly-implemented focus trap (correct, required behavior) with an accessibility bug — the actual bug is focus NOT being properly managed at all.",
    example:"NimbusCart's checkout confirmation modal should move focus to itself on open, keep Tab cycling within its own buttons/fields, and return focus to whatever triggered it once closed.",
    activity:{ type:"decision", instructions:"Decide the correct assessment of this modal behavior.",
      scenario:"A modal dialog opens, but focus remains on a background 'Add to Cart' button behind it — a screen reader user tabbing continues interacting with hidden background content. Is this correct behavior?",
      options:[
        {label:"Yes — this is a correctly working focus trap", correct:false, feedback:"Incorrect — this is the opposite of a focus trap; a real focus trap keeps focus WITHIN the modal, not on background content behind it."},
        {label:"No — this is a real accessibility failure; focus should move INTO the modal when it opens", correct:true, feedback:"Correct — failing to move focus into an opened modal is a serious, common real defect."},
        {label:"Yes, as long as the modal is visually displayed on top", correct:false, feedback:"Incorrect — visual layering has no bearing on where keyboard focus actually is, which is the real accessibility concern."}
      ]},
    quiz:[
      {q:"A correctly-implemented focus trap in a modal is...", opts:["An accessibility bug","A real, required accessibility behavior — keeping Tab navigation within the open modal","Always incorrect","Only relevant for mouse users"], correct:1, exp:"Focus trapping, done correctly, is the expected behavior, not a defect."},
      {q:"The real failure mode with modal focus is...", opts:["Focus properly staying within the modal","Focus remaining on or escaping to background content behind the modal","The modal opening at all","Using ARIA at all"], correct:1, exp:"Focus escaping to hidden background content is the genuine defect."},
      {q:"When a modal closes, focus should...", opts:["Move to a random element","Return to whatever element originally triggered the modal","Disappear entirely","Stay wherever it was inside the modal"], correct:1, exp:"Returning focus to the trigger maintains a coherent navigation experience."}
    ]
  },
  {
    id:"c16", num:16, title:"Accessible Tables", eyebrow:"Sector: Content Accessibility",
    badge:"Table Accessibility Analyst",
    story:"The Handler: <b>\u201cA data table without real headers is just a wall of disconnected numbers to a screen reader.\u201d</b>",
    objectives:["Understand accessible data table requirements","Recognize proper header association (<th> with scope)","Distinguish data tables from layout tables"],
    explainHTML:`<p>A real data table needs proper <code>&lt;th&gt;</code> header cells (with a <code>scope</code> attribute indicating row or column) so a screen reader can announce "Total, $139.97" instead of just an isolated "$139.97" with no context. Tables should only be used for genuinely tabular data — never purely for visual page layout.</p>`,
    tip:"When reviewing a data table, check that headers use real <th scope=\"col\"> or <th scope=\"row\"> elements — plain <td> cells styled to look like headers provide no real semantic association.",
    mistake:"Styling a regular <td> to visually look like a header (bold, different background) without using a real <th> element, leaving screen reader users with no actual programmatic header association.",
    example:"NimbusCart's real order history table (Case File 08's schema) should use real <th scope=\"col\"> for Order #, Status, Total, and Date columns.",
    activity:{ type:"decision", instructions:"Decide the correct table accessibility approach.",
      scenario:"A data table's header row uses <td> cells styled with bold text and a gray background to look like headers, instead of real <th> elements. Is this sufficient for accessibility?",
      options:[
        {label:"Yes — as long as it looks like a header visually, that's sufficient", correct:false, feedback:"Incorrect — visual styling alone provides no real programmatic header association for screen readers."},
        {label:"No — real <th> elements (with scope) are needed to programmatically associate headers with their data cells for screen readers", correct:true, feedback:"Correct — visual styling and semantic markup are genuinely separate concerns; only real <th> provides the actual association."},
        {label:"Yes, as long as the table has a caption", correct:false, feedback:"Incorrect — a caption describes the table overall but doesn't replace the need for real header-to-cell association."}
      ]},
    quiz:[
      {q:"Real accessible table headers require...", opts:["Bold styling on regular <td> cells","Actual <th> elements, ideally with a scope attribute","Just a table caption","Nothing beyond visual formatting"], correct:1, exp:"Real semantic <th> elements provide the actual programmatic association."},
      {q:"Why avoid using tables purely for visual page layout?", opts:["Layout tables are always fine","Screen readers may announce confusing, meaningless 'table' structure for what's actually just visual layout","Tables can never be used for layout under any framework","This has no real accessibility impact"], correct:1, exp:"Misusing tables for layout creates confusing structural announcements."},
      {q:"A scope=\"col\" attribute on a <th> indicates...", opts:["The header applies to an entire row","The header applies to the column beneath it","Nothing meaningful","Visual column width"], correct:1, exp:"scope clarifies whether a header describes a row or column of data."}
    ]
  },
  {
    id:"c17", num:17, title:"Multimedia Accessibility", eyebrow:"Sector: Content Accessibility",
    badge:"Multimedia Accessibility Analyst",
    story:"The Handler: <b>\u201cVideo and audio content need their own real accessibility considerations — captions, transcripts, and more.\u201d</b>",
    objectives:["Understand captions vs transcripts","Recognize when audio descriptions are needed","Apply multimedia accessibility to a realistic scenario"],
    explainHTML:`<p><strong>Captions</strong> provide synchronized text for audio content (dialogue, sound effects) — essential for deaf/hard-of-hearing users. <strong>Transcripts</strong> provide the full text content separately, useful for both accessibility and searchability. <strong>Audio descriptions</strong> narrate important visual information for blind users when the existing audio track doesn't already convey it.</p>`,
    tip:"Auto-generated captions are a helpful starting point but often contain real errors — always have a human review auto-generated captions before considering them accessibility-complete.",
    mistake:"Treating unreviewed, auto-generated captions as fully accessibility-compliant, without checking for the real transcription errors these tools commonly produce.",
    example:"A NimbusCart product demo video would need real, human-reviewed captions, not just an unreviewed auto-generated track.",
    activity:{ type:"decision", instructions:"Decide the correct approach to video accessibility.",
      scenario:"A product demo video has auto-generated captions that were never reviewed by a human. Is this sufficient for accessibility?",
      options:[
        {label:"Yes — auto-generated captions are always accurate enough", correct:false, feedback:"Incorrect — auto-generated captions commonly contain real transcription errors that need human review."},
        {label:"No — auto-generated captions should be reviewed and corrected by a human before being considered accessibility-complete", correct:true, feedback:"Correct — auto-generation is a helpful starting point, not a finished, reliable result on its own."},
        {label:"Yes, as long as the video also has a title", correct:false, feedback:"Incorrect — a title doesn't address the actual caption accuracy concern."}
      ]},
    quiz:[
      {q:"Captions primarily serve...", opts:["Blind users only","Deaf and hard-of-hearing users, by providing synchronized text for audio content","No real accessibility purpose","Only search engines"], correct:1, exp:"Captions make audio content accessible to deaf/hard-of-hearing users."},
      {q:"Why review auto-generated captions before considering them complete?", opts:["Review is never necessary","Auto-generated captions commonly contain real transcription errors","Auto-generation is always perfectly accurate","Review only matters for very long videos"], correct:1, exp:"Human review catches real, common auto-generation errors."},
      {q:"Audio descriptions are needed when...", opts:["Never needed for any video","Important visual information isn't already conveyed by the existing audio track","Only for silent films","Only for very short videos"], correct:1, exp:"Audio descriptions fill in visual information the audio alone doesn't convey."}
    ]
  },
  {
    id:"c18", num:18, title:"Automated vs Manual Accessibility Testing", eyebrow:"Sector: Testing Strategy",
    badge:"Testing Strategy Analyst",
    story:"The Handler: <b>\u201cAutomated tools catch real issues fast. They also miss a lot. Know exactly where the line is.\u201d</b>",
    objectives:["Understand what automated accessibility tools can and can't detect","Recognize the essential role of manual testing","Apply both approaches appropriately"],
    explainHTML:`<p>Automated accessibility tools (like axe or Lighthouse) reliably catch structural issues — missing alt attributes, contrast ratios, missing labels — exactly the kind of real checks this module's Accessibility Lab performs. But automated tools genuinely CANNOT judge whether alt text is actually meaningful, whether tab order makes logical sense, or whether a screen reader experience is truly usable — these require real manual testing.</p>`,
    tip:"Use automated tools as a fast first pass to catch structural issues, then always follow with real manual testing (keyboard-only navigation, actual screen reader use) for what automation genuinely can't judge.",
    mistake:"Treating a clean automated accessibility scan as proof the application is fully accessible, without any manual verification of real usability.",
    example:"An automated tool can confirm an image HAS alt text, but only a human can judge whether that alt text (\"image1234.jpg\") is actually meaningful.",
    activity:{ type:"sorting", instructions:"Sort each accessibility check into Automated-Detectable or Requires Manual Testing.",
      buckets:["Automated-Detectable","Requires Manual Testing"],
      items:[
        {label:"An image is completely missing an alt attribute", bucket:0},
        {label:"An image's alt text says \"image1234.jpg\" instead of describing the image", bucket:1},
        {label:"A button's text color fails the 4.5:1 contrast ratio", bucket:0},
        {label:"Tab order is technically present but doesn't match logical reading order", bucket:1},
        {label:"A form input has no associated label element at all", bucket:0},
        {label:"An entire screen reader user flow is confusing despite passing all structural checks", bucket:1}
      ]},
    quiz:[
      {q:"Automated accessibility tools reliably catch...", opts:["Whether alt text is actually meaningful","Structural issues like missing alt attributes and failing contrast ratios","Whether a screen reader experience truly makes sense","Nothing useful"], correct:1, exp:"Automation excels at structural, rule-based checks."},
      {q:"Why can't automation judge whether alt text is meaningful?", opts:["It actually can judge this reliably","Judging real meaningfulness requires human understanding of context and intent","Alt text is never checked by automation at all","This is irrelevant to accessibility testing"], correct:1, exp:"Semantic meaningfulness requires human judgment, not just presence-checking."},
      {q:"The correct testing strategy combines...", opts:["Only automated testing, since it's faster","Automated testing as a fast first pass, followed by real manual testing for what automation can't judge","Only manual testing, avoiding automation entirely","Neither approach is actually useful"], correct:1, exp:"Both approaches are complementary, covering different real gaps."}
    ]
  },
  {
    id:"c19", num:19, title:"Writing Accessibility Bug Reports", eyebrow:"Sector: Professional Practice",
    badge:"Accessibility Report Writer",
    story:"The Handler: <b>\u201cAn accessibility bug report needs everything a normal bug report needs, plus the real WCAG criterion it violates.\u201d</b>",
    objectives:["Apply Case File 04's bug reporting discipline to accessibility findings specifically","Include the correct WCAG success criterion reference","Write a professional, actionable accessibility defect report"],
    explainHTML:`<p>A high-quality accessibility bug report includes everything Case File 04 taught — clear steps, expected vs actual, severity — PLUS the specific WCAG success criterion violated (like "1.4.3 Contrast (Minimum)") and, ideally, which assistive technology or method revealed it (keyboard-only, screen reader, automated scan).</p>`,
    tip:"Referencing the specific WCAG success criterion in an accessibility bug report gives developers an authoritative, checkable standard to fix against — not just your own subjective opinion.",
    mistake:"Writing an accessibility finding as a vague complaint ('this isn't accessible') instead of a specific, evidence-based report citing the real criterion violated and how it was found.",
    example:"This case file's own real Accessibility Lab findings (missing alt, failing contrast, bad tab order) each map to a specific, real WCAG success criterion worth citing directly.",
    activity:{ type:"decision", instructions:"Decide which version of this accessibility bug report is professionally ready to submit.",
      scenario:"Comparing two accessibility findings for the same real issue (the contrast-failing button from Chapter 7), which is submission-ready?",
      options:[
        {label:"\"The button doesn't look right, please fix the accessibility.\"", correct:false, feedback:"Too vague — no specific criterion, no real measured evidence, not actionable."},
        {label:"\"WCAG 1.4.3 Contrast (Minimum) violation: 'Add to Cart' button text (#999999) on background (#aaaaaa) measures a contrast ratio of approximately 1.3:1, failing the required 4.5:1 minimum for normal text. Found via automated scan. Severity: Medium (usability for low-vision users, not a functional block).\"", correct:true, feedback:"Correct — specific criterion, real measured evidence, clear severity — a genuinely actionable, professional report."},
        {label:"\"This is a critical, must-fix-now accessibility violation that will definitely result in legal action.\"", correct:false, feedback:"Overly dramatic with no real evidence, criterion reference, or defensible severity reasoning."}
      ]},
    quiz:[
      {q:"A high-quality accessibility bug report should include, beyond standard bug report elements...", opts:["Nothing additional","The specific WCAG success criterion violated","Only a screenshot, nothing else","A demand for immediate legal escalation"], correct:1, exp:"Citing the real, specific criterion makes the finding authoritative and actionable."},
      {q:"Why cite the specific WCAG success criterion instead of a general complaint?", opts:["It's unnecessary detail","It gives developers an authoritative, checkable standard to fix against, not just subjective opinion","Criteria numbers are only for legal documents","This makes reports harder to understand"], correct:1, exp:"Specific criteria transform subjective complaints into objective, actionable findings."},
      {q:"This chapter's example report reuses evidence from which earlier chapter?", opts:["Chapter 1","Chapter 7's real contrast ratio finding","Chapter 20","No earlier chapter"], correct:1, exp:"The real, calculated contrast failure from Chapter 7 provides genuine supporting evidence."}
    ]
  },
  {
    id:"c20", num:20, title:"Mini Company Simulation — Full Audit Workflow", eyebrow:"Sector: Applied Practice",
    badge:"Audit Practitioner",
    story:"The Handler: <b>\u201cOne more practice run before your Final Boss. Put the complete accessibility audit workflow together.\u201d</b>",
    objectives:["Sequence a complete accessibility audit workflow","Connect every concept from this case file into one coherent process","Prepare for the Final Boss WCAG 2.2 AA compliance assessment"],
    explainHTML:`<p>The complete workflow: <strong>run automated scans for structural issues \u2192 perform manual keyboard-only testing \u2192 perform manual screen reader testing \u2192 check color contrast \u2192 document findings with real WCAG criteria \u2192 prioritize by real user impact \u2192 verify fixes \u2192 produce a compliance report</strong>.</p>`,
    tip:"This sequence is your anchor for the Final Boss — automated first, manual second, always documented against real criteria, always prioritized by real impact.",
    mistake:"Relying on automated scanning alone and skipping the manual testing steps that catch what automation genuinely can't judge.",
    example:"This case file's own Accessibility Lab chapters (6, 7, 8) and Screen Reader Simulator (13) directly practiced every step of this exact sequence.",
    activity:{ type:"order", instructions:"Arrange the complete accessibility audit workflow in the correct order.",
      items:["Run automated scans for structural issues","Perform manual keyboard-only testing","Perform manual screen reader testing","Check color contrast against real WCAG thresholds","Document findings with specific WCAG criteria","Prioritize findings by real user impact","Verify fixes and produce a compliance report"]},
    quiz:[
      {q:"What should generally happen before manual testing begins?", opts:["Nothing — manual testing always comes first","Automated scans, to quickly catch structural issues before deeper manual review","Writing the final compliance report","Verifying fixes"], correct:1, exp:"Automated scanning is an efficient first pass before manual depth."},
      {q:"Where does 'verify fixes' fall in the sequence?", opts:["Before any testing begins","Near the end, after findings are documented and prioritized","It's not part of the real workflow","Only before automated scanning"], correct:1, exp:"Verification naturally follows after findings are addressed."},
      {q:"Skipping manual testing and relying on automation alone risks...", opts:["No real risk","Missing exactly the issues (meaningful alt text, real usability) automation can't judge","Nothing — automation catches everything","Only affects a tiny minority of findings"], correct:1, exp:"This is the core reason both approaches are needed together."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"a11ylab", label:"Stage 1 — Audit the Real Login Form",
    intro:"A government customer requires WCAG 2.2 AA. Start the audit with NimbusCart's login form fixture.",
    cfg:{ surfaceHTML:`<label>Email</label><input type="text" id="boss-email-field" placeholder="you@example.com">
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='%23dfe5ea'/%3E%3Cpath d='M18 34v-8a12 12 0 0 1 24 0v8' fill='none' stroke='%2316181d' stroke-width='4'/%3E%3Crect x='13' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3Crect x='38' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3C/svg%3E" width="60" height="60" style="border-radius:4px; margin-top:10px;">
      <button type="button" style="background:#2a5c46;color:#fff;">Log In</button>`,
      checks:[
        {label:"Every image has a real, non-empty alt attribute", run:(el)=>{
          const imgs = el.querySelectorAll("img");
          const bad = [...imgs].filter(img=>!img.hasAttribute("alt") || img.getAttribute("alt").trim()==="");
          return { pass: bad.length===0, detail: bad.length===0 ? "All images have alt text." : bad.length+" image(s) missing real alt text." };
        }},
        {label:"Email input has a properly associated label", run:(el)=>{
          const input = el.querySelector("#boss-email-field");
          const hasLabel = input.id && el.querySelector('label[for="'+input.id+'"]');
          return { pass: !!hasLabel, detail: hasLabel ? "Label correctly associated." : "No label with a matching 'for' attribute found." };
        }}
      ]}},
  { key:"a11ylab", label:"Stage 2 — Audit Real Checkout Contrast",
    intro:"Check the real, calculated contrast ratio of the checkout page's total price display.",
    cfg:{ surfaceHTML:`<div style="background:#F4F1E6; color:#b0aa96; padding:12px; border-radius:4px;" id="boss-total-display">Order Total: $139.97</div>`,
      checks:[
        {label:"Order total text meets WCAG AA contrast (4.5:1 minimum)", run:(el)=>{
          const target = el.querySelector("#boss-total-display");
          const style = getComputedStyle(target);
          function parseRGB(str){ const m = str.match(/\d+/g); return m ? m.slice(0,3).map(Number) : [0,0,0]; }
          function relLuminance([r,g,b]){ const [R,G,B]=[r,g,b].map(c=>{c/=255; return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4);}); return 0.2126*R+0.7152*G+0.0722*B; }
          const fg = parseRGB(style.color), bg = parseRGB(style.backgroundColor);
          const L1 = relLuminance(fg), L2 = relLuminance(bg);
          const ratio = (Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
          const pass = ratio >= 4.5;
          return { pass, detail: "Real computed contrast ratio: "+ratio.toFixed(2)+":1 — "+(pass?"PASSES":"FAILS")+" WCAG AA." };
        }}
      ]}},
  { key:"screenreader", label:"Stage 3 — Screen Reader Pass on Product Card",
    intro:"Compare the real bad vs good markup for a product card.",
    cfg:{
      badHTML:`<div class="a11y-fixture-img-wrap"><img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='%23dfe5ea'/%3E%3Cpath d='M18 34v-8a12 12 0 0 1 24 0v8' fill='none' stroke='%2316181d' stroke-width='4'/%3E%3Crect x='13' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3Crect x='38' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3C/svg%3E" width="60" height="60"></div><div style="background:#2a5c46;color:#fff;padding:8px 14px;display:inline-block;border-radius:4px;">Add to Cart</div>`,
      goodHTML:`<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'%3E%3Crect width='60' height='60' fill='%23dfe5ea'/%3E%3Cpath d='M18 34v-8a12 12 0 0 1 24 0v8' fill='none' stroke='%2316181d' stroke-width='4'/%3E%3Crect x='13' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3Crect x='38' y='30' width='9' height='14' rx='4' fill='%230b4ea2'/%3E%3C/svg%3E" width="60" height="60" alt="Wireless Earbuds Pro product photo"><button type="button" style="background:#2a5c46;color:#fff;">Add to Cart</button>`
    }},
  { key:"decision", label:"Stage 4 — Prioritize Findings",
    intro:"You've found: a missing-alt image (Perceivable), a contrast-failing price display (Perceivable), and a non-semantic 'Add to Cart' div (Operable). Decide the correct prioritization approach.",
    cfg:{ scenario:"How should these three real findings be prioritized for the compliance report?",
      options:[
        {label:"List them in the order they were found, with no real prioritization", correct:false, feedback:"Incorrect — a professional compliance report prioritizes by real user impact, not discovery order."},
        {label:"Prioritize by real user impact and how many users are affected — e.g., the non-semantic 'Add to Cart' div (blocking keyboard users from a core purchase action) likely ranks highest", correct:true, feedback:"Correct — impact-based prioritization is the professional standard, exactly like Case File 04's severity/priority framework."},
        {label:"Only report the easiest finding to fix, ignoring the others", correct:false, feedback:"Incorrect — all real, verified findings belong in the report regardless of fix difficulty."}
      ]}},
  { key:"a11ylab", label:"Stage 5 — Audit Real Tab Order on Checkout",
    intro:"Check the real tab order of the checkout form's Promo Code and Apply button.",
    cfg:{ surfaceHTML:`<label>Promo Code</label><input type="text" id="boss-promo-field" tabindex="2" placeholder="Enter code">
      <button type="button" id="boss-apply-btn" tabindex="1" style="background:#2a5c46;color:#fff;">Apply</button>`,
      checks:[
        {label:"Tab order matches real visual/DOM order", run:(el)=>{
          const field = el.querySelector("#boss-promo-field");
          const btn = el.querySelector("#boss-apply-btn");
          const pass = field.tabIndex < btn.tabIndex || (field.tabIndex<=0 && btn.tabIndex<=0);
          return { pass, detail: "Real tabIndex — Promo Code: "+field.tabIndex+", Apply: "+btn.tabIndex+". "+(pass?"Order is logical.":"Apply button's real tabindex comes before the Promo Code field's, despite appearing after it visually.") };
        }}
      ]}},
  { key:"decision", label:"Stage 6 — Make the Compliance Decision",
    intro:"With real findings documented and prioritized, decide whether NimbusCart currently meets WCAG 2.2 AA for this government customer.",
    cfg:{ scenario:"Given the real findings from this audit (missing alt text, failing contrast, non-semantic interactive elements, tab-order issues) — all currently unresolved — what's the correct compliance decision?",
      options:[
        {label:"Approve as fully WCAG 2.2 AA compliant, since the application mostly works", correct:false, feedback:"Incorrect — the real, documented findings are genuine AA violations; 'mostly works' isn't the same as meeting the actual standard."},
        {label:"Report as NOT currently meeting WCAG 2.2 AA, with the specific real findings documented and prioritized, pending fixes and re-verification", correct:true, feedback:"Correct — an honest, evidence-based compliance report reflects the real current state, not an aspirational one."},
        {label:"Approve compliance without mentioning any of the real findings to avoid delaying the government contract", correct:false, feedback:"Incorrect — this misrepresents real compliance status, a serious professional and legal risk for a government contract specifically."}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Produce the Compliance Report",
    intro:"Document your final WCAG 2.2 AA compliance assessment for NimbusCart's government customer.",
    cfg:{
      scenario:"You audited login, checkout, and product cards, finding real, verified issues: missing alt text, failing color contrast, non-semantic interactive elements, and incorrect tab order.",
      fields:[
        {key:"title", label:"Report Title",
          options:[
            {text:"Accessibility check done", tier:"weak", feedback:"Too vague for a formal government compliance report."},
            {text:"WCAG results", tier:"ok", feedback:"Better, but doesn't state the actual compliance outcome."},
            {text:"NimbusCart WCAG 2.2 AA Compliance Assessment: Not Yet Compliant — Findings Documented for Remediation", tier:"best", feedback:"Specific, professional, and states the real, honest compliance outcome."}
          ]},
        {key:"findings", label:"Findings Summary",
          options:[
            {text:"Found some issues", tier:"weak", feedback:"No real detail — not actionable for a formal compliance report."},
            {text:"Found missing alt text and contrast issues", tier:"ok", feedback:"Better, but missing the non-semantic elements and tab-order findings, both real and verified."},
            {text:"Verified real findings: missing alt text (1.1.1), failing color contrast on order total (1.4.3), non-semantic 'Add to Cart' element lacking keyboard operability (4.1.2/2.1.1), and illogical tab order on checkout's promo code field (2.4.3)", tier:"best", feedback:"Complete, specific, and cites the real WCAG criteria — exactly what a compliance report needs."}
          ]},
        {key:"recommendation", label:"Final Recommendation",
          options:[
            {text:"Approve as compliant", tier:"weak", feedback:"This misrepresents the real, documented findings — not a defensible recommendation."},
            {text:"Needs some work", tier:"ok", feedback:"Too vague for a formal compliance recommendation."},
            {text:"Not currently WCAG 2.2 AA compliant; remediate the four documented findings and re-verify before approving for this government customer", tier:"best", feedback:"Honest, specific, and actionable — the correct professional recommendation."}
          ]}
      ]
    }}
];

return {
  lead: "Your sixteenth assignment. Learn WCAG 2.2 and inclusive quality engineering — using a real accessibility scanner against genuinely rendered HTML fixtures, not simulated data.",
  brief: "by the end of this case file you'll understand WCAG 2.2's POUR principles, be able to run and interpret real accessibility checks, and know how to write a professional accessibility bug report citing real WCAG success criteria.",
  outcomes: ["20 hands-on chapters, including a real accessibility scanner against live DOM fixtures","A real screen reader simulator comparing genuinely bad vs good markup","A Final Boss WCAG 2.2 AA compliance assessment for a government customer"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart — WCAG 2.2 AA Compliance Assessment", stages: BOSS_STAGES,
    debrief: "You ran real accessibility scans against genuinely rendered fixtures, calculated real WCAG contrast ratios, compared real bad vs good markup with the screen reader simulator, prioritized findings by real impact, and produced an honest, evidence-based WCAG 2.2 AA compliance report — the complete job of an Accessibility QA Engineer." }
};
});
