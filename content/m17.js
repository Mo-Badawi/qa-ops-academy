/* m17. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m17", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Compatibility Testing", eyebrow:"Sector: Compatibility Foundations",
    badge:"Compatibility Recruit",
    story:"The Handler opens the compatibility module. <b>\u201cA feature that works perfectly in Chrome and breaks in Safari is still broken, recruit — for every real Safari user.\u201d</b>",
    objectives:["Define compatibility testing as a QA discipline","Understand why the same code can behave differently across environments","Recognize compatibility as a real, direct user-impact concern"],
    explainHTML:`<p><strong>Compatibility testing</strong> verifies an application works correctly across the real combinations of browsers, operating systems, devices, and screen sizes actual users have. The exact same HTML/CSS/JS can genuinely render or behave differently depending on the rendering engine interpreting it.</p>`,
    tip:"Never assume 'it works on my machine' means it works everywhere — your machine is exactly one point in a real, diverse matrix of browsers, OS versions, and devices.",
    mistake:"Testing only in the browser a QA engineer personally prefers, missing real, different behavior in browsers a significant share of actual users rely on.",
    example:"NimbusCart's real storefront (built across the earlier modules) needs to work correctly for real users on Chrome, Firefox, Safari, and Edge — not just whichever browser it was built in.",
    activity:{ type:"decision", instructions:"Decide the correct framing for compatibility testing.",
      scenario:"A teammate says 'if it works in Chrome, it works everywhere.' Is this an accurate assumption?",
      options:[
        {label:"Yes — modern browsers are all identical", correct:false, feedback:"Incorrect — different rendering engines can genuinely interpret the same code differently, even today."},
        {label:"No — different browsers use different rendering engines and can genuinely behave differently on identical code", correct:true, feedback:"Correct — real compatibility testing exists specifically because this assumption is false."},
        {label:"No — compatibility testing is unnecessary if the application uses only basic HTML", correct:false, feedback:"Incorrect — even basic HTML/CSS can render with real, meaningful differences across browsers."}
      ]},
    quiz:[
      {q:"Compatibility testing verifies an application works across...", opts:["Only one preferred browser","Browsers, systems, devices and screen sizes","Different languages, currencies and time zones of its users","Only the newest browser version"], correct:1, exp:"Compatibility testing covers the real diversity of user environments."},
      {q:"Why can identical code render differently across browsers?", opts:["Each browser downloads a different version of the page from the server","Their engines interpret the same code differently","Browsers always render identically","Only JavaScript differs, never CSS"], correct:1, exp:"Real rendering engine differences are the root cause of compatibility issues."},
      {q:"Testing only in one preferred browser risks...", opts:["Slower test runs, because one browser does all of the work","Missing failures that other users see","Faster releases with no downside","Nothing — one browser is always sufficient"], correct:1, exp:"A single browser's behavior doesn't represent the real, diverse user base."}
    ]
  },
  {
    id:"c2", num:2, title:"Browser Rendering Engines", eyebrow:"Sector: Compatibility Foundations",
    badge:"Rendering Engine Analyst",
    story:"The Handler: <b>\u201cUnder the hood, there are really only a few engines doing the actual rendering. Learn which browser uses which.\u201d</b>",
    objectives:["Understand rendering engines as the core browser component interpreting HTML/CSS","Identify which engine each major browser uses","Recognize why engine differences cause real compatibility issues"],
    explainHTML:`<p>A <strong>rendering engine</strong> is the core component that parses HTML/CSS and paints the actual page. <strong>Blink</strong> (Chrome, Edge, most other Chromium-based browsers), <strong>Gecko</strong> (Firefox), and <strong>WebKit</strong> (Safari) are the three major real engines in current use — each with genuinely different implementation details and edge-case behaviors.</p>`,
    tip:"Knowing which engine a browser uses lets you predict likely compatibility risk — Edge and Chrome (both Blink) tend to behave very similarly; Safari (WebKit) is the one most likely to diverge.",
    mistake:"Assuming Edge and Chrome need entirely separate testing effort, when they actually share the same Blink rendering engine and tend to behave very similarly.",
    example:"Safari's WebKit engine has historically had real, distinct quirks around flexbox and date input handling compared to Blink-based browsers.",
    activity:{ type:"matching", instructions:"Click a browser, then click its correct rendering engine.",
      pairs:[
        {term:"Chrome", def:"Blink"},
        {term:"Firefox", def:"Gecko"},
        {term:"Safari", def:"WebKit"},
        {term:"Microsoft Edge", def:"Blink (Chromium-based)"}
      ]},
    quiz:[
      {q:"A rendering engine's core job is to...", opts:["Manage browser bookmarks","Parse HTML/CSS and paint the actual page","Only handle JavaScript","Store cookies"], correct:1, exp:"Rendering engines handle the actual interpretation and display of page content."},
      {q:"Which two major browsers share the same rendering engine?", opts:["Safari and Firefox","Chrome and Edge (both Blink/Chromium-based)","Firefox and Safari","No two browsers share an engine"], correct:1, exp:"Edge switched to Chromium/Blink, making it very similar to Chrome."},
      {q:"Safari's engine, historically most likely to diverge from others, is...", opts:["Blink","Gecko","WebKit","Trident"], correct:2, exp:"WebKit has real, distinct historical quirks compared to Blink/Gecko."}
    ]
  },
  {
    id:"c3", num:3, title:"Chrome, Firefox, Safari &amp; Edge — Real Differences", eyebrow:"Sector: Browser-Specific Testing",
    badge:"Browser Quirk Analyst",
    story:"The Handler: <b>\u201cFour major browsers, four sets of real quirks worth knowing before you go hunting for bugs.\u201d</b>",
    objectives:["Recognize well-documented, real behavioral differences across major browsers","Understand why Safari specifically deserves extra scrutiny","Apply this knowledge to realistic bug investigation"],
    explainHTML:`<p>Real, well-documented differences: <strong>Safari</strong> has historically had distinct handling of date/time inputs, certain flexbox/grid edge cases, and stricter default privacy/storage restrictions. <strong>Firefox</strong> sometimes differs in default form-control styling. <strong>Chrome/Edge</strong> (shared Blink engine) are usually the most similar to each other of the four.</p>`,
    tip:"When a bug report says 'only happens on Mac,' investigate Safari specifically first — macOS's default browser and its real, distinct WebKit quirks are a common, worth-checking-first culprit.",
    mistake:"Assuming a 'Mac-only' bug report means an operating system issue, when it's often actually a Safari-specific (WebKit) rendering difference, easily confirmed on any OS running Safari or a WebKit-based test.",
    example:"A checkout date-picker behaving differently on Safari than Chrome is a classic, real, well-documented compatibility pattern worth specifically investigating.",
    activity:{ type:"decision", instructions:"Decide the correct investigation approach for this bug report.",
      scenario:"A bug report says 'checkout's date field looks broken, only on my Mac.' What's the most efficient first investigation step?",
      options:[
        {label:"Assume it's an unrelated macOS operating system bug and escalate to OS-level investigation", correct:false, feedback:"Incorrect — this jumps past the more likely, faster-to-confirm explanation."},
        {label:"Check specifically whether this reproduces in Safari (WebKit), since Mac's default browser and its real, distinct date-input quirks are the most likely, fastest-to-confirm explanation", correct:true, feedback:"Correct — Safari-specific investigation is the efficient, well-informed first step for this exact pattern."},
        {label:"Dismiss the report since it only affects one operating system", correct:false, feedback:"Incorrect — a real browser-specific bug affecting even one browser's real users still deserves investigation."}
      ]},
    quiz:[
      {q:"A 'Mac-only' bug report most often actually indicates...", opts:["An unrelated macOS-specific issue every time","A difference in Safari's engine","Nothing worth investigating","A missing font that Apple does not allow on web pages"], correct:1, exp:"Safari-specific investigation is usually the efficient first step for this pattern."},
      {q:"Which browsers tend to be MOST similar to each other?", opts:["Safari and Firefox","Chrome and Edge","Safari and Chrome on a Mac","None are ever similar"], correct:1, exp:"Shared engines mean shared rendering behavior in most cases."},
      {q:"Why not dismiss a bug affecting only one browser's real users?", opts:["Single-browser bugs never matter","Real users of that browser are still genuinely affected by a real defect","All browsers must be affected for a bug to count","This is always a duplicate report"], correct:1, exp:"Any real browser's user base deserves genuine consideration."}
    ]
  },
  {
    id:"c4", num:4, title:"Real Environment Inspector — This Browser's Real Info", eyebrow:"Sector: Real Compatibility Lab",
    badge:"Environment Inspector",
    story:"The Handler: <b>\u201cStop imagining a browser environment. Read the REAL one you're using right now.\u201d</b>",
    objectives:["Read real browser/OS/screen information from the actual running environment","Understand navigator and screen APIs as real compatibility testing tools","Connect this to browser developer tools"],
    explainHTML:`<p>This lab reads REAL properties of the actual browser rendering this page right now: <code>navigator.userAgent</code>, real viewport dimensions (<code>window.innerWidth/innerHeight</code>), real screen resolution (<code>screen.width/height</code>), and real <code>devicePixelRatio</code> — genuine data, not a simulated example environment.</p>`,
    tip:"These exact real properties (userAgent, screen dimensions, pixel ratio) are exactly what professional QA engineers inspect via real browser developer tools during compatibility investigation.",
    mistake:"Assuming your own development environment's screen size and browser represent what real users actually have — the real diversity is far broader than any one QA engineer's personal setup.",
    example:"A responsive layout bug that only appears at a specific real devicePixelRatio (common on certain real devices) is exactly the kind of thing this real inspection approach helps catch.",
    activity:{ type:"envinspector", instructions:"Run the real environment inspector to see genuine data about the browser currently running this page.",
      task:"Click Inspect Real Environment to read your actual browser's real properties."},
    quiz:[
      {q:"navigator.userAgent provides...", opts:["The screen size and the location of the person using it","The browser and system running the page","Only the operating system name","Nothing useful for compatibility testing"], correct:1, exp:"userAgent is a genuine, real browser-provided identification string."},
      {q:"Why might devicePixelRatio matter for compatibility testing?", opts:["It limits how many elements a browser is able to draw on one screen","Images can look sharp or blurry because of it","It only affects battery life","It's the same on every device"], correct:1, exp:"Pixel ratio genuinely affects real visual rendering across devices."},
      {q:"Why read the REAL environment instead of just imagining a typical one?", opts:["Browsers hide their real name from any page that does not ask for it","Your own setup is not what all users have","Real inspection is never necessary","Only automated tools should ever check this"], correct:1, exp:"Real data grounds testing in actual, not assumed, conditions."}
    ]
  },
  {
    id:"c5", num:5, title:"Operating System Differences", eyebrow:"Sector: Cross-Platform Foundations",
    badge:"OS Compatibility Analyst",
    story:"The Handler: <b>\u201cThe same browser can still behave differently depending on the OS underneath it.\u201d</b>",
    objectives:["Understand how OS-level differences affect web application behavior","Recognize Windows, macOS, and Linux-specific considerations","Apply this to font rendering and file handling differences"],
    explainHTML:`<p>Even the SAME browser can render slightly differently across operating systems — font rendering/anti-aliasing genuinely differs between Windows and macOS, default file dialogs look and behave differently, and keyboard shortcuts (Ctrl vs Cmd) differ by real OS convention.</p>`,
    tip:"When documenting a compatibility bug, always note the specific OS alongside the browser — 'Chrome on Windows 11' and 'Chrome on macOS' are genuinely two different real test conditions, even with the identical browser.",
    mistake:"Documenting a compatibility bug with only the browser name, omitting the real operating system — losing information that could be essential to reproducing or understanding the issue.",
    example:"A font rendering difference making NimbusCart's text look slightly bolder on Windows than macOS, even in the identical Chrome browser, is a real, OS-level rendering difference.",
    activity:{ type:"matching", instructions:"Click an OS, then click a real, relevant compatibility consideration.",
      pairs:[
        {term:"Windows", def:"Different default font rendering/anti-aliasing than macOS"},
        {term:"macOS", def:"Cmd key used instead of Ctrl for common keyboard shortcuts"},
        {term:"Linux", def:"Greater diversity of desktop environments and default font sets"},
        {term:"Documenting OS alongside browser", def:"Essential — 'Chrome on Windows' and 'Chrome on macOS' are genuinely different test conditions"}
      ]},
    quiz:[
      {q:"Can the SAME browser render differently across operating systems?", opts:["No, browsers are OS-independent","Yes, fonts and other details differ", "Only mobile OS differences matter","Yes, but only when the two systems use different screen sizes"], correct:1, exp:"OS-level rendering differences are real, even within the identical browser."},
      {q:"Why document OS alongside browser in a compatibility bug report?", opts:["The developer needs the system to choose the right branch to fix","The same browser can differ between systems","Only the browser name ever matters","OS information is never useful for reproduction"], correct:1, exp:"Complete environment documentation aids real reproduction and understanding."},
      {q:"A real, common OS-level difference is...", opts:["Ctrl vs Cmd for common keyboard shortcuts","No OS-level differences actually exist","Only mobile operating systems have real differences","File dialogs are always identical across OSes"], correct:0, exp:"Keyboard shortcut conventions are a real, well-known OS difference."}
    ]
  },
  {
    id:"c6", num:6, title:"Android vs iOS Compatibility", eyebrow:"Sector: Cross-Platform Foundations",
    badge:"Mobile Compatibility Analyst",
    story:"The Handler: <b>\u201cYou covered Android and iOS testing deeply in the mobile module. Now apply it through a compatibility lens specifically.\u201d</b>",
    objectives:["Reinforce Android vs iOS differences from a compatibility testing lens","Recognize mobile browser engine considerations","Connect to the mobile module's testing foundations"],
    explainHTML:`<p>From a compatibility lens: iOS requires ALL browsers (including Chrome for iOS) to actually use Apple's WebKit engine underneath, per Apple's platform policy — so 'Chrome on iOS' behaves much more like Safari than like 'Chrome on Android.' Android's real browser diversity (various OEM browsers, real WebView versions) creates its own genuine fragmentation.</p>`,
    tip:"'Chrome on iOS' is a real, important exception to the usual engine-based assumption — it's WebKit underneath, not Blink, due to Apple's platform requirement.",
    mistake:"Assuming 'Chrome on iOS' behaves like 'Chrome on Android' since they share a name — they actually use completely different real rendering engines underneath.",
    example:"A flexbox quirk affecting Safari on iOS would likely also affect Chrome on iOS, since both genuinely run on the same real underlying WebKit engine.",
    activity:{ type:"decision", instructions:"Decide the correct expectation for this scenario.",
      scenario:"A known Safari-specific rendering quirk exists on iOS. Would you expect 'Chrome for iOS' to also be affected?",
      options:[
        {label:"No — Chrome for iOS uses the Blink engine, just like Chrome on other platforms", correct:false, feedback:"Incorrect — Apple requires ALL iOS browsers to use WebKit underneath; 'Chrome for iOS' is not actually running Blink."},
        {label:"Yes — Chrome for iOS is required by Apple to use WebKit underneath, so it likely shares the same real quirk as Safari on iOS", correct:true, feedback:"Correct — this is a genuinely important, real exception to the usual browser-name-based engine assumption."},
        {label:"There's no way to know without checking every single browser separately, with no real underlying pattern", correct:false, feedback:"Incorrect — the real WebKit-on-iOS requirement provides a genuine, predictable pattern here."}
      ]},
    quiz:[
      {q:"On iOS, Apple requires all browsers to use which engine underneath?", opts:["Blink","Gecko","WebKit","Each browser uses its own engine freely"], correct:2, exp:"This is a real, important Apple platform policy."},
      {q:"Why might 'Chrome for iOS' and 'Chrome for Android' behave differently despite sharing a name?", opts:["They never actually differ","On iOS it has long used Apple's engine","On Android it blocks scripts until the user accepts them","This is a myth with no real basis"], correct:1, exp:"The underlying engine, not the browser name, determines real rendering behavior."},
      {q:"A layout is right in desktop Chrome's phone view and wrong on an iPhone. Why?", opts:["The phone view shows the page without its style sheet","The iPhone uses a different engine","The iPhone downloads a simplified version of every page","Desktop Chrome cannot show pages narrower than 500 pixels"], correct:1, exp:"The phone view changes size and touch, but the engine is still Chrome's. Only WebKit shows what Safari does."}
    ]
  },
  {
    id:"c7", num:7, title:"Responsive Design &amp; Breakpoints", eyebrow:"Sector: Responsive Testing",
    badge:"Responsive Design Analyst",
    story:"The Handler: <b>\u201cA responsive layout isn't 'desktop plus mobile.' It's a whole real spectrum of widths.\u201d</b>",
    objectives:["Understand responsive design and CSS breakpoints","Recognize common breakpoint ranges","Apply testing at breakpoint boundaries specifically"],
    explainHTML:`<p><strong>Responsive design</strong> adapts layout based on real viewport width via CSS <strong>breakpoints</strong> — common ranges roughly: mobile (under ~600px), tablet (~600-1024px), desktop (above ~1024px), though exact values vary by application. The real risk zone is right AT a breakpoint boundary, where layout can genuinely break or look awkward.</p>`,
    tip:"Test a few pixels on EITHER SIDE of each real breakpoint, not just comfortably within a range — boundary behavior is exactly where responsive layout bugs tend to hide.",
    mistake:"Testing only comfortably 'mobile-sized' and comfortably 'desktop-sized' viewports, missing real layout breakage right at the actual breakpoint transition.",
    example:"NimbusCart's real product grid (the Selenium module) should be checked right at its breakpoint boundary to confirm it transitions from grid to single-column cleanly, not with an awkward in-between state.",
    activity:{ type:"decision", instructions:"Decide the correct responsive testing approach.",
      scenario:"A product grid has a CSS breakpoint at 768px width. Where's the highest-value place to focus testing?",
      options:[
        {label:"Only at 375px (clearly mobile) and 1440px (clearly desktop)", correct:false, feedback:"Incorrect — this misses the actual breakpoint transition zone where real layout bugs are most likely to hide."},
        {label:"Right around 768px specifically — testing at 767px, 768px, and 769px to check the actual transition", correct:true, feedback:"Correct — boundary testing at the real breakpoint is exactly where responsive bugs are most likely to surface."},
        {label:"Only at exactly 768px, skipping the surrounding values entirely", correct:false, feedback:"Incorrect — checking both sides of the boundary (not just the exact value) reveals the actual transition behavior."}
      ]},
    quiz:[
      {q:"CSS breakpoints define...", opts:["Fixed page load times","Viewport width thresholds where layout adapts","Only color scheme changes","JavaScript execution points"], correct:1, exp:"Breakpoints trigger real layout adaptation at specific widths."},
      {q:"Where do responsive layout bugs most commonly hide?", opts:["Comfortably within a single size range","Right at breakpoint boundary transitions","Only in print stylesheets","Nowhere — responsive layouts never break"], correct:1, exp:"Boundary transitions are the real risk zone worth focused testing."},
      {q:"Testing at 767px, 768px, and 769px around a 768px breakpoint is valuable because...", opts:["It proves that the layout works at every width below 768px","It shows both sides of the change","Only the exact breakpoint value matters","This wastes testing time with no benefit"], correct:1, exp:"Boundary-focused testing catches exactly the bugs most likely to occur there."}
    ]
  },
  {
    id:"c8", num:8, title:"Real Screen Resolution &amp; Viewport Lab", eyebrow:"Sector: Real Compatibility Lab",
    badge:"Resolution Analyst",
    story:"The Handler: <b>\u201cResize this real window and watch the real numbers change, live.\u201d</b>",
    objectives:["Observe real viewport dimensions changing as the browser window resizes","Understand the real difference between viewport size and screen resolution","Apply real resize observation to responsive testing"],
    explainHTML:`<p>This lab reads REAL, live viewport dimensions via <code>window.innerWidth/innerHeight</code>, updating genuinely as you resize your actual browser window — distinct from <code>screen.width/height</code>, which reflects your real physical/virtual monitor resolution regardless of how large the browser window itself is.</p>`,
    tip:"Viewport size (window.innerWidth) is what CSS breakpoints actually respond to — not the physical screen resolution, which can be much larger than any one browser window.",
    mistake:"Confusing screen resolution with viewport size — a huge 4K monitor can still have a browser window (and therefore viewport) sized quite small.",
    example:"Resizing your real browser window narrower while this lab is open will show the real, live viewport width changing — try it and watch the actual numbers update.",
    activity:{ type:"envinspector", instructions:"Run the real environment inspector again, then try resizing your browser window and re-run it to see the real, live viewport change.",
      task:"Click Inspect Real Environment, note the real viewport width, then resize your browser and inspect again to see it genuinely change."},
    quiz:[
      {q:"window.innerWidth reflects...", opts:["The physical monitor's total resolution","The current width of the viewport","The width of the screen, without the space for scroll bars","Only the operating system's display setting"], correct:1, exp:"innerWidth is the real, live viewport dimension CSS breakpoints respond to."},
      {q:"Can a large 4K monitor still have a small viewport?", opts:["No, viewport always matches monitor resolution","Yes, when the window is small","Only on mobile devices","Yes, but only when the browser is set to a zoom of 50 percent"], correct:1, exp:"Viewport size depends on window size, not just physical screen resolution."},
      {q:"CSS breakpoints respond to...", opts:["Screen resolution only, never viewport size","The real, current viewport width","A fixed default value","Only the operating system"], correct:1, exp:"Viewport width is what actually triggers responsive breakpoint behavior."}
    ]
  },
  {
    id:"c9", num:9, title:"Device Types: Desktop, Tablet &amp; Beyond", eyebrow:"Sector: Device Compatibility",
    badge:"Device Type Analyst",
    story:"The Handler: <b>\u201cThe real device landscape isn't just phone vs desktop anymore. Foldables and ultra-wide monitors are real, too.\u201d</b>",
    objectives:["Recognize the real diversity of device form factors","Understand foldable and ultra-wide monitor considerations","Apply appropriate testing priority based on real usage data"],
    explainHTML:`<p>Beyond standard desktop/tablet/phone, real device diversity includes: <strong>foldable devices</strong> (which can genuinely change effective screen dimensions mid-session), <strong>ultra-wide monitors</strong> (where content can look oddly narrow or excessively stretched), and very <strong>small screens</strong> (older or budget devices with genuinely limited real estate).</p>`,
    tip:"Prioritize device type testing using real analytics on what your actual users have, exactly like the mobile module's device coverage lesson — don't guess which form factors matter most.",
    mistake:"Testing only 'standard' phone and desktop sizes, missing real, growing categories like foldables and ultra-wide monitors that a meaningful share of real users may actually have.",
    example:"A foldable device unfolding mid-session genuinely changes the real viewport dimensions live — a scenario worth at least conceptually considering for a truly robust responsive design.",
    activity:{ type:"matching", instructions:"Click a device type, then click its correct real testing consideration.",
      pairs:[
        {term:"Foldable device", def:"Can genuinely change effective screen dimensions mid-session when unfolded"},
        {term:"Ultra-wide monitor", def:"Content can look oddly narrow or excessively stretched if not designed for it"},
        {term:"Small screen (older/budget device)", def:"Genuinely limited real estate requiring careful content prioritization"},
        {term:"Prioritizing device coverage", def:"Should be guided by real usage analytics, not guesswork"}
      ]},
    quiz:[
      {q:"A foldable device's key real testing consideration is...", opts:["Nothing unique to test","Effective screen dimensions can genuinely change mid-session when unfolded","Foldables always behave exactly like standard phones","Foldables don't need any testing"], correct:1, exp:"Dynamic dimension changes are a genuine foldable-specific concern."},
      {q:"Ultra-wide monitors risk content that...", opts:["Always looks perfect by default","Looks too narrow or too stretched","Never has any real display concerns","Loads more slowly because there is more of it to draw"], correct:1, exp:"Extreme aspect ratios can reveal real design gaps."},
      {q:"How should device type testing priority be determined?", opts:["By price, starting with the most expensive devices","By the devices your users have","Only the newest devices matter","Testing every possible device equally is always required"], correct:1, exp:"Data-driven prioritization remains the professional standard."}
    ]
  },
  {
    id:"c10", num:10, title:"Browser Developer Tools", eyebrow:"Sector: Compatibility Tooling",
    badge:"DevTools Analyst",
    story:"The Handler: <b>\u201cYour browser's built-in developer tools are the real, free, always-available compatibility testing toolkit.\u201d</b>",
    objectives:["Understand browser developer tools' compatibility testing capabilities","Recognize device emulation, network throttling, and console inspection features","Apply devtools to a realistic compatibility investigation"],
    explainHTML:`<p>Real browser DevTools (available free in every major browser) provide: device emulation (simulating different viewport sizes), network throttling (simulating slow connections, connecting to the performance module's lessons), the Console (inspecting real JavaScript errors), and the Elements panel (inspecting real, live computed CSS — exactly what this module's earlier real labs used programmatically).</p>`,
    tip:"DevTools' device emulation is a genuinely useful FIRST pass for responsive testing, but remember (the mobile module's lesson) that emulation has real limits — final verification on real devices still matters for anything hardware-dependent.",
    mistake:"Treating DevTools' device emulation as a complete substitute for real device testing, missing genuinely hardware-dependent behaviors emulation can't fully replicate.",
    example:"This module's Real Environment Inspector reads exactly the kind of real data (userAgent, viewport size) you'd also find in DevTools' own real, live inspection panels.",
    activity:{ type:"decision", instructions:"Decide the correct use of browser DevTools in a compatibility workflow.",
      scenario:"A QA engineer wants to check how a layout looks on a small phone viewport. What's the appropriate use of DevTools here?",
      options:[
        {label:"Use DevTools' device emulation as a genuinely useful fast first check, but plan real device verification before final release for anything hardware-dependent", correct:true, feedback:"Correct — this correctly balances DevTools' real speed advantage with its real, known limitations."},
        {label:"Only ever trust DevTools emulation and never verify on a real device", correct:false, feedback:"Incorrect — this repeats the mobile module's warning about emulation's real limits for hardware-dependent behavior."},
        {label:"Avoid DevTools entirely and only ever test on real physical devices", correct:false, feedback:"Incorrect — this misses DevTools' genuine speed and convenience advantage for a fast, valid first pass."}
      ]},
    quiz:[
      {q:"Browser DevTools' device emulation is best used as...", opts:["A complete replacement for all real device testing","A quick first check before real devices","A final check, after the site was tested on real devices","Only useful for desktop testing"], correct:1, exp:"This balances real speed benefits against real, known limitations."},
      {q:"The DevTools Console is primarily used to...", opts:["Change the CSS breakpoint values permanently","Inspect real JavaScript errors and log output","Only view network requests","Edit HTML files directly"], correct:1, exp:"The Console is the real tool for JavaScript error/log inspection."},
      {q:"You throttle DevTools to a slow connection. What should you look for?", opts:["Whether the server uses less memory for each request","What users see while they wait","Whether the layout matches the design at every breakpoint","Whether the browser reports a different user agent to the site"], correct:1, exp:"A slow network shows missing loading states, double submits and timeouts that a fast office connection hides."}
    ]
  },
  {
    id:"c11", num:11, title:"Browser Emulation vs Real Devices", eyebrow:"Sector: Testing Strategy",
    badge:"Emulation Strategist",
    story:"The Handler: <b>\u201cKnow exactly when emulation is enough, and when only a real device will do.\u201d</b>",
    objectives:["Understand when browser/device emulation is sufficient","Recognize when real device testing is genuinely required","Apply this decision framework to realistic scenarios"],
    explainHTML:`<p>Emulation is genuinely sufficient for: layout/responsive checks, basic functional flows, and quick iteration during development. Real devices are genuinely required for: actual touch gesture behavior, real camera/GPS/biometric integration (the mobile module), real battery/performance characteristics, and final release sign-off for anything hardware-dependent.</p>`,
    tip:"A good rule of thumb: if the concern is purely about LAYOUT, emulation is usually sufficient; if it involves real HARDWARE behavior, plan for real device verification.",
    mistake:"Relying entirely on emulation for a hardware-dependent feature (like NimbusCart's biometric login from the mobile module), missing genuine differences only a real device can reveal.",
    example:"NimbusCart's biometric login (the mobile module) genuinely needs real device testing; its responsive product grid layout can be reasonably validated via emulation first.",
    activity:{ type:"sorting", instructions:"Sort each testing need into Emulation Sufficient or Real Device Required.",
      buckets:["Emulation Sufficient","Real Device Required"],
      items:[
        {label:"Checking product grid layout at a mobile viewport width", bucket:0},
        {label:"Verifying biometric login actually works", bucket:1},
        {label:"Quick iteration during active development", bucket:0},
        {label:"Verifying real battery drain behavior", bucket:1},
        {label:"Basic functional flow check (login, add to cart)", bucket:0},
        {label:"Final release sign-off for a hardware-dependent feature", bucket:1}
      ]},
    quiz:[
      {q:"Emulation is generally sufficient for...", opts:["Real camera/biometric integration testing","Layout/responsive checks and quick iteration during development","Real battery behavior verification","Final hardware-dependent release sign-off"], correct:1, exp:"Emulation excels at layout and rapid iteration checks."},
      {q:"Real device testing is genuinely required for...", opts:["Every single test, with no exceptions","Camera, GPS, biometrics and battery","Nothing — emulation always suffices","Forms, menus and pages that have more than one column"], correct:1, exp:"Hardware-dependent behavior needs real device verification."},
      {q:"You must check a new page grid and a fingerprint login. What needs a real phone?", opts:["The page grid, because emulators cannot resize a page","The fingerprint login","Both, because emulators are not reliable for any kind of test","Neither, because an emulator behaves the same as a real phone"], correct:1, exp:"Emulation is usually enough for layout. Hardware such as a fingerprint reader needs a real device."}
    ]
  },
  {
    id:"c12", num:12, title:"Real Device Testing &amp; Cloud Device Farms", eyebrow:"Sector: Compatibility Tooling",
    badge:"Device Farm Analyst",
    story:"The Handler: <b>\u201cNobody owns every real device in existence. That's exactly what cloud device farms solve.\u201d</b>",
    objectives:["Understand cloud device farms conceptually","Recognize BrowserStack and LambdaTest as real, well-known industry platforms","Connect this to the mobile module's device farm concept"],
    explainHTML:`<p><strong>Cloud device farms</strong> (like <strong>BrowserStack</strong> and <strong>LambdaTest</strong>, both real, well-known industry platforms) provide remote access to real physical devices and real browser/OS combinations over the cloud — letting a team test against genuine hardware without owning every device themselves, exactly the concept introduced in the mobile module.</p>`,
    tip:"Cloud device farms are especially valuable for the LAST-MILE verification step (real hardware confirmation) after emulation-based development iteration — not a full replacement for either approach.",
    mistake:"Assuming a small team can realistically own enough real devices to cover meaningful compatibility needs, when cloud device farms exist specifically to solve this real, common constraint.",
    example:"NimbusCart's compatibility strategy could realistically use a cloud device farm for final real-device verification across its full target browser/OS/device matrix before a major release.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct meaning.",
      pairs:[
        {term:"Cloud device farm", def:"Remote access to real physical devices/browsers over the cloud, without owning them"},
        {term:"BrowserStack", def:"A real, well-known industry cloud testing platform"},
        {term:"LambdaTest", def:"Another real, well-known industry cloud testing platform"},
        {term:"Last-mile verification", def:"Final real-hardware confirmation after emulation-based development iteration"}
      ]},
    quiz:[
      {q:"Cloud device farms solve the real problem of...", opts:["Slow internet connections","Using real devices without buying them all","Writing test automation code","Running unit tests in parallel on many servers at once"], correct:1, exp:"This is the core value proposition of device farms."},
      {q:"BrowserStack and LambdaTest are...", opts:["Fictional example tools with no real basis","Real, well-known industry cloud testing platforms","Only used for performance testing","Browser rendering engines"], correct:1, exp:"Both are genuine, established industry tools."},
      {q:"Cloud device farms are especially valuable for...", opts:["Replacing all emulation entirely","A final check on real hardware","Writing requirements","The first run of a new layout, before it is tried in an emulator"], correct:1, exp:"They complement, rather than replace, earlier-stage emulation."}
    ]
  },
  {
    id:"c13", num:13, title:"Real Storage Lab — Cookies, LocalStorage &amp; SessionStorage", eyebrow:"Sector: Real Compatibility Lab",
    badge:"Storage Inspector",
    story:"The Handler: <b>\u201cThis lab reads and writes REAL browser storage — the actual cookies and storage of the browser you're using right now.\u201d</b>",
    objectives:["Understand cookies, localStorage, and sessionStorage as distinct real browser storage mechanisms","Read and write REAL storage values in the actual running browser","Recognize compatibility considerations for each storage type"],
    explainHTML:`<p><strong>Cookies</strong> are sent with every real HTTP request and have real size/expiration constraints. <strong>localStorage</strong> persists genuinely across real browser sessions until explicitly cleared. <strong>sessionStorage</strong> persists only for the real current tab's session. This lab reads and writes REAL values in the actual browser executing this page — not simulated data.</p>`,
    tip:"Some real browsers/modes (like Safari's Intelligent Tracking Prevention, or any browser's private/incognito mode) impose real, genuine restrictions on storage persistence worth specifically testing for.",
    mistake:"Assuming storage behaves identically across all real browsers and modes, missing genuine restrictions some browsers impose (like reduced localStorage persistence in certain privacy modes).",
    example:"NimbusCart's real JWT token storage approach (the earlier modules) depends on real, correctly-functioning browser storage — exactly what this lab lets you genuinely inspect.",
    activity:{ type:"storagelab", instructions:"Use the real storage lab to write and read genuine values in localStorage and sessionStorage of this actual browser.",
      task:"Set a real test value in localStorage, then read it back to confirm it was genuinely stored."},
    quiz:[
      {q:"Cookies are distinct from localStorage because they...", opts:["Can hold much more data and never expire on their own","Are sent with every request to the site","Only work on mobile","Can't store any data at all"], correct:1, exp:"Cookies' HTTP-transmission behavior is a real, distinguishing characteristic."},
      {q:"sessionStorage persists...", opts:["Forever, across all future sessions","Only for the real current tab's session","Only on mobile devices","Identically to localStorage in every way"], correct:1, exp:"sessionStorage is genuinely scoped to the current tab/session."},
      {q:"Why test storage behavior across different real browsers/modes?", opts:["Storage always behaves identically everywhere","Some modes limit or clear stored data","Some browsers share stored data between two different websites","Only cookies ever have restrictions"], correct:1, exp:"Real privacy features can genuinely affect storage behavior differently."}
    ]
  },
  {
    id:"c14", num:14, title:"Cache Behavior &amp; Cache-Busting", eyebrow:"Sector: Compatibility Foundations",
    badge:"Cache Analyst",
    story:"The Handler: <b>\u201cA customer sees the old broken version of the page and swears the fix isn't deployed. It's cache, almost every time.\u201d</b>",
    objectives:["Understand browser caching's compatibility testing implications","Recognize cache-busting techniques","Apply cache-awareness to real bug investigation"],
    explainHTML:`<p>Browser caching stores previously-downloaded assets (JS, CSS, images) to speed up repeat visits — but this means a genuinely deployed fix can appear 'not fixed' to a user whose browser is still serving a real, cached, outdated version. <strong>Cache-busting</strong> (versioned filenames, cache-control headers) forces browsers to fetch the real, current version.</p>`,
    tip:"When a user reports a bug that 'should be fixed,' always ask them to hard-refresh (or test yourself in an incognito/private window) before assuming the fix genuinely didn't deploy.",
    mistake:"Assuming a deployed fix is broken based on a user's report, without first ruling out real browser caching serving a stale, outdated version.",
    example:"NimbusCart's real CI/CD pipeline (the CI/CD module) deploying a genuine fix doesn't guarantee every real user's browser immediately fetches the new version without proper cache-busting in place.",
    activity:{ type:"decision", instructions:"Decide the correct first investigation step for this scenario.",
      scenario:"A user reports that a bug fix, confirmed deployed via the real CI/CD pipeline, 'still isn't working' for them. What's the most efficient first step?",
      options:[
        {label:"Immediately assume the deployment failed and roll it back", correct:false, feedback:"Incorrect — this skips a fast, common, and easy-to-rule-out explanation first."},
        {label:"Ask the user to hard-refresh or test in a private/incognito window first, to rule out real browser caching serving a stale version", correct:true, feedback:"Correct — this is a fast, common real explanation worth ruling out before assuming a deployment failure."},
        {label:"Escalate immediately to the DevOps team without any further investigation", correct:false, feedback:"Incorrect — a quick, simple check should happen before escalating."}
      ]},
    quiz:[
      {q:"Browser caching can cause a genuinely deployed fix to appear...", opts:["Always immediately visible to every user","Still broken to users whose browser is serving a stale, cached version","Impossible to ever deploy","Only relevant to images"], correct:1, exp:"Caching is a real, common cause of this exact symptom."},
      {q:"Cache-busting techniques include...", opts:["Deleting the deployment entirely","Putting a version in the file name","Sending each file twice so that the second copy replaces the first","Asking users to buy new devices"], correct:1, exp:"These are real, standard technical solutions to caching staleness."},
      {q:"Before assuming a deployment failed, a fast first check is...", opts:["Immediate rollback","Asking the user to hard-refresh or testing in a private window","Escalating without investigation","Nothing — assume deployment failure immediately"], correct:1, exp:"Ruling out caching is quick and often resolves the apparent mystery."}
    ]
  },
  {
    id:"c15", num:15, title:"Progressive Web Apps (PWA)", eyebrow:"Sector: Modern Web Compatibility",
    badge:"PWA Analyst",
    story:"The Handler: <b>\u201cA PWA blurs the line between website and installed app. Compatibility testing needs its own considerations here.\u201d</b>",
    objectives:["Understand Progressive Web Apps conceptually","Recognize PWA-specific compatibility considerations","Understand installation and offline behavior testing"],
    explainHTML:`<p>A <strong>Progressive Web App (PWA)</strong> is a website that can be genuinely installed like a native app (via a real manifest file and service worker), supporting offline functionality and home-screen installation. Compatibility testing for PWAs needs to verify real installation behavior AND real offline functionality — both genuinely vary across browsers/platforms (Safari's PWA support has real, historical differences from Chrome's).</p>`,
    tip:"Always test a PWA's real offline behavior specifically (the internship module's crisis-sprint offline lesson applies directly) — a broken offline experience defeats one of a PWA's core real value propositions.",
    mistake:"Testing a PWA's installation flow but never verifying its actual offline behavior, missing one of the core real capabilities a PWA is supposed to provide.",
    example:"NimbusCart as a real PWA would need its offline checkout error-handling (the internship module) verified specifically within the installed PWA context, not just the regular browser tab.",
    activity:{ type:"decision", instructions:"Decide the correct PWA compatibility testing priority.",
      scenario:"A team tests a new PWA's installation flow on multiple browsers but skips testing its offline behavior. Is this sufficient PWA compatibility testing?",
      options:[
        {label:"Yes — installation is the only real PWA-specific concern worth testing", correct:false, feedback:"Incorrect — offline functionality is one of a PWA's core real value propositions and deserves equal real verification."},
        {label:"No — offline behavior is a core real PWA capability that also needs specific verification, not just installation", correct:true, feedback:"Correct — both installation AND offline behavior are genuine, essential PWA compatibility concerns."},
        {label:"Yes, since offline behavior is identical to regular browser tab behavior", correct:false, feedback:"Incorrect — offline behavior within an installed PWA context can genuinely differ from a regular browser tab."}
      ]},
    quiz:[
      {q:"A PWA's real, defining capabilities include...", opts:["Only visual design changes","Installation like a native app and offline functionality","Only faster loading, nothing else","No real difference from a regular website"], correct:1, exp:"Installability and offline support are PWAs' core, genuine capabilities."},
      {q:"Why test offline behavior specifically for a PWA?", opts:["App stores test it before a PWA is allowed to be installed","Working offline is one of its main promises","Offline behavior is always identical everywhere","PWAs never actually work offline"], correct:1, exp:"This is a defining, testable PWA capability."},
      {q:"A PWA loses its connection during checkout. What is the best behavior?", opts:["Show the order as confirmed and hide the problem","Keep the order and say what happens next","Empty the cart so that the order cannot be sent twice","Show the browser's own error page until the network returns"], correct:1, exp:"The user should keep the cart, know that the order is not placed yet, and get a safe way to try again."}
    ]
  },
  {
    id:"c16", num:16, title:"Real Visual Regression Lab — Layout Diff", eyebrow:"Sector: Real Compatibility Lab",
    badge:"Visual Regression Analyst",
    story:"The Handler: <b>\u201cA release just went out. This lab genuinely measures whether the real layout shifted.\u201d</b>",
    objectives:["Understand visual regression testing conceptually","Run a genuine, measurement-based layout comparison between two real fixture versions","Detect real element overlaps, shifts, and missing elements"],
    explainHTML:`<p>This lab renders two REAL versions of a product card fixture ('before' and 'after' a hypothetical release) and uses real <code>getBoundingClientRect()</code> measurements to genuinely detect layout differences — overlapping elements, shifted positions, or missing elements — a real, measurement-based visual regression check, not a fabricated example.</p>`,
    tip:"Automated visual regression tools (commercially, often pixel-based) exist specifically because manually eyeballing every release for subtle layout shifts doesn't scale — this lab demonstrates the same underlying principle using real DOM measurement.",
    mistake:"Relying only on manual visual review to catch layout regressions across releases, missing subtle shifts that a systematic, measurement-based comparison would genuinely catch.",
    example:"A CSS change that accidentally causes a button to overlap with a price label is exactly the kind of real regression this lab's genuine measurement comparison is built to detect.",
    activity:{ type:"visualdiff", instructions:"Run the real layout diff between the 'before' and 'after' product card fixtures.",
      task:"Click Run Visual Diff to genuinely measure and compare the two real rendered fixtures."},
    quiz:[
      {q:"This lab's visual regression check is based on...", opts:["A fabricated, pre-written example finding","Measured positions of two rendered versions","A list of differences that was written before the lab was built","A simple color comparison only"], correct:1, exp:"This is a real, measurement-based comparison, not simulated data."},
      {q:"Why do commercial visual regression tools exist?", opts:["Manual review scales perfectly fine at any size","Manually eyeballing every release for subtle layout shifts doesn't scale reliably","Visual regressions never actually happen","Only for very small applications"], correct:1, exp:"Systematic, automated comparison addresses a genuine real scaling problem."},
      {q:"An element overlapping another after a CSS change is an example of...", opts:["A change that needs a new baseline before anyone looks at it","A regression that measuring can detect","Something automated tools can never catch","Irrelevant to compatibility testing"], correct:1, exp:"Overlap detection is a genuine, valuable visual regression check."}
    ]
  },
  {
    id:"c17", num:17, title:"Investigating a Real Browser-Specific Bug", eyebrow:"Sector: Applied Practice",
    badge:"Cross-Browser Investigator",
    story:"The Handler: <b>\u201cA real bug report just came in: 'checkout button overlaps the total on Safari only.' Investigate it properly.\u201d</b>",
    objectives:["Apply systematic browser-specific bug investigation","Distinguish a genuine browser-specific CSS issue from an unrelated cause","Practice the investigation discipline from the CI/CD module"],
    explainHTML:`<p>Investigating a browser-specific bug means: confirming real reproduction in the reported browser, checking whether it reproduces in OTHER browsers too (ruling out a universal bug), and identifying the specific real CSS/JS feature likely causing the divergence (often flexbox/grid edge cases, historically common in Safari specifically).</p>`,
    tip:"Before assuming a 'Safari-only' bug is genuinely Safari-specific, confirm it does NOT reproduce in other browsers — sometimes a reported 'Safari-only' bug is actually universal, just noticed first by a Safari user.",
    mistake:"Assuming a bug report's stated browser is definitely the full scope of the real issue, without confirming it in other browsers to rule out a broader, universal problem.",
    example:"This exact investigation discipline mirrors the CI/CD module's pipeline failure investigation lesson — read real evidence, don't assume, confirm before concluding.",
    activity:{ type:"decision", instructions:"Decide the correct investigation approach for this bug report.",
      scenario:"A report says 'checkout button overlaps the total, Safari only.' What's the correct first investigation step?",
      options:[
        {label:"Assume it's definitely Safari-specific and immediately start researching WebKit flexbox quirks", correct:false, feedback:"Incorrect — confirming the actual scope first (does it reproduce elsewhere too?) should come before diagnosing a specific cause."},
        {label:"First confirm real reproduction in Safari, then check whether it ALSO reproduces in other browsers, to correctly establish whether this is genuinely browser-specific or actually universal", correct:true, feedback:"Correct — confirming the real scope first prevents misdiagnosing a universal bug as browser-specific, or vice versa."},
        {label:"Dismiss the report since Safari has a smaller real user base than Chrome", correct:false, feedback:"Incorrect — real Safari users are still genuinely affected by a real defect, regardless of relative market share."}
      ]},
    quiz:[
      {q:"Before diagnosing a specific browser-specific cause, you should first...", opts:["Skip straight to researching that browser's known quirks","Confirm the real scope — whether it reproduces in other browsers too, or is genuinely isolated","Dismiss the report entirely","Assume the report is always fully accurate about scope"], correct:1, exp:"Establishing real scope prevents misdiagnosis."},
      {q:"A 'Safari-only' report that ALSO reproduces in Chrome is actually...", opts:["Confirmed as truly Safari-specific","A universal bug, just first noticed by a Safari user","Not a real bug at all","Impossible to happen"], correct:1, exp:"Scope confirmation can reveal a report's real, broader nature."},
      {q:"A page breaks in one browser only. What do you do first?", opts:["Add a style rule that applies only to that browser","Find the smallest case that still fails","Report that the browser is not supported by the product","Ask the users of that browser to install a different one"], correct:1, exp:"A small failing case shows which feature is responsible, and gives the developer something to fix."}
    ]
  },
  {
    id:"c18", num:18, title:"Dark Mode &amp; Real System Preference Detection", eyebrow:"Sector: Real Compatibility Lab",
    badge:"System Preference Analyst",
    story:"The Handler: <b>\u201cLet's check whether YOUR real system is actually set to dark mode right now.\u201d</b>",
    objectives:["Understand prefers-color-scheme as a real, genuine system-level preference","Read the real dark/light mode preference of the current system","Recognize dark mode compatibility testing considerations"],
    explainHTML:`<p>The CSS/JS <code>prefers-color-scheme</code> media feature reflects the REAL operating system-level dark/light mode preference of whoever is using the page right now — <code>window.matchMedia('(prefers-color-scheme: dark)').matches</code> returns a genuine true/false based on the actual system setting, not a simulated toggle.</p>`,
    tip:"Test both real light AND dark mode explicitly — a color combination that looks fine in light mode can genuinely fail contrast or readability once real dark mode styles are applied.",
    mistake:"Only ever testing in whichever mode (light or dark) happens to be your own personal default, missing real issues that only appear in the other genuine mode.",
    example:"NimbusCart's real contrast lessons apply doubly here — a color combination needs real verification in BOTH light and dark mode, not just one.",
    activity:{ type:"envinspector", instructions:"Run the real environment inspector to check your actual system's real dark/light mode preference.",
      task:"Click Inspect Real Environment and check whether your real system is currently set to prefer dark mode."},
    quiz:[
      {q:"prefers-color-scheme reflects...", opts:["A random value","The real, actual operating system-level dark/light mode preference of the current user","Only the browser's own theme, unrelated to the OS","A fixed value that's always 'light'"], correct:1, exp:"This is a genuine system-level preference, not a simulated setting."},
      {q:"Why test both real light AND dark mode explicitly?", opts:["Dark mode uses a different layout, so the elements have other positions","Colors that work in one can fail in the other","Dark mode is never actually used by real users","Testing both modes is unnecessary duplication"], correct:1, exp:"Both real modes need independent verification."},
      {q:"Gray text passes a contrast check in light mode. What about dark mode?", opts:["It passes too, because the text color is the same","It needs its own check","It passes when the operating system switches the theme","It cannot be checked, because users choose their own colors"], correct:1, exp:"Contrast depends on both colors. A new background means a new ratio."}
    ]
  },
  {
    id:"c19", num:19, title:"Building a Compatibility Test Plan &amp; Matrix", eyebrow:"Sector: Test Strategy",
    badge:"Compatibility Strategist",
    story:"The Handler: <b>\u201cYou can't test every combination of everything. A real compatibility matrix makes the real choice explicit.\u201d</b>",
    objectives:["Build a realistic, prioritized compatibility test matrix","Apply real usage data to prioritize browser/OS/device combinations","Avoid the trap of attempting exhaustive coverage"],
    explainHTML:`<p>A <strong>compatibility matrix</strong> explicitly documents which browser/OS/device combinations will actually be tested and supported — prioritized by real usage analytics (the mobile module's lesson, applied here), not an attempt at genuinely exhaustive, impossible-to-achieve full coverage.</p>`,
    tip:"A good compatibility matrix explicitly states what's OUT of scope too — this manages real stakeholder expectations honestly, rather than leaving support scope ambiguous.",
    mistake:"Attempting to define compatibility scope as 'everything, fully supported,' an unrealistic goal that provides no real, actionable prioritization guidance to the team.",
    example:"NimbusCart's real compatibility matrix for this module's Final Boss mission should explicitly name its actual top-priority browser/OS/device combinations, based on realistic usage assumptions.",
    activity:{ type:"order", instructions:"Arrange the compatibility test plan creation process in the correct order.",
      items:["Gather real usage analytics on actual users' browsers/OS/devices","Prioritize combinations by real usage share and business risk","Explicitly document what's in scope and out of scope","Execute testing against the prioritized real matrix","Document findings with specific environment details","Review and update the matrix as real usage data changes over time"]},
    quiz:[
      {q:"A compatibility matrix should be prioritized based on...", opts:["Personal preference of the QA team","Real usage analytics of actual users' browsers/OS/devices","Alphabetical order of browser names","Random selection"], correct:1, exp:"Data-driven prioritization remains the professional standard."},
      {q:"Why explicitly document what's OUT of scope, not just what's in scope?", opts:["Bugs that are out of scope can be fixed without a test","Everyone knows what to expect","Out-of-scope items should never be mentioned","Only in-scope items matter"], correct:1, exp:"Explicit scope boundaries prevent honest miscommunication."},
      {q:"Why is 'support everything fully' an unrealistic compatibility goal?", opts:["It's actually a great, achievable goal","It does not tell the team what comes first","It lets the team skip the browsers that very few people use","This is always the correct approach"], correct:1, exp:"Realistic, prioritized scope is more actionable than an unbounded goal."}
    ]
  },
  {
    id:"c20", num:20, title:"Mini Company Simulation — Full Compatibility Workflow", eyebrow:"Sector: Applied Practice",
    badge:"Compatibility Practitioner",
    story:"The Handler: <b>\u201cOne more practice run before your Final Boss. Put the whole compatibility workflow together.\u201d</b>",
    objectives:["Sequence a complete compatibility testing workflow","Connect every concept from this module into one coherent process","Prepare for the Final Boss international certification assessment"],
    explainHTML:`<p>The complete workflow: <strong>gather real usage data \u2192 build a prioritized compatibility matrix \u2192 test via emulation for fast iteration \u2192 verify on real devices/cloud farms for hardware-dependent concerns \u2192 run visual regression checks \u2192 investigate any browser-specific defects \u2192 document findings \u2192 recommend a support policy \u2192 make the release decision</strong>.</p>`,
    tip:"This sequence is your anchor for the Final Boss — data-driven scope, fast emulation iteration, real verification where it matters, systematic investigation, honest documentation.",
    mistake:"Skipping straight to ad-hoc testing without first establishing a real, data-driven, prioritized scope — this wastes effort on low-value combinations while potentially missing high-value ones.",
    example:"This module's own real labs (environment inspector, storage lab, visual diff lab) each practiced a distinct piece of this exact real workflow.",
    activity:{ type:"order", instructions:"Arrange the complete compatibility testing workflow in the correct order.",
      items:["Gather real usage data on actual users' environments","Build a prioritized compatibility matrix","Test via emulation for fast iteration","Verify on real devices or cloud farms for hardware-dependent concerns","Run visual regression checks","Investigate any browser-specific defects found","Document findings and recommend a support policy"]},
    quiz:[
      {q:"What should happen before ad-hoc compatibility testing begins?", opts:["Nothing — jump straight into testing","Build a matrix from real usage data","Writing the final report first","Buy one device for each version in the app store"], correct:1, exp:"Data-driven scope should precede actual test execution."},
      {q:"Where does real device/cloud farm verification fit in the sequence?", opts:["First, so that the emulator can be set up from its results","After emulation, for hardware features","It's not part of the real workflow","Only at the very end, after release"], correct:1, exp:"Real verification follows fast iteration, targeting what emulation can't fully cover."},
      {q:"Your matrix has 40 combinations and you have time for eight. How do you choose?", opts:["The eight newest devices and browser versions","Usage share and past failures","The eight combinations that are easiest to automate","One combination for each developer and tester on the team"], correct:1, exp:"Test where most users are and where the product broke before. Write down what you did not cover."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"envinspector", label:"Stage 1 — Establish the Real Baseline Environment",
    intro:"Before designing a compatibility strategy, document the real environment you're actually starting from.",
    cfg:{} },
  { key:"decision", label:"Stage 2 — Select Supported Platforms",
    intro:"Design the compatibility strategy's scope.",
    cfg:{ scenario:"An international customer wants 'full support for every browser and device ever made.' What's the correct response?",
      options:[
        {label:"Agree to full universal support with no real scoping", correct:false, feedback:"Incorrect — this is not a realistic, achievable, or actionable scope."},
        {label:"Propose a realistic, prioritized compatibility matrix based on real usage data, explicitly documenting what's in and out of scope", correct:true, feedback:"Correct — this is the professional, achievable, evidence-based approach."},
        {label:"Refuse to define any scope at all", correct:false, feedback:"Incorrect — a real strategy requires an explicit, defined scope, not an absence of one."}
      ]}},
  { key:"visualdiff", label:"Stage 3 — Run Visual Regression on the Release Candidate",
    intro:"Check the release candidate for real layout regressions before certification.",
    cfg:{} },
  { key:"decision", label:"Stage 4 — Investigate a Reported Browser-Specific Defect",
    intro:"A report claims a layout bug is 'Safari-only.'",
    cfg:{ scenario:"What's the correct first investigation step for this report?",
      options:[
        {label:"Confirm real reproduction in Safari, then check other browsers too, to correctly establish the real scope before diagnosing a cause", correct:true, feedback:"Correct — establishing real scope first prevents misdiagnosis."},
        {label:"Immediately assume it's a WebKit-specific flexbox issue without confirming anything", correct:false, feedback:"Incorrect — this skips real scope confirmation first."},
        {label:"Dismiss the report due to Safari's smaller market share", correct:false, feedback:"Incorrect — real affected users still deserve genuine investigation."}
      ]}},
  { key:"storagelab", label:"Stage 5 — Verify Real Storage Behavior",
    intro:"Confirm the release candidate's real browser storage behaves correctly in this environment.",
    cfg:{} },
  { key:"decision", label:"Stage 6 — Make the Certification Decision",
    intro:"With real testing complete, decide on the international certification.",
    cfg:{ scenario:"Real environment baseline confirmed, visual regression checks passed cleanly, the Safari-only report was investigated and resolved, and storage behavior verified correctly. What's the right certification decision?",
      options:[
        {label:"Certify as fully compatible with every browser/device/OS combination that exists", correct:false, feedback:"Incorrect — this overstates real, achievable certification scope."},
        {label:"Certify compliance specifically against the documented, prioritized compatibility matrix, with real evidence for each verified combination", correct:true, feedback:"Correct — this is an honest, defensible, evidence-based certification scope."},
        {label:"Certify without referencing any of the real testing performed", correct:false, feedback:"Incorrect — a real certification should cite the actual verification evidence behind it."}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Present the Compatibility Certification Report",
    intro:"Document your final compatibility certification for the international customer.",
    cfg:{
      scenario:"You established a real environment baseline, ran real visual regression checks, investigated and resolved a Safari-specific report, and verified real storage behavior.",
      fields:[
        {key:"title", label:"Report Title",
          options:[
            {text:"Compatibility check done", tier:"weak", feedback:"Too vague for an international certification document."},
            {text:"Compatibility results", tier:"ok", feedback:"Better, but doesn't state the actual scope or outcome."},
            {text:"NimbusCart Compatibility Certification: Verified Against Prioritized Browser/OS/Device Matrix", tier:"best", feedback:"Specific, professional, and states the real, defensible scope."}
          ]},
        {key:"evidence", label:"Supporting Evidence",
          options:[
            {text:"We tested it and it works", tier:"weak", feedback:"No real detail — not defensible for an international certification."},
            {text:"Ran visual regression and fixed a Safari bug", tier:"ok", feedback:"Better, but missing the real environment baseline and storage verification."},
            {text:"Established a real environment baseline; ran real visual regression checks against the release candidate; investigated and resolved a reported Safari-specific defect after confirming its real scope; verified real browser storage behavior", tier:"best", feedback:"Complete, specific, and demonstrates the real verification work performed."}
          ]},
        {key:"recommendation", label:"Certification Recommendation",
          options:[
            {text:"Certified for everything, universally", tier:"weak", feedback:"Overstates real, achievable scope — not defensible."},
            {text:"Probably fine", tier:"ok", feedback:"Too casual and non-committal for a formal certification."},
            {text:"Certified compliant against the documented, prioritized compatibility matrix, with real supporting evidence for each verified combination", tier:"best", feedback:"Honest, specific, and professionally defensible."}
          ]}
      ]
    }}
];

return {
  lead: "Your seventeenth assignment. Learn cross-browser and cross-platform testing — using real labs that inspect the ACTUAL browser and system running this page right now.",
  brief: "by the end of this module you'll understand rendering engine differences, be able to build a realistic, prioritized compatibility test matrix, and know when emulation is enough versus when real devices are genuinely required.",
  outcomes: ["20 hands-on chapters, including real environment, storage, and visual-diff labs","Real browser-specific investigation practice grounded in well-established industry patterns","A Final Boss international compatibility certification assessment"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart — International Compatibility Certification Assessment", stages: BOSS_STAGES,
    debrief: "You established a real environment baseline, ran real visual regression checks, investigated a real browser-specific report with correct methodology, verified real browser storage behavior, and produced an honest, evidence-based international compatibility certification — the complete job of a Compatibility QA Engineer." }
};
});
