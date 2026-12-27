/* m10. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m10", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Mobile Testing", eyebrow:"Sector: Mobile Foundations",
    badge:"Mobile Recruit",
    story:"The Handler opens the mobile module. <b>\u201cNimbusCart isn't just a website anymore, recruit. Most of our customers now shop from their phones.\u201d</b>",
    objectives:["Understand what mobile testing covers beyond web testing","Recognize mobile-specific concerns (interruptions, connectivity, device diversity)","See mobile testing as an extension of, not a replacement for, your existing QA skills"],
    explainHTML:`<p><strong>Mobile testing</strong> verifies an application works correctly on real mobile devices — covering everything web testing does, plus mobile-specific concerns: interruptions (calls, notifications), variable connectivity, wildly diverse screen sizes, and OS-level permissions.</p>`,
    tip:"Every manual testing, bug reporting, and API validation skill from the earlier modules still applies directly to mobile — this module adds to that foundation, it doesn't replace it.",
    mistake:"Treating mobile testing as 'just web testing on a smaller screen' — interruptions, connectivity changes, and OS permissions have no real web equivalent.",
    example:"A phone call interrupting NimbusCart's checkout flow is a uniquely mobile scenario with no direct desktop-web equivalent.",
    activity:{ type:"decision", instructions:"Decide the correct framing for mobile testing.",
      scenario:"A teammate says: 'Mobile testing is really just web testing on a smaller screen.' Is this accurate?",
      options:[
        {label:"Yes — resizing the browser window is sufficient", correct:false, feedback:"Incorrect — mobile introduces real concerns (interruptions, connectivity, permissions) that simply resizing a browser can't replicate."},
        {label:"No — mobile adds real concerns like interruptions, connectivity changes, and OS permissions that have no direct web equivalent", correct:true, feedback:"Correct — mobile testing builds on web testing skills but adds genuinely new categories of risk."},
        {label:"No — mobile testing has nothing in common with web testing at all", correct:false, feedback:"Incorrect — core skills like requirement-based test design and clear bug reporting transfer directly."}
      ]},
    quiz:[
      {q:"Mobile testing covers everything web testing does, plus...", opts:["Nothing additional","Interruptions, connectivity and permissions","Only visual design","A second set of test cases for each phone model on sale"], correct:1, exp:"Mobile adds genuinely new risk categories on top of the existing web testing foundation."},
      {q:"Which is a uniquely mobile testing scenario?", opts:["Verifying a button click works","A phone call interrupting checkout mid-flow","Checking a status code","Validating a SQL query"], correct:1, exp:"Interruptions like incoming calls have no direct desktop-web equivalent."},
      {q:"Which skill do you use the same way on web and on mobile?", opts:["Handling an incoming call while a payment is being made","Writing a bug report others can reproduce","Checking that the app asks for the location permission","Testing what happens when the phone switches to 5 percent battery"], correct:1, exp:"Steps, expected result, actual result and environment stay the same. Only the environment details grow."}
    ]
  },
  {
    id:"c2", num:2, title:"Android vs iOS", eyebrow:"Sector: Mobile Foundations",
    badge:"Platform Analyst",
    story:"The Handler: <b>\u201cTwo platforms, two very different worlds. Learn to speak both languages.\u201d</b>",
    objectives:["Compare Android and iOS at a QA-relevant level","Understand device fragmentation on Android vs iOS","Recognize why testing strategy differs between the two"],
    explainHTML:`<p><strong>Android</strong> runs on a huge variety of devices and manufacturers, creating significant device/OS-version fragmentation. <strong>iOS</strong> runs on a much smaller, more controlled set of Apple devices, with faster OS-version adoption across users. This directly affects testing strategy: Android testing needs broader device coverage; iOS testing can focus coverage more narrowly.</p>`,
    tip:"When prioritizing limited device coverage, check real analytics on which Android devices/OS versions your actual users run — don't guess.",
    mistake:"Assuming one Android device's behavior represents all Android devices — fragmentation makes this a genuinely risky assumption.",
    example:"NimbusCart's Android app might behave differently on a budget device with less RAM than on a flagship phone — iOS has far less of this variance.",
    activity:{ type:"matching", instructions:"Click a platform trait, then click which platform it describes.",
      pairs:[
        {term:"Significant device/OS fragmentation", def:"Android"},
        {term:"Smaller, more controlled device ecosystem", def:"iOS"},
        {term:"Faster OS-version adoption across users", def:"iOS"},
        {term:"Requires broader device coverage in testing", def:"Android"}
      ]},
    quiz:[
      {q:"Android's device ecosystem is generally characterized by...", opts:["A single controlled device type","Significant fragmentation across manufacturers and OS versions","Identical hardware across all devices","No OS version differences at all"], correct:1, exp:"Android's open ecosystem leads to real fragmentation."},
      {q:"Why does iOS testing typically need less device coverage than Android?", opts:["Apple tests every app on all of its devices before it is released","There are fewer models and versions in use","iOS doesn't need testing at all","Android has fewer devices"], correct:1, exp:"Apple's controlled hardware lineup narrows the realistic device matrix."},
      {q:"Why check real analytics before deciding device coverage priorities?", opts:["It shows which phones are the easiest to automate","It shows what your users really have","Analytics are irrelevant to testing","It's required by app stores"], correct:1, exp:"Coverage decisions should be grounded in actual user data."}
    ]
  },
  {
    id:"c3", num:3, title:"Native, Hybrid &amp; Web Apps", eyebrow:"Sector: Mobile Foundations",
    badge:"App Type Classifier",
    story:"The Handler: <b>\u201cNot every 'app' is built the same way. Learn to recognize which kind you're testing.\u201d</b>",
    objectives:["Distinguish native, hybrid, and mobile web apps","Understand the testing implications of each type","Recognize which category a given app likely falls into"],
    explainHTML:`<p>A <strong>native</strong> app is built specifically for one platform (Swift/Kotlin), with full access to device features. A <strong>hybrid</strong> app wraps web technology inside a native shell (like a WebView) — NimbusCart's mobile web pages could be wrapped this way. A <strong>mobile web</strong> app is simply a website accessed through a mobile browser, with no installation at all.</p>`,
    tip:"Ask 'does this need to be installed from an app store?' as a quick first signal — if not, you're likely looking at mobile web, not native or hybrid.",
    mistake:"Assuming every app icon on a home screen represents a fully native app — many are hybrid wrappers around web content.",
    example:"NimbusCart's real storefront (built in the API module) is mobile web today; wrapping it in a native shell would make it hybrid.",
    activity:{ type:"sorting", instructions:"Sort each description into Native, Hybrid, or Web.",
      buckets:["Native","Hybrid","Web"],
      items:[
        {label:"Built specifically for one platform using Swift or Kotlin", bucket:0},
        {label:"Web content wrapped inside a native shell, like a WebView", bucket:1},
        {label:"A website accessed through a mobile browser, no installation", bucket:2},
        {label:"Full, direct access to native device features and APIs", bucket:0},
        {label:"One shared codebase across platforms via web technology", bucket:1},
        {label:"NimbusCart's real storefront, as built in the API module", bucket:2}
      ]},
    quiz:[
      {q:"A native app is built...", opts:["Only using web technology","For one platform, such as iOS or Android","Without any installation","With HTML and CSS that run inside the phone's browser"], correct:1, exp:"Native apps are platform-specific, with full device API access."},
      {q:"A hybrid app is best described as...", opts:["A pure native app","Web technology wrapped inside a native shell","A website with no app wrapper at all","Only usable offline"], correct:1, exp:"Hybrid apps combine web content with a native container."},
      {q:"Which quick question helps identify mobile web apps?", opts:["Is it opened in a browser, without installing?","Does it use a database?","Is it written in Java?","Does it keep working when the phone has no connection?"], correct:0, exp:"No installation requirement is a strong signal of mobile web."}
    ]
  },
  {
    id:"c4", num:4, title:"APK &amp; IPA Files", eyebrow:"Sector: Mobile Foundations",
    badge:"Package Inspector",
    story:"The Handler: <b>\u201cBefore an app reaches a device, it's packaged into a single file. Learn what's inside.\u201d</b>",
    objectives:["Understand APK as Android's app package format","Understand IPA as iOS's app package format","Recognize why testers often install specific build packages directly"],
    explainHTML:`<p>An <strong>APK</strong> (Android Package) is the installable file format for Android apps. An <strong>IPA</strong> (iOS App Store Package) is the equivalent for iOS. QA teams often install a specific APK/IPA build directly (rather than through an app store) to test a not-yet-released version.</p>`,
    tip:"Always confirm the exact build number of the APK/IPA you're testing — 'it works' means little without knowing precisely which build was verified.",
    mistake:"Testing an outdated cached APK/IPA build without realizing it, then reporting bugs that were already fixed in the current build.",
    example:"NimbusCart's QA team installs a fresh release-candidate APK directly onto test devices before every Android release, bypassing the Play Store.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"APK", def:"Android's installable app package format"},
        {term:"IPA", def:"iOS's installable app package format"},
        {term:"Build Number", def:"Identifies exactly which version of the app is being tested"},
        {term:"Release Candidate", def:"A build being tested as a strong candidate for the next release"}
      ]},
    quiz:[
      {q:"APK is the installable package format for...", opts:["iOS","Android","Windows","macOS"], correct:1, exp:"APK is Android's app package format."},
      {q:"Why confirm the exact build number before testing?", opts:["The app store rejects test reports that have no build number","A result only counts for the build it came from","Build numbers are optional","Only developers care about build numbers"], correct:1, exp:"Precise build identification is essential for meaningful test results."},
      {q:"Why might QA install an APK/IPA directly instead of through an app store?", opts:["It's never done this way","To test a build before it is released","App stores don't support Android/iOS","To avoid the permission dialogs that store versions show"], correct:1, exp:"Direct installation lets QA test pre-release builds."}
    ]
  },
  {
    id:"c5", num:5, title:"Android Studio &amp; ADB Fundamentals", eyebrow:"Sector: Tooling",
    badge:"Tooling Specialist",
    story:"The Handler: <b>\u201cAndroid Studio and ADB are how you'll actually talk to Android devices and emulators.\u201d</b>",
    objectives:["Understand Android Studio's role for QA (not just developers)","Understand ADB as a command-line bridge to devices","Recognize common ADB commands relevant to testing"],
    explainHTML:`<p><strong>Android Studio</strong> includes the Android emulator and device management tools QA relies on, even without writing app code. <strong>ADB</strong> (Android Debug Bridge) is a command-line tool for communicating directly with a connected device or emulator — installing APKs, viewing logs, and more.</p>`,
    tip:"adb logcat streams a device's live system log — often the fastest way to see the actual error behind a crash, beyond what the UI shows.",
    mistake:"Only ever using the UI to install/reinstall an app for testing, when adb install app.apk is faster and more precise for QA workflows.",
    example:"Running adb install nimbuscart-release.apk installs a specific build directly onto a connected device or emulator, bypassing any store.",
    activity:{ type:"flashcards", instructions:"Flip each card to see the tool/command explained.",
      cards:[
        {front:"Android Studio", back:"Includes the Android emulator and device tools QA relies on, beyond just writing app code."},
        {front:"ADB", back:"Android Debug Bridge — a command-line tool for communicating directly with a device or emulator."},
        {front:"adb install app.apk", back:"Installs a specific APK build directly onto a connected device or emulator."},
        {front:"adb logcat", back:"Streams a device's live system log, often revealing the real cause behind a crash."}
      ]},
    quiz:[
      {q:"ADB stands for...", opts:["Android Development Board","Android Debug Bridge","App Data Backup","Automated Device Builder"], correct:1, exp:"ADB is Android Debug Bridge."},
      {q:"adb logcat is used to...", opts:["Record the screen while a test is running","Read a device's live system log","Take a screenshot","Reboot the device"], correct:1, exp:"logcat shows the live system log, valuable for crash investigation."},
      {q:"Why might QA use adb install instead of an app store install?", opts:["It removes the need to sign the app before it is installed","It installs exactly the build you want","adb install doesn't actually work","App stores are required for testing"], correct:1, exp:"Direct installation is a common, efficient QA workflow."}
    ]
  },
  {
    id:"c6", num:6, title:"Emulators, Simulators &amp; Real Devices", eyebrow:"Sector: Tooling",
    badge:"Environment Strategist",
    story:"The Handler: <b>\u201cThree ways to run a mobile app during testing. Each has a real, distinct tradeoff.\u201d</b>",
    objectives:["Distinguish emulators (Android) from simulators (iOS)","Understand real devices as the ultimate source of truth","Understand device farms as a way to scale real-device coverage"],
    explainHTML:`<p>An <strong>emulator</strong> (Android) or <strong>simulator</strong> (iOS) runs a virtual device on a computer — fast and convenient, but can't fully replicate real hardware behavior (battery, real network conditions, real sensors). <strong>Real devices</strong> are the ultimate source of truth for behavior that depends on actual hardware. <strong>Device farms</strong> (cloud services hosting many real devices) let teams scale real-device coverage without owning every device themselves.</p>`,
    tip:"Use emulators/simulators for fast day-to-day iteration, but always verify hardware-dependent behavior (battery, GPS, camera, real network) on actual real devices before release.",
    mistake:"Relying entirely on emulators and never validating on a real device — some bugs (especially performance and hardware-integration issues) only appear on actual hardware.",
    example:"NimbusCart's biometric login and GPS-based delivery features genuinely need real-device verification — emulators can only approximate this behavior.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"Emulator", def:"A virtual Android device run on a computer"},
        {term:"Simulator", def:"A virtual iOS device run on a computer"},
        {term:"Real Device", def:"Actual physical hardware — the ultimate source of truth"},
        {term:"Device Farm", def:"A cloud service hosting many real devices for scaled testing"}
      ]},
    quiz:[
      {q:"The term used for a virtual Android device is...", opts:["Simulator","Emulator","Device Farm","ADB"], correct:1, exp:"Android uses 'emulator'; iOS uses 'simulator' — a common terminology distinction."},
      {q:"Why can't emulators/simulators fully replace real devices?", opts:["They can fully replace them","Battery, GPS and real networks behave differently","Emulators are always more accurate","They run an older version of the operating system than real phones"], correct:1, exp:"Certain hardware-dependent behaviors genuinely require real devices."},
      {q:"A device farm's main value is...", opts:["Replacing all testing with automation","Letting teams scale real-device coverage without owning every device", "Running only emulators","Eliminating the need for real devices entirely"], correct:1, exp:"Device farms provide broad real-device access as a shared cloud resource."}
    ]
  },
  {
    id:"c7", num:7, title:"Appium Architecture &amp; Installation", eyebrow:"Sector: Appium",
    badge:"Appium Initiate",
    story:"The Handler: <b>\u201cJust like Selenium controls a browser, Appium controls a mobile device. Learn the shape.\u201d</b>",
    objectives:["Understand Appium as a WebDriver-protocol-based mobile automation tool","Understand Appium's client-server architecture","Recognize Appium's cross-platform design (Android + iOS)"],
    explainHTML:`<p><strong>Appium</strong> automates mobile apps using the same WebDriver protocol as Selenium. Your test code (the <strong>client</strong>, e.g. Java) sends commands to the <strong>Appium Server</strong>, which translates them into platform-specific driver commands (UiAutomator2 for Android, XCUITest for iOS) that actually control the device or emulator.</p>`,
    tip:"Because Appium uses the same WebDriver protocol as Selenium, much of what you learned in the Selenium module (waits, Page Object Model, TestNG) transfers directly to mobile automation.",
    mistake:"Assuming Appium only works for native apps — it can also automate mobile web and hybrid apps, using the same underlying architecture.",
    example:"A NimbusCart mobile Appium test sends a 'tap login button' command through the Appium Server, which relays it to UiAutomator2 running on the actual Android device.",
    activity:{ type:"diagram", instructions:"Click through each layer of Appium's architecture.",
      nodes:[
        {label:"Test Script", detail:"Your Java test code, written using the same WebDriver-style API as Selenium."},
        {label:"Appium Client", detail:"The client library your test code uses to send commands."},
        {label:"Appium Server", detail:"Receives commands and translates them for the target platform."},
        {label:"Platform Driver", detail:"UiAutomator2 (Android) or XCUITest (iOS) — executes the actual device commands."},
        {label:"Device / Emulator", detail:"Where the real app interaction actually happens."}
      ]},
    quiz:[
      {q:"Appium is built on the same protocol as...", opts:["A completely unrelated custom protocol","Selenium's WebDriver protocol","HTTP alone, with no relation to Selenium","SQL"], correct:1, exp:"Appium reuses the WebDriver protocol, enabling familiar patterns from the Selenium module."},
      {q:"On Android, Appium commands are ultimately executed via...", opts:["XCUITest","UiAutomator2","A web browser","Selenium directly"], correct:1, exp:"UiAutomator2 is Android's platform driver for Appium."},
      {q:"Does Appium only automate native apps?", opts:["Yes, exclusively","No — it can also automate mobile web and hybrid apps","No, it can only automate web apps","Appium doesn't automate anything"], correct:1, exp:"Appium's architecture supports native, hybrid, and mobile web automation."}
    ]
  },
  {
    id:"c8", num:8, title:"Desired Capabilities", eyebrow:"Sector: Appium",
    badge:"Capability Configurator",
    story:"The Handler: <b>\u201cBefore Appium can control anything, you have to tell it exactly what device and app you mean.\u201d</b>",
    objectives:["Understand Desired Capabilities as session configuration","Configure a basic Android capability set","Recognize commonly required capabilities"],
    explainHTML:`<p><strong>Desired Capabilities</strong> (configured via <code>UiAutomator2Options</code> in modern Appium Java clients) tell the Appium Server exactly which platform, device, and app to target: <code>platformName</code>, <code>deviceName</code>, <code>app</code> (path to the APK), and more.</p>`,
    tip:"Missing or incorrect capabilities are one of the most common reasons an Appium session fails to even start — double-check them before debugging anything else.",
    mistake:"Pointing the 'app' capability at an outdated or wrong APK path, then spending time debugging a 'test failure' that's actually just testing the wrong build.",
    example:"Setting platformName(\"Android\") and app(\"/path/to/nimbuscart.apk\") tells Appium exactly which app to install and launch for the test session.",
    activity:{ type:"codelab", instructions:"Write Java code configuring basic Android Desired Capabilities for testing NimbusCart's app.",
      task:"Create a UiAutomator2Options object, set platformName to \"Android\", and set the app capability to \"/apps/nimbuscart.apk\".",
      starterCode:"// your code here\n",
      hint:"UiAutomator2Options options = new UiAutomator2Options();\noptions.setPlatformName(\"Android\");\noptions.setApp(\"/apps/nimbuscart.apk\");",
      requiredPatterns:[
        {regex:/UiAutomator2Options\s+\w+\s*=\s*new\s+UiAutomator2Options\s*\(\s*\)/, label:"Creates a UiAutomator2Options object"},
        {regex:/\.setPlatformName\s*\(\s*"Android"\s*\)/, label:"Sets platformName to \"Android\""},
        {regex:/\.setApp\s*\(\s*"\/apps\/nimbuscart\.apk"\s*\)/, label:"Sets the app path to \"/apps/nimbuscart.apk\""}
      ]},
    quiz:[
      {q:"Desired Capabilities are used to...", opts:["Describe the steps and expected results of each test","Name the platform, device and app to use","Take screenshots","Handle exceptions"], correct:1, exp:"Capabilities configure the automation session before it starts."},
      {q:"A common cause of an Appium session failing to even start is...", opts:["Perfect capabilities every time","A missing or wrong capability","Too many assertions","A locator that matches two elements on the first screen"], correct:1, exp:"Capability misconfiguration is a very common early failure point."},
      {q:"The 'app' capability specifies...", opts:["The test's expected result","The path to the APK/IPA to install and launch","The device's battery level","The Appium server's port"], correct:1, exp:"'app' tells Appium which build to install and test."}
    ]
  },
  {
    id:"c9", num:9, title:"Locating Mobile Elements", eyebrow:"Sector: Appium",
    badge:"Mobile Locator Expert",
    story:"The Handler: <b>\u201cJust like web locators, but for a mobile screen. Learn the mobile-specific strategies.\u201d</b>",
    objectives:["Use accessibility id as a preferred mobile locator strategy","Understand UiAutomator/XCUITest locator strategies conceptually","Recognize why accessibility ids matter for both testing and real users"],
    explainHTML:`<p><strong>Accessibility id</strong> (<code>AppiumBy.accessibilityId("login-button")</code>) is generally the preferred mobile locator — fast, stable, and tied to labels screen readers also use. Platform-specific strategies (<code>UiAutomator</code> for Android, <code>XCUITest predicates</code> for iOS) offer more power when needed.</p>`,
    tip:"Ask developers to add accessibility labels to key elements early — it benefits both automation AND real users relying on screen readers, a genuine win-win.",
    mistake:"Reaching for complex platform-specific locator strategies by default, when a simple, stable accessibility id would work just as well.",
    example:"NimbusCart's mobile login button having accessibility id \"login-button\" makes it trivially easy (and stable) to locate in Appium tests.",
    activity:{ type:"codelab", instructions:"Write a Java Appium locator for NimbusCart's login button using accessibility id.",
      task:"Declare a By locator for an element with accessibility id \"login-button\".",
      starterCode:"// your code here\n",
      hint:"By loginButton = AppiumBy.accessibilityId(\"login-button\");",
      requiredPatterns:[
        {regex:/By\s+\w+\s*=\s*AppiumBy\.accessibilityId\s*\(\s*"login-button"\s*\)/, label:"Locates via AppiumBy.accessibilityId(\"login-button\")"}
      ]},
    quiz:[
      {q:"Accessibility id is generally preferred as a mobile locator because it's...", opts:["Always the slowest option","Stable, and also used by screen readers","Only usable on iOS","Created automatically for every element on the screen"], correct:1, exp:"Accessibility ids are a fast, stable, dual-purpose locator strategy."},
      {q:"Why ask developers to add accessibility labels early?", opts:["App stores reject apps in which a label is missing from a button","Tests and screen reader users both benefit","Only automation benefits, never real users","It's purely a developer convenience"], correct:1, exp:"Accessibility labels serve testing and genuine accessibility simultaneously."},
      {q:"AppiumBy.accessibilityId(...) is the mobile equivalent of which Selenium locator concept?", opts:["A locator that finds an element by its place on the screen","A stable, id-like locator","There's no equivalent","By.className only"], correct:1, exp:"Both prioritize a stable, unique identifying attribute."}
    ]
  },
  {
    id:"c10", num:10, title:"Gestures: Tap, Swipe, Scroll, Pinch &amp; Long Press", eyebrow:"Sector: Manual Mobile Lab",
    badge:"Gesture Tester",
    story:"The Handler: <b>\u201cA mouse click and a finger tap aren't the same thing. Practice the real gestures.\u201d</b>",
    objectives:["Perform and verify a tap interaction","Perform and verify a swipe/scroll interaction","Perform and verify pinch and long-press interactions"],
    explainHTML:`<p>Mobile interactions go beyond clicking: <strong>tap</strong>, <strong>swipe</strong> (a directional drag, common for carousels/dismissal), <strong>scroll</strong> (revealing more content), <strong>pinch</strong> (zoom in/out, common on images/maps), and <strong>long press</strong> (often reveals a context menu). Each needs to be verified for its own correct behavior.</p>`,
    tip:"Test the SAME gesture across different screen densities where possible — a swipe threshold tuned for one screen size can behave inconsistently on another.",
    mistake:"Only ever testing tap interactions and skipping swipe/scroll/pinch/long-press — these gestures have their own distinct failure modes worth verifying separately.",
    example:"NimbusCart's product image gallery relies on swipe to move between photos and pinch to zoom — both need dedicated verification.",
    activity:{ type:"phonesim", instructions:"Practice each core mobile gesture on NimbusCart's virtual product screen.",
      task:"Tap the product image, swipe to see the next photo, scroll down to reviews, and long-press a review to reveal options.",
      screenHTML:`<div class="app-mock">
        <div class="mock-card" data-action="tap-image" style="cursor:pointer;">Product Photo (tap to view)</div>
        <div class="mock-card" data-action="swipe-next">Swipe here for next photo \u2192</div>
        <div class="mock-card">Wireless Earbuds Pro — $89.99</div>
        <div class="mock-card">Description: Noise-cancelling, 30h battery.</div>
        <div class="mock-card" data-action="scroll-reviews">Scroll down for reviews \u2193</div>
        <div class="mock-card" data-action="longpress-review" style="cursor:pointer;">\u2b50\u2b50\u2b50\u2b50\u2b50 "Great sound!" (long-press for options)</div>
      </div>`,
      controls:["swipe-left","swipe-right","longpress"],
      requiredActions:["tap-image","swipe-next","scroll-reviews","longpress-review"],
      hint:"Tap the product photo, use the Swipe Right control after clicking the swipe card, scroll the screen down, then use the Long Press control on the review."
    },
    quiz:[
      {q:"A swipe gesture is commonly used for...", opts:["Opening a menu with more options for an item","Moving through a photo carousel","Only long-press menus","Only scrolling vertically"], correct:1, exp:"Swipes are directional drags, common in carousels and dismiss actions."},
      {q:"Why test the same gesture across different screen densities?", opts:["High-density screens ignore any gesture that is made with a single finger","A swipe distance can suit one screen and fail on another", "All screens behave identically","Gestures never vary by device"], correct:1, exp:"Gesture thresholds can be sensitive to screen size/density differences."},
      {q:"A long press commonly reveals...", opts:["A larger view of the page","A context menu","A zoom action","Nothing, ever"], correct:1, exp:"Long press is the conventional gesture for contextual options."}
    ]
  },
  {
    id:"c11", num:11, title:"Permissions &amp; Notifications", eyebrow:"Sector: Manual Mobile Lab",
    badge:"Permission Auditor",
    story:"The Handler: <b>\u201cAn app asking for the wrong permission at the wrong moment is a real, common complaint. Test it deliberately.\u201d</b>",
    objectives:["Test an app's permission request flow","Test behavior when a permission is denied","Test receiving and interacting with a push notification"],
    explainHTML:`<p>Mobile OS <strong>permissions</strong> (camera, location, notifications) should be requested contextually — right when needed, with a clear reason — and the app must handle a <strong>denied</strong> permission gracefully, not crash or break silently. <strong>Push notifications</strong> need testing both for correct delivery and correct behavior when tapped.</p>`,
    tip:"Always explicitly test the 'permission denied' path — it's just as important as the 'permission granted' happy path, and often gets skipped.",
    mistake:"Only testing what happens when a user grants every permission, never verifying the app still works reasonably when a permission is denied.",
    example:"If a user denies NimbusCart's location permission, the app should still let them manually enter a delivery address — not simply become unusable.",
    activity:{ type:"phonesim", instructions:"Test NimbusCart's location permission flow, including denial, and a push notification.",
      task:"Trigger the location permission prompt, deny it, confirm the app still functions, then trigger and open a push notification.",
      screenHTML:`<div class="app-mock">
        <div class="mock-card">Delivery Address</div>
        <button class="mock-btn" data-action="request-permission">Use My Current Location</button>
        <div class="mock-card" id="perm-fallback" style="display:none;">Manual address entry still available \u2713</div>
      </div>`,
      controls:["deny-permission","notification"],
      requiredActions:["request-permission","deny-permission-action","notification-action"],
      hint:"Tap 'Use My Current Location', then use the Deny Permission control, then use the Notification control to simulate and open a push notification."
    },
    quiz:[
      {q:"A well-designed permission request should be...", opts:["Requested immediately on app launch, regardless of context","Requested contextually, right when actually needed, with a clear reason","Never requested at all","Requested repeatedly until granted"], correct:1, exp:"Contextual requests with clear reasoning are the accepted best practice."},
      {q:"If a user denies a permission, the app should...", opts:["Crash immediately","Still function reasonably, offering an alternative where possible","Become permanently unusable","Silently ignore the denial with no fallback"], correct:1, exp:"Graceful degradation is essential for denied-permission handling."},
      {q:"Why is the 'permission denied' path often under-tested?", opts:["The system asks again on its own until the user accepts the permission","Teams focus on the path where access is granted","Denial is impossible to test","Users never deny permissions"], correct:1, exp:"This is a common, worth-avoiding testing gap."}
    ]
  },
  {
    id:"c12", num:12, title:"Device Rotation &amp; Screen Sizes", eyebrow:"Sector: Manual Mobile Lab",
    badge:"Layout Verifier",
    story:"The Handler: <b>\u201cA phone doesn't stay in one orientation. Neither should your testing.\u201d</b>",
    objectives:["Test an app's behavior across device rotation","Verify layout adapts correctly to different screen sizes","Recognize state-loss-on-rotation as a common Android bug pattern"],
    explainHTML:`<p>Rotating a device (portrait \u2194 landscape) can trigger a full activity recreation on Android — a common source of bugs where in-progress state (like a partially filled form) is unexpectedly lost. Layouts also need verification across genuinely different screen sizes, not just one reference device.</p>`,
    tip:"After any rotation test, always check that in-progress data (form fields, scroll position) survived — this is one of Android's most common, easy-to-miss regression patterns.",
    mistake:"Testing rotation only on the checkout confirmation screen (where there's nothing to lose) instead of mid-form, where state loss is actually observable.",
    example:"Rotating NimbusCart's checkout screen mid-form should preserve the shipping address the user already typed — losing it would be a real, reportable bug.",
    activity:{ type:"phonesim", instructions:"Rotate NimbusCart's checkout screen mid-form and verify the entered data survives.",
      task:"Type into the address field, then rotate the device, and confirm the text is still there afterward.",
      screenHTML:`<div class="app-mock">
        <div class="mock-card">Shipping Address</div>
        <input type="text" id="address-field" placeholder="Type your address..." style="width:100%; padding:6px; font-size:13px; box-sizing:border-box;">
      </div>`,
      controls:["rotate"],
      requiredActions:["typed-address","rotate"],
      hint:"Type something into the address field first (this records the 'typed-address' action), then use the Rotate control."
    },
    quiz:[
      {q:"Rotating an Android device can trigger...", opts:["Nothing significant, ever","The screen being rebuilt, which can lose data","Automatic app updates","The app being closed and removed from the list of recent apps"], correct:1, exp:"Activity recreation on rotation is a real, common Android behavior pattern."},
      {q:"Why test rotation specifically on a mid-form screen, not just a static confirmation screen?", opts:["It doesn't matter where you test it","State loss is only observable where there's actual in-progress data to lose","Confirmation screens are more important","Rotation only affects confirmation screens"], correct:1, exp:"You need actual state present to verify whether it survives rotation."},
      {q:"Losing a user's typed shipping address after rotation would be...", opts:["Expected, normal behavior","A real, reportable bug","Impossible to happen","Only a cosmetic issue"], correct:1, exp:"Silent data loss on rotation is a genuine, user-impacting defect."}
    ]
  },
  {
    id:"c13", num:13, title:"Testing Across Android &amp; iOS Versions", eyebrow:"Sector: Compatibility",
    badge:"Version Compatibility Tester",
    story:"The Handler: <b>\u201cThe OS version underneath the app changes behavior in ways you won't see on your own dev phone.\u201d</b>",
    objectives:["Understand why OS version coverage matters","Recognize the tradeoff in supporting older OS versions","Apply a risk-based approach to version coverage"],
    explainHTML:`<p>Different OS versions can change permission dialogs, notification behavior, and available APIs. Supporting older OS versions increases the user base you can reach, but also increases testing scope and can limit which newer platform features you can safely use.</p>`,
    tip:"Prioritize OS version coverage using real usage analytics, just like device coverage — test the versions your actual users are really on, first.",
    mistake:"Only ever testing on the single latest OS version on your own personal device, missing real, meaningfully different behavior on older versions still in wide use.",
    example:"A permission dialog's exact wording and flow can differ meaningfully between two Android versions still both in active use by NimbusCart's real customers.",
    activity:{ type:"decision", instructions:"Decide the correct approach to version coverage.",
      scenario:"A team wants to test only the single newest Android version, since 'that's what we develop on.' Is this a sound testing strategy?",
      options:[
        {label:"Yes — the newest version is all that matters", correct:false, feedback:"Incorrect — real users are often spread across multiple OS versions; testing only the newest ignores real risk."},
        {label:"No — coverage should be guided by which versions real users are actually on, not just the developer's own device", correct:true, feedback:"Correct — risk-based, analytics-informed version coverage is the professional standard."},
        {label:"No — every OS version ever released must be tested equally", correct:false, feedback:"Incorrect — this is impractical; coverage should still be risk-based and prioritized, not exhaustive by default."}
      ]},
    quiz:[
      {q:"Different OS versions can meaningfully change...", opts:["Nothing relevant to testing","Permission dialogs and available APIs","The programming language the app was written in","Only marketing materials"], correct:1, exp:"OS version differences can have real, testable behavioral impact."},
      {q:"How should OS version testing coverage be prioritized?", opts:["By the newest three versions of each system","By the versions your users have","Only the newest version, always","Only the oldest version, always"], correct:1, exp:"Risk-based, analytics-informed prioritization is the professional approach."},
      {q:"Testing only on the developer's own personal device risks...", opts:["Getting slower results than an emulator would give you","Missing failures on versions users have","Faster releases with no downside","Nothing — one device is always sufficient"], correct:1, exp:"A single device/version doesn't represent the real, diverse user base."}
    ]
  },
  {
    id:"c14", num:14, title:"Offline &amp; Slow Network Testing", eyebrow:"Sector: Manual Mobile Lab",
    badge:"Connectivity Tester",
    story:"The Handler: <b>\u201cMobile users lose signal constantly — in elevators, subways, rural areas. Your app better handle it gracefully.\u201d</b>",
    objectives:["Test app behavior with no network connection","Test app behavior under a slow/degraded connection","Distinguish graceful degradation from a hard crash"],
    explainHTML:`<p>Testing with <strong>Airplane Mode</strong> enabled verifies fully offline behavior — the app should show a clear, helpful message, not crash or hang indefinitely. <strong>Slow network</strong> testing (simulated network throttling) reveals whether the app handles genuinely slow, unreliable connections gracefully, not just instantly-fast ones.</p>`,
    tip:"A good offline experience clearly tells the user what happened and what to do next — 'Connection lost — retry?' beats a silent, confusing hang every time.",
    mistake:"Only ever testing on fast, reliable Wi-Fi in the office, never simulating the poor connectivity real mobile users regularly experience.",
    example:"Attempting checkout with Airplane Mode enabled should show NimbusCart's app displaying a clear 'no connection' message, not an infinite loading spinner.",
    activity:{ type:"phonesim", instructions:"Enable Airplane Mode mid-checkout on NimbusCart's app and verify it fails gracefully.",
      task:"Tap checkout, then enable Airplane Mode, and confirm a clear error message appears instead of an infinite spinner.",
      screenHTML:`<div class="app-mock">
        <div class="mock-card">Order Total: $89.99</div>
        <button class="mock-btn" data-action="tap-checkout">Checkout</button>
        <div class="mock-card" id="checkout-result" style="display:none;"></div>
      </div>`,
      controls:["airplane"],
      requiredActions:["tap-checkout","airplane-on"],
      hint:"Tap Checkout, then use the Airplane Mode control to enable it."
    },
    quiz:[
      {q:"A good offline experience should...", opts:["Hang indefinitely with no explanation","Clearly tell the user what happened and what to do next","Crash immediately","Silently retry forever with no feedback"], correct:1, exp:"Clear, actionable messaging is the standard for offline handling."},
      {q:"Why simulate slow network conditions, not just full offline?", opts:["It's unnecessary — offline testing covers everything","Slow connections cause problems of their own","Being offline cannot be simulated on a real phone, only on an emulator","Slow network testing is identical to offline testing"], correct:1, exp:"Degraded-but-connected is a genuinely different, common scenario."},
      {q:"An infinite loading spinner with no error message during a connection failure is...", opts:["Ideal behavior","A poor user experience worth flagging as a bug","Impossible to happen","Only a minor cosmetic issue"], correct:1, exp:"Silent, indefinite hangs are a real, reportable UX failure."}
    ]
  },
  {
    id:"c15", num:15, title:"GPS &amp; Camera Testing", eyebrow:"Sector: Manual Mobile Lab",
    badge:"Hardware Integration Tester",
    story:"The Handler: <b>\u201cGPS-based delivery and camera-based features both depend on real hardware behaving correctly. Test them deliberately.\u201d</b>",
    objectives:["Test GPS-dependent functionality using simulated location changes","Test camera-integration permission and capture flow","Recognize hardware-dependent features as higher-risk testing areas"],
    explainHTML:`<p><strong>GPS testing</strong> often uses simulated location changes (via emulator tools or Appium's location-setting capabilities) to verify location-dependent logic without physically traveling. <strong>Camera testing</strong> verifies both the permission flow and that captured images are actually usable by the app afterward.</p>`,
    tip:"Simulate GPS location changes rather than physically traveling to test delivery-zone logic — it's faster, repeatable, and covers edge cases (zone boundaries) more reliably.",
    mistake:"Only testing GPS/camera features with permission already granted from a previous test run, never verifying the fresh first-time permission flow.",
    example:"Simulating a GPS location just outside NimbusCart's delivery zone boundary is exactly the kind of edge case worth deliberately testing.",
    activity:{ type:"phonesim", instructions:"Simulate a GPS location change and verify NimbusCart's delivery zone check responds correctly.",
      task:"Change the simulated GPS location and confirm the delivery zone check updates accordingly.",
      screenHTML:`<div class="app-mock">
        <div class="mock-card">Delivery Availability</div>
        <div class="mock-card" id="gps-status">Current zone: checking...</div>
      </div>`,
      controls:["gps"],
      requiredActions:["gps-change"],
      hint:"Use the GPS control to simulate a location change."
    },
    quiz:[
      {q:"Simulating GPS location changes (instead of physically traveling) is useful because it's...", opts:["Less accurate and not worth doing","Fast, repeatable and good for edge cases","Impossible to do reliably","More accurate than the signal that a real phone receives"], correct:1, exp:"Simulated location changes make edge-case testing practical."},
      {q:"Why explicitly test the FIRST-TIME camera permission flow, not just repeat usage?", opts:["It's the same as repeat usage, no need to test separately","The permission prompt appears only on that path","The camera takes longer to start the first time it is used in an app","Camera permission is requested only once ever, app-wide"], correct:1, exp:"Fresh permission flows are a commonly overlooked distinct test case."},
      {q:"A delivery-zone boundary location is a good test case because...", opts:["Boundaries are never actually tested in practice","Edge cases like boundaries are exactly where zone-check logic bugs tend to hide","Boundaries are always handled correctly by default","It's identical to testing the zone's center"], correct:1, exp:"Boundary conditions are classic, high-value edge cases."}
    ]
  },
  {
    id:"c16", num:16, title:"Biometric Authentication", eyebrow:"Sector: Manual Mobile Lab",
    badge:"Biometric Tester",
    story:"The Handler: <b>\u201cFingerprint and face login feel like magic to users. Test both the magic and the fallback.\u201d</b>",
    objectives:["Test a biometric login success path","Test a biometric login failure/fallback path","Recognize why a password fallback is essential"],
    explainHTML:`<p><strong>Biometric authentication</strong> (fingerprint, face recognition) needs testing for both the success path and — just as importantly — the failure path: a failed or unavailable biometric scan must fall back cleanly to password login, never leave the user completely locked out.</p>`,
    tip:"Always test the biometric fallback path deliberately — many teams thoroughly test the 'magic' success case but under-test what happens when it fails.",
    mistake:"Assuming biometric login always succeeds in testing, and never deliberately verifying the fallback path actually works.",
    example:"If NimbusCart's biometric login fails three times, the app must offer password login instead of leaving the user stuck.",
    activity:{ type:"phonesim", instructions:"Test NimbusCart's biometric login, including a failed attempt and its fallback.",
      task:"Trigger the biometric prompt, simulate a failed scan, and confirm password fallback is offered.",
      screenHTML:`<div class="app-mock">
        <div class="mock-card">Log in to NimbusCart</div>
        <button class="mock-btn" data-action="biometric-prompt">Use Fingerprint</button>
        <div class="mock-card" id="fallback-option" style="display:none;">Use Password Instead \u2713</div>
      </div>`,
      controls:["biometric-fail"],
      requiredActions:["biometric-prompt","biometric-fail-action"],
      hint:"Tap 'Use Fingerprint', then use the Fail Biometric control to simulate a failed scan."
    },
    quiz:[
      {q:"A failed biometric scan should result in...", opts:["The user being permanently locked out","A clean fallback to password login","An immediate app crash","No feedback of any kind"], correct:1, exp:"Graceful fallback is essential — never leave the user stuck."},
      {q:"Why is the biometric fallback path often under-tested?", opts:["It's actually always well-tested","Teams test success and forget failure","Fallback paths don't really exist","The fallback opens only on phones that have no fingerprint reader"], correct:1, exp:"This mirrors the general pattern of happy-path bias in testing."},
      {q:"Testing biometric authentication should cover...", opts:["Only the success path","Both the success path and the failure/fallback path","Neither path — biometrics can't be tested","Only password login, ignoring biometrics"], correct:1, exp:"Both paths need deliberate, explicit verification."}
    ]
  },
  {
    id:"c17", num:17, title:"Installation, Updates &amp; Uninstallation", eyebrow:"Sector: Lifecycle Testing",
    badge:"Lifecycle Tester",
    story:"The Handler: <b>\u201cAn app's life doesn't start at login. It starts at install — and ends at uninstall. Test the whole arc.\u201d</b>",
    objectives:["Test a clean installation","Test an in-place update, preserving user data","Test uninstallation and reinstallation behavior"],
    explainHTML:`<p><strong>Installation testing</strong> confirms a clean install works correctly. <strong>Update testing</strong> confirms upgrading from an older version preserves user data (login state, cart contents) correctly. <strong>Uninstallation</strong> testing confirms the app is removed cleanly, and that reinstalling afterward starts from a proper clean state.</p>`,
    tip:"Update testing specifically should start from a REAL previous version's installed state, not a fresh install pretending to be an update — the migration logic is exactly what needs verification.",
    mistake:"Only ever testing fresh installs, never verifying that upgrading from an older version correctly preserves existing user data.",
    example:"Updating NimbusCart's app from version 2.3 to 2.4 should preserve the user's existing cart contents — losing them would be a serious, reportable regression.",
    activity:{ type:"order", instructions:"Arrange the full app lifecycle testing sequence in order.",
      items:["Test a clean installation on a fresh device","Use the app normally to create real user data (login, cart)","Install an update over the existing app","Verify user data was correctly preserved after the update","Uninstall the app completely","Reinstall and verify a proper clean state"]},
    quiz:[
      {q:"Update testing should start from...", opts:["A fresh install pretending to be an update","A real previous version's actually-installed state","No app installed at all","The newest version already installed"], correct:1, exp:"Real upgrade paths are what actually need verification."},
      {q:"After an update, user data like cart contents should...", opts:["Always be wiped clean","Be correctly preserved from before the update","Be randomly modified","Only survive if the user re-logs in"], correct:1, exp:"Data preservation across updates is a core expectation."},
      {q:"After uninstalling and reinstalling, the app should...", opts:["Retain all previous local data","Start from a proper clean state","Refuse to reinstall","Crash on first launch"], correct:1, exp:"A clean reinstall should behave like a genuinely fresh install."}
    ]
  },
  {
    id:"c18", num:18, title:"Battery, Memory &amp; Performance", eyebrow:"Sector: Performance",
    badge:"Performance Analyst",
    story:"The Handler: <b>\u201cAn app that drains the battery or hogs memory gets uninstalled fast, no matter how good its features are.\u201d</b>",
    objectives:["Understand battery consumption as a real quality concern","Understand memory usage and why it matters on mobile","Recognize basic performance red flags worth investigating"],
    explainHTML:`<p><strong>Battery consumption</strong> and <strong>memory usage</strong> are real quality concerns on mobile — unlike a desktop, users directly feel excessive battery drain and can be forced to close a memory-hungry app entirely by the OS. Background GPS polling, unnecessarily frequent network calls, and memory leaks are common culprits.</p>`,
    tip:"Simulating low battery (via emulator/device battery tools) during testing verifies the app degrades gracefully — good apps reduce background activity as battery gets critically low, rather than ignoring it entirely.",
    mistake:"Only testing on a fully-charged device connected to a charger, never observing real behavior under actual low-battery conditions.",
    example:"NimbusCart's app continuously polling GPS in the background even when the delivery-tracking screen isn't open would be a real, reportable battery drain issue.",
    activity:{ type:"phonesim", instructions:"Simulate a critically low battery on NimbusCart's app and observe its behavior.",
      task:"Lower the simulated battery to a critical level and confirm the app responds appropriately.",
      screenHTML:`<div class="app-mock">
        <div class="mock-card">Live Delivery Tracking</div>
        <div class="mock-card" id="battery-status">Background GPS: active</div>
      </div>`,
      controls:["battery"],
      requiredActions:["battery-critical"],
      hint:"Use the Battery control to lower the simulated battery to a critical level."
    },
    quiz:[
      {q:"Why is battery consumption a real quality concern for mobile QA?", opts:["The system blocks updates for apps that use too much battery","Users notice the drain and uninstall the app","Battery has nothing to do with app quality","Only developers care about battery"], correct:1, exp:"Battery drain is directly, personally felt by users."},
      {q:"A common cause of excessive battery drain is...", opts:["Efficient, minimal background activity","Unnecessary background GPS polling or overly frequent network calls","Using accessibility ids","Testing on real devices"], correct:1, exp:"Unneeded background work is a classic battery-drain culprit."},
      {q:"How should a well-designed app behave as battery gets critically low?", opts:["Ignore battery state entirely","Reduce background activity gracefully as battery becomes critical","Immediately crash","Drain the battery faster to finish tasks sooner"], correct:1, exp:"Graceful degradation under low battery is the expected, testable behavior."}
    ]
  },
  {
    id:"c19", num:19, title:"Crash Investigation &amp; Debugging", eyebrow:"Sector: Debugging",
    badge:"Crash Investigator",
    story:"The Handler: <b>\u201cA crash report with no investigation is just noise. Learn to actually dig in.\u201d</b>",
    objectives:["Read a basic mobile crash log/stack trace","Apply a systematic approach to reproducing a crash","Distinguish a device-specific crash from a universal one"],
    explainHTML:`<p>A mobile crash log (via <code>adb logcat</code> on Android, or device console logs on iOS) shows the exception and stack trace at the moment of the crash. Systematic investigation means: reproduce reliably, note exact device/OS version, and determine whether the crash is universal or specific to particular hardware/conditions.</p>`,
    tip:"Before reporting a mobile crash, try to reproduce it on at least one other device — this single step immediately tells you whether it's universal or device-specific, changing how it should be prioritized.",
    mistake:"Reporting a crash without noting the exact device model and OS version — 'it crashes' is far less actionable than 'it crashes on Android 13, Pixel 6a, when rotating during checkout.'",
    example:"A crash log pointing to a NullPointerException in CheckoutActivity.java line 142 tells the developer exactly where to start looking.",
    activity:{ type:"decision", instructions:"Decide the correct crash investigation approach.",
      scenario:"A crash report comes in with no device information, just 'app crashed during checkout.' What's the most important first step?",
      options:[
        {label:"File the bug immediately with no additional information", correct:false, feedback:"Incorrect — a report this vague gives developers almost nothing actionable to work from."},
        {label:"Attempt to reproduce the crash, capturing the exact device, OS version, and steps, and check the crash log for the actual exception", correct:true, feedback:"Correct — reproducible steps plus real log evidence turn a vague report into an actionable bug."},
        {label:"Assume it's a one-off fluke and ignore it", correct:false, feedback:"Incorrect — dismissing a crash report without investigation risks missing a real, reproducible defect."}
      ]},
    quiz:[
      {q:"A mobile crash log/stack trace primarily helps you...", opts:["Ignore the crash","Identify the actual exception and where in the code it occurred","Automatically fix the bug","Replace the need for reproduction steps"], correct:1, exp:"Stack traces pinpoint the technical cause of a crash."},
      {q:"Why try reproducing a crash on a second device?", opts:["It gives the developer a second log, which is needed to fix a crash","It shows if the crash depends on the device","Second devices never help","It replaces the need for a crash log"], correct:1, exp:"Universal vs device-specific crashes carry different risk and priority."},
      {q:"A vague report like 'app crashed during checkout' with no device details is...", opts:["Perfectly actionable as-is","Hard to act on","The ideal way to report any crash","Good enough if the severity is set to Critical"], correct:1, exp:"Specific, reproducible detail is what makes a crash report actionable."}
    ]
  },
  {
    id:"c20", num:20, title:"Appium Automation Mission — Automate Mobile Login", eyebrow:"Sector: Appium",
    badge:"Mobile Automation Engineer",
    story:"The Handler: <b>\u201cLast stop before your final assessment. Automate a real mobile login flow, start to finish.\u201d</b>",
    objectives:["Write a complete Appium test method using capabilities and locators","Apply Page Object Model principles to a mobile test, as in the Selenium module","Assert a mobile login flow completed successfully"],
    explainHTML:`<p>A complete Appium login test configures capabilities, locates elements by accessibility id, performs the tap/sendKeys interactions, then asserts success — exactly the same overall shape as the Selenium tests from the Selenium module, applied to mobile.</p>`,
    tip:"The Page Object Model discipline from the Selenium module applies directly to Appium — a MobileLoginPage class keeps mobile locators just as centralized and maintainable as their web equivalents.",
    mistake:"Writing raw Appium calls scattered directly inside test methods instead of applying the same Page Object Model discipline used for web automation in the Selenium module.",
    example:"A MobileLoginPage.loginAs(email, password) method mirrors exactly the LoginPage pattern built in the Selenium module's real automation framework.",
    activity:{ type:"codelab", instructions:"Write a complete Appium login test method, using accessibility id locators and an assertion.",
      task:"Write a @Test method that finds the email field (accessibility id \"email-field\") and password field (accessibility id \"password-field\") via sendKeys, taps the login button (accessibility id \"login-button\"), then asserts the resulting screen title equals \"Products\".",
      starterCode:"@Test\npublic void mobileLoginSucceeds() {\n    // your code here\n}",
      hint:"@Test\npublic void mobileLoginSucceeds() {\n    driver.findElement(AppiumBy.accessibilityId(\"email-field\")).sendKeys(\"shopper@nimbuscart.com\");\n    driver.findElement(AppiumBy.accessibilityId(\"password-field\")).sendKeys(\"Shopper!123\");\n    driver.findElement(AppiumBy.accessibilityId(\"login-button\")).click();\n    Assert.assertEquals(driver.findElement(AppiumBy.accessibilityId(\"screen-title\")).getText(), \"Products\");\n}",
      requiredPatterns:[
        {regex:/@Test/, label:"Annotated as a TestNG @Test method"},
        {regex:/AppiumBy\.accessibilityId\s*\(\s*"email-field"\s*\)[\s\S]*?\.sendKeys/, label:"Types into the email field via accessibility id"},
        {regex:/AppiumBy\.accessibilityId\s*\(\s*"password-field"\s*\)[\s\S]*?\.sendKeys/, label:"Types into the password field via accessibility id"},
        {regex:/AppiumBy\.accessibilityId\s*\(\s*"login-button"\s*\)[\s\S]*?\.click\s*\(\s*\)/, label:"Taps the login button"},
        {regex:/Assert\.assertEquals\s*\([\s\S]*?"Products"/, label:"Asserts the resulting screen title equals \"Products\""}
      ]},
    quiz:[
      {q:"An Appium mobile test's overall shape compared to a Selenium web test is...", opts:["Completely unrelated","Very similar: locate, interact, assert","Impossible to compare","Different, because every step is based on screen coordinates"], correct:1, exp:"Appium deliberately mirrors Selenium's WebDriver-based approach."},
      {q:"Applying Page Object Model to Appium tests means...", opts:["Keeping one test class for each screen, with the locators inside","Keeping locators and actions in page classes","Writing raw Appium calls in every test","POM doesn't apply to mobile"], correct:1, exp:"The same maintainability benefits from the Selenium module apply directly to mobile."},
      {q:"A mobile checkout test repeats the same locators in six files. What do you change first?", opts:["Replace each locator with screen coordinates","Move them into one page object","Copy the newest version of the locators into all six files","Merge the six files into one long test that runs in order"], correct:1, exp:"With a page object, a changed screen means one edit instead of six."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"phonesim", label:"Stage 1 — Test the Checkout Flow Under Rotation",
    intro:"Verify NimbusCart mobile's checkout screen preserves entered data through a device rotation.",
    cfg:{ screenHTML:`<div class="app-mock"><div class="mock-card">Shipping Address</div><input type="text" id="address-field" placeholder="Type your address..." style="width:100%; padding:6px; font-size:13px; box-sizing:border-box;"></div>`,
      controls:["rotate"], requiredActions:["typed-address","rotate"] } },
  { key:"phonesim", label:"Stage 2 — Test Offline Behavior During Checkout",
    intro:"Verify checkout fails gracefully with a clear message when connectivity is lost.",
    cfg:{ screenHTML:`<div class="app-mock"><div class="mock-card">Order Total: $139.97</div><button class="mock-btn" data-action="tap-checkout">Checkout</button><div class="mock-card" id="checkout-result" style="display:none;"></div></div>`,
      controls:["airplane"], requiredActions:["tap-checkout","airplane-on"] } },
  { key:"decision", label:"Stage 3 — Investigate a Crash Report",
    intro:"A vague crash report just came in. Decide the correct investigation approach.",
    cfg:{ scenario:"The report says only: 'app crashed sometimes on Android.' What's the most professional first step?",
      options:[
        {label:"Close the report as not reproducible without any further attempt", correct:false, feedback:"Incorrect — dismissing a crash report without any real investigation risks missing a genuine, reproducible defect."},
        {label:"Attempt reproduction while capturing exact device, Android version, steps, and the logcat output at the moment of crash", correct:true, feedback:"Correct — this turns a vague report into an actionable, reproducible bug with real evidence."},
        {label:"Immediately escalate to the whole engineering team with no additional detail", correct:false, feedback:"Incorrect — escalating without detail wastes the team's time investigating something you haven't yet characterized yourself."}
      ]}},
  { key:"codelab", label:"Stage 4 — Automate the Mobile Login Flow",
    intro:"Write the core Appium mobile login automation for the regression suite.",
    cfg:{ task:"Write a @Test method that logs in via accessibility id locators for email-field, password-field, and login-button, then asserts the screen-title equals \"Products\".",
      starterCode:"@Test\npublic void mobileLoginSucceeds() {\n    // your code here\n}",
      hint:"@Test\npublic void mobileLoginSucceeds() {\n    driver.findElement(AppiumBy.accessibilityId(\"email-field\")).sendKeys(\"shopper@nimbuscart.com\");\n    driver.findElement(AppiumBy.accessibilityId(\"password-field\")).sendKeys(\"Shopper!123\");\n    driver.findElement(AppiumBy.accessibilityId(\"login-button\")).click();\n    Assert.assertEquals(driver.findElement(AppiumBy.accessibilityId(\"screen-title\")).getText(), \"Products\");\n}",
      requiredPatterns:[
        {regex:/@Test/, label:"Annotated as a TestNG @Test method"},
        {regex:/AppiumBy\.accessibilityId\s*\(\s*"email-field"\s*\)[\s\S]*?\.sendKeys/, label:"Types into the email field"},
        {regex:/AppiumBy\.accessibilityId\s*\(\s*"login-button"\s*\)[\s\S]*?\.click\s*\(\s*\)/, label:"Taps the login button"},
        {regex:/Assert\.assertEquals\s*\([\s\S]*?"Products"/, label:"Asserts the screen title equals \"Products\""}
      ]}},
  { key:"phonesim", label:"Stage 5 — Verify Biometric Fallback",
    intro:"Confirm a failed biometric scan correctly falls back to password login.",
    cfg:{ screenHTML:`<div class="app-mock"><div class="mock-card">Log in to NimbusCart</div><button class="mock-btn" data-action="biometric-prompt">Use Fingerprint</button><div class="mock-card" id="fallback-option" style="display:none;">Use Password Instead \u2713</div></div>`,
      controls:["biometric-fail"], requiredActions:["biometric-prompt","biometric-fail-action"] } },
  { key:"decision", label:"Stage 6 — Make the Release Call",
    intro:"With testing nearly complete, decide whether NimbusCart mobile is ready to ship.",
    cfg:{ scenario:"Checkout correctly handles rotation and offline mode, biometric fallback works, and login automation passes. One low-severity cosmetic bug remains open on a rarely-used settings screen. What's the correct release recommendation?",
      options:[
        {label:"Block the release until every single known issue, including the cosmetic one, is fixed", correct:false, feedback:"Overly cautious — a low-severity cosmetic issue on a rarely-used screen doesn't justify blocking a release with critical flows verified."},
        {label:"Recommend release — critical flows (checkout, offline handling, biometric fallback, login automation) are verified; the remaining issue is low-severity and can be scheduled for a follow-up release", correct:true, feedback:"Correct — this reflects a risk-based release decision grounded in what was actually verified."},
        {label:"Ship immediately without mentioning the known cosmetic issue at all", correct:false, feedback:"Incorrect — known issues should always be disclosed transparently, even minor ones, as part of a professional release recommendation."}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Present the Production Readiness Report",
    intro:"Document your final mobile QA assessment for the team.",
    cfg:{
      scenario:"You verified checkout survives rotation, offline checkout fails gracefully, biometric login falls back correctly, and mobile login automation passes — with one open low-severity cosmetic issue.",
      fields:[
        {key:"title", label:"Report Title",
          options:[
            {text:"Mobile testing done", tier:"weak", feedback:"Too vague — says nothing about the actual outcome or readiness assessment."},
            {text:"Mobile QA results, mostly good", tier:"ok", feedback:"Better, but not specific or professional enough for a real readiness report."},
            {text:"NimbusCart Mobile: critical flows verified, recommended for release with one low-severity issue tracked", tier:"best", feedback:"Specific, professional, and states the actual recommendation."}
          ]},
        {key:"steps", label:"What Was Verified",
          options:[
            {text:"Tested the app", tier:"weak", feedback:"No real detail on what was actually verified."},
            {text:"Tested checkout, login, and biometrics", tier:"ok", feedback:"Better, but missing the specific conditions tested (rotation, offline, fallback)."},
            {text:"Verified checkout preserves data through rotation; checkout fails gracefully offline; biometric login falls back to password on failure; core login flow automated and passing", tier:"best", feedback:"Precise and complete — exactly what a readiness report needs."}
          ]},
        {key:"recommendation", label:"Final Recommendation",
          options:[
            {text:"Not sure yet", tier:"weak", feedback:"A readiness report needs a clear recommendation, not uncertainty."},
            {text:"Probably fine to ship", tier:"ok", feedback:"Too casual and non-committal for a professional release recommendation."},
            {text:"Recommend release — all critical flows verified; one low-severity cosmetic issue tracked for a follow-up release, not blocking", tier:"best", feedback:"Clear, professional, and grounded in the actual testing evidence."}
          ]}
      ]
    }}
];

return {
  lead: "Your tenth assignment as a QA OPS recruit. Learn Android, iOS, and Appium mobile automation — hands-on, using a real interactive phone simulator.",
  brief: "by the end of this module you'll understand mobile app architecture, be able to manually test gestures, permissions, connectivity, and hardware-integration scenarios, and know how Appium extends your Selenium skills from the Selenium module to mobile automation.",
  outcomes: ["20 hands-on chapters, most practiced through a real interactive phone simulator","Appium Code Lab exercises applying Page Object Model to mobile automation","A Final Boss production-readiness assessment across Android, iOS, and automation"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart Mobile — Production Readiness Assessment", stages: BOSS_STAGES,
    debrief: "You verified checkout survives rotation, confirmed graceful offline handling, investigated a crash report systematically, automated the core mobile login flow, verified biometric fallback, made a risk-based release call, and presented a professional readiness report — the complete job of a Mobile QA Engineer." }
};
});
