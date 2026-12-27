/* m09. Content only: the engine lives in js/lesson.js and js/widgets.js. */
QA.module("m09", function (h) {
const CHAPTERS = [
  {
    id:"c1", num:1, title:"Introduction to Automation Testing", eyebrow:"Sector: Automation Foundations",
    badge:"Automation Recruit",
    story:"The Handler opens the Selenium module — the biggest yet. <b>\u201cEverything you've tested by hand, recruit, a script can now do for you, every night, while you sleep.\u201d</b>",
    objectives:["Define automation testing","Understand what automation actually replaces","Recognize automation as a tool, not a universal solution"],
    explainHTML:`<p><strong>Automation testing</strong> uses code to execute test steps and verify results automatically, instead of a human clicking through them by hand. It shines for repetitive, stable, high-value checks run frequently — like a full regression suite before every release.</p>`,
    tip:"Automation multiplies your existing manual testing skill — it doesn't replace the judgment you built in the earlier modules.",
    mistake:"Believing automation eliminates the need for manual testing entirely — exploratory, usability, and one-off investigation work still need a human.",
    example:"NimbusCart's login flow gets tested by a human once, deeply — then automated so it's re-verified automatically on every single future code change.",
    activity:{ type:"decision", instructions:"Decide the correct framing for automation testing.",
      scenario:"A new teammate says: 'Once we automate everything, we won't need manual testers anymore.' Is this accurate?",
      options:[
        {label:"Yes — automation fully replaces manual testing", correct:false, feedback:"Incorrect — automation is best at repetitive, stable checks; exploratory and usability testing still need human judgment."},
        {label:"No — automation handles repetitive regression checks well, but human judgment is still needed for exploratory, usability, and new-feature testing", correct:true, feedback:"Correct — automation and manual testing are complementary, not a full replacement."},
        {label:"No — automation is never worth the investment", correct:false, feedback:"Incorrect — automation provides real, significant value for the right kinds of repetitive checks."}
      ]},
    quiz:[
      {q:"Automation testing is best suited for...", opts:["One-off exploratory investigation","Repetitive, stable checks run frequently","Judging visual design quality","Replacing all human testers"], correct:1, exp:"Automation shines on repeated, stable, high-value regression checks."},
      {q:"What does automation NOT replace?", opts:["Nothing — it replaces everything","Human judgment in exploratory testing","The need for a computer","Regression runs before each release of the product"], correct:1, exp:"Human judgment remains essential for exploratory and usability work."},
      {q:"NimbusCart's login flow being automated after being manually tested once means...", opts:["It will never be manually tested again for any reason","It's now automatically re-verified on every future code change","The API no longer needs testing","Manual testing was wasted effort"], correct:1, exp:"Automation extends the value of that initial manual investigation into ongoing, repeated verification."}
    ]
  },
  {
    id:"c2", num:2, title:"Manual vs Automation &amp; ROI", eyebrow:"Sector: Automation Foundations",
    badge:"ROI Strategist",
    story:"The Handler: <b>\u201cNot everything should be automated. Learn to tell the difference, or you'll waste months building the wrong scripts.\u201d</b>",
    objectives:["Compare manual and automated testing strengths","Understand automation ROI conceptually","Identify good vs poor automation candidates"],
    explainHTML:`<p>Automation pays off (positive <strong>ROI</strong>) for tests that are stable, repeated often, and high-value to re-verify. It's a poor investment for tests run once, on UIs that change constantly, or that need genuine human judgment (like 'does this look right?').</p>`,
    tip:"Ask three questions before automating anything: will this run many times? Is the UI stable? Does verifying it require human judgment?",
    mistake:"Automating a one-off, rarely-run test — the time spent scripting it will likely never be recovered.",
    example:"NimbusCart's login and checkout flows run in every regression cycle — excellent automation candidates. A one-time data migration check is not.",
    activity:{ type:"sorting", instructions:"Sort each scenario into Good Automation Candidate or Better Left Manual.",
      buckets:["Good Automation Candidate","Better Left Manual"],
      items:[
        {label:"Login flow, re-tested on every release", bucket:0},
        {label:"A brand-new UI redesign still being iterated on daily", bucket:1},
        {label:"Checkout, re-tested on every release", bucket:0},
        {label:"A one-time data migration verification", bucket:1},
        {label:"Regression suite run before every deployment", bucket:0},
        {label:"Judging whether a new icon 'feels right' visually", bucket:1}
      ]},
    quiz:[
      {q:"Automation ROI is strongest for tests that are...", opts:["New, still changing and hard to describe in steps","Stable, valuable and repeated often","Only visual/subjective","Impossible to automate"], correct:1, exp:"Frequent, stable, valuable checks are exactly where automation pays off."},
      {q:"Why is automating a UI that changes daily a poor investment?", opts:["It isn't — automate everything immediately","The script breaks faster than it saves time","Daily-changing UIs can't be tested at all","The browser caches the old screen, so the test never sees the change"], correct:1, exp:"Constant script maintenance can outweigh the time automation saves."},
      {q:"A one-time data migration check is generally...", opts:["An excellent automation candidate","A poor automation candidate, since it won't be repeated","Impossible to test","Always automated by default"], correct:1, exp:"The scripting investment likely won't be recovered for a one-off check."}
    ]
  },
  {
    id:"c3", num:3, title:"Java Fundamentals: Variables &amp; Methods", eyebrow:"Sector: Java for QA",
    badge:"Java Apprentice",
    story:"The Handler: <b>\u201cSelenium scripts are Java code. Before automating anything, you need the language itself.\u201d</b>",
    objectives:["Declare and use Java variables","Write a basic Java method","Understand method parameters and return types"],
    explainHTML:`<p>A <strong>variable</strong> stores a typed value: <code>String email = "shopper@nimbuscart.com";</code>. A <strong>method</strong> is a named, reusable block of code: <code>public String greet(String name) { return "Hello, " + name; }</code> — it takes parameters and returns a typed value.</p>`,
    tip:"Give variables and methods names that describe their purpose — loginAsShopper() reads far better than doStuff() six months later.",
    mistake:"Forgetting a method's return type must match what it actually returns — a method declared to return String can't return an int.",
    example:"A reusable loginAs(String email, String password) method is exactly what a Page Object's login helper looks like.",
    activity:{ type:"codelab", instructions:"Write a Java method called isValidEmail that takes a String and returns a boolean indicating whether it contains an '@' symbol.",
      task:"Write: public boolean isValidEmail(String email) { ... } that returns true if email contains '@'.",
      starterCode:"public boolean isValidEmail(String email) {\n    // your code here\n}",
      hint:"public boolean isValidEmail(String email) {\n    return email.contains(\"@\");\n}",
      requiredPatterns:[
        {regex:/public\s+boolean\s+isValidEmail\s*\(\s*String\s+email\s*\)/, label:"Method signature: public boolean isValidEmail(String email)"},
        {regex:/\.contains\s*\(\s*"@"\s*\)/, label:"Checks for '@' using .contains(\"@\")"},
        {regex:/return\s+/, label:"Uses a return statement"}
      ]},
    quiz:[
      {q:"A Java method's return type must...", opts:["Never be specified","Match what the method returns","Match the type of the method's first parameter","Always be a String"], correct:1, exp:"Java enforces that the declared and actual return types match."},
      {q:"String email = \"a@b.com\"; declares...", opts:["A method","A variable of type String","A constant that cannot be changed later","An import statement"], correct:1, exp:"This is a basic typed variable declaration."},
      {q:"Why give methods descriptive names like loginAsShopper()?", opts:["The compiler can find unused methods by looking at their names","The code is easier to read and maintain","Java requires descriptive names","Short names are always better"], correct:1, exp:"Clear naming is essential for long-term code maintainability."}
    ]
  },
  {
    id:"c4", num:4, title:"Java Fundamentals: Classes &amp; Objects", eyebrow:"Sector: Java for QA",
    badge:"Object Modeler",
    story:"The Handler: <b>\u201cEvery Page Object you'll ever write is just a class. Understand the shape first.\u201d</b>",
    objectives:["Understand a class as a blueprint","Understand an object as an instance of a class","Connect this directly to Page Object Model"],
    explainHTML:`<p>A <strong>class</strong> is a blueprint defining fields and methods. An <strong>object</strong> is a real instance created from that blueprint via <code>new</code>: <code>LoginPage loginPage = new LoginPage(driver);</code>. Every Selenium Page Object you'll write is exactly this pattern.</p>`,
    tip:"Think of a class as a cookie cutter and objects as the actual cookies — one blueprint, many independent instances.",
    mistake:"Confusing a class (the blueprint/type) with an object (an actual instance) — 'LoginPage' is the class; 'loginPage' is a specific object of that class.",
    example:"new LoginPage(driver) creates a real, usable LoginPage object you can call .loginAs(...) on.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"Class", def:"A blueprint defining fields and methods"},
        {term:"Object", def:"A real instance created from a class via new"},
        {term:"Field", def:"A variable that belongs to a class/object"},
        {term:"Constructor", def:"A special method that initializes a new object"}
      ]},
    quiz:[
      {q:"A class is best described as...", opts:["A list of tests that are run one after another","A blueprint of fields and methods","A running program","An error message"], correct:1, exp:"Classes are blueprints/types; objects are actual instances."},
      {q:"new LoginPage(driver) does what?", opts:["Deletes a class","Creates an object of the LoginPage class","Defines a new method","Opens the login page in a new browser window"], correct:1, exp:"'new' instantiates an actual object from the class blueprint."},
      {q:"Page Object Model classes like LoginPage are examples of...", opts:["Interfaces that Selenium provides for every web page","Classes whose objects are used in tests","Return types only","Java keywords"], correct:1, exp:"Each Page Object is a class; each usage in a test creates an object."}
    ]
  },
  {
    id:"c5", num:5, title:"Inheritance &amp; Polymorphism", eyebrow:"Sector: Java for QA",
    badge:"OOP Specialist",
    story:"The Handler: <b>\u201cEvery Page Object you write extends BasePage. This is exactly why.\u201d</b>",
    objectives:["Understand inheritance as sharing behavior between classes","Understand polymorphism conceptually","Connect both to the BasePage pattern"],
    explainHTML:`<p><strong>Inheritance</strong> lets one class (<code>LoginPage</code>) reuse fields and methods from another (<code>BasePage</code>) via <code>extends</code>, avoiding duplicated code across every Page Object. <strong>Polymorphism</strong> means different classes can respond differently to the same method call, treated through a shared, common type.</p>`,
    tip:"If you find yourself copy-pasting the same helper method into multiple Page Object classes, that's a signal it belongs in the shared BasePage instead.",
    mistake:"Duplicating wait/click helper methods in every single Page Object class instead of inheriting them once from BasePage.",
    example:"public class LoginPage extends BasePage lets LoginPage immediately reuse BasePage's click(), type(), and wait helper methods for free.",
    activity:{ type:"flashcards", instructions:"Flip each card to see the concept explained.",
      cards:[
        {front:"Inheritance", back:"One class reuses fields/methods from another via extends, avoiding duplication."},
        {front:"extends", back:"The Java keyword that establishes an inheritance relationship between two classes."},
        {front:"Polymorphism", back:"Different classes can respond differently to the same method call through a shared type."},
        {front:"BasePage", back:"The shared parent class every Page Object extends, holding common wait/click helpers."}
      ]},
    quiz:[
      {q:"Inheritance's main benefit is...", opts:["Letting two classes change each other's private fields","Sharing code between classes","Deleting unused classes","Hiding all methods"], correct:1, exp:"Inheritance centralizes shared behavior in one parent class."},
      {q:"public class LoginPage extends BasePage means...", opts:["LoginPage replaces BasePage entirely","LoginPage inherits BasePage's fields and methods","BasePage is deleted","LoginPage cannot have its own methods"], correct:1, exp:"extends establishes the inheritance relationship."},
      {q:"Why avoid duplicating wait/click helpers across every Page Object?", opts:["Duplication is actually preferred","One shared copy is easier to maintain","Java forbids duplicated methods","Each copy opens its own browser, which slows down the suite"], correct:1, exp:"Centralizing shared logic in BasePage keeps the framework maintainable."}
    ]
  },
  {
    id:"c6", num:6, title:"Collections &amp; Exception Handling", eyebrow:"Sector: Java for QA",
    badge:"Data Handler",
    story:"The Handler: <b>\u201cA list of found elements. A test that might throw. Both come up constantly in automation.\u201d</b>",
    objectives:["Use a List to hold multiple elements or values","Understand try/catch for handling exceptions","Recognize common Selenium exceptions"],
    explainHTML:`<p>A <strong>List</strong> (<code>List&lt;WebElement&gt; products = driver.findElements(...)</code>) holds an ordered collection of items — exactly what <code>findElements</code> returns. <strong>try/catch</strong> handles exceptions gracefully: <code>try { ... } catch (NoSuchElementException e) { ... }</code> instead of letting the whole test crash unexpectedly.</p>`,
    tip:"driver.findElements() (plural) returns an empty List if nothing matches — driver.findElement() (singular) throws an exception instead. Choosing the right one matters.",
    mistake:"Using findElement() when checking whether something exists — it throws NoSuchElementException instead of letting you handle 'not present' gracefully.",
    example:"List<WebElement> products = driver.findElements(By.cssSelector(\".product-card\")); products.size() safely tells you how many products loaded, even if it's zero.",
    activity:{ type:"matching", instructions:"Click a term, then click its correct definition.",
      pairs:[
        {term:"List<WebElement>", def:"An ordered collection, exactly what findElements returns"},
        {term:"try/catch", def:"Handles an exception gracefully instead of crashing the test"},
        {term:"NoSuchElementException", def:"Thrown when findElement finds no matching element"},
        {term:"findElements (plural)", def:"Returns an empty List instead of throwing, if nothing matches"}
      ]},
    quiz:[
      {q:"driver.findElements() (plural) returns what if nothing matches?", opts:["null","An empty List","An exception is always thrown","A single WebElement"], correct:1, exp:"findElements never throws for zero matches — it returns an empty List."},
      {q:"try/catch is used to...", opts:["Always crash the test immediately","Handle an exception without a crash","Skip writing tests entirely","Repeat a step until it passes or the time runs out"], correct:1, exp:"try/catch lets you respond to expected failure conditions cleanly."},
      {q:"Why prefer findElements() over findElement() when just checking existence?", opts:["It waits longer for the element before it gives up and reports a failure","It returns an empty list instead of throwing","findElement() is always faster","findElements() only works once"], correct:1, exp:"findElements() returning an empty list is easier to handle than a thrown exception."}
    ]
  },
  {
    id:"c7", num:7, title:"Maven &amp; Project Structure", eyebrow:"Sector: Framework Setup",
    badge:"Build Engineer",
    story:"The Handler: <b>\u201cA real framework isn't one script. It's an organized project. Learn the standard shape.\u201d</b>",
    objectives:["Understand Maven's role in dependency management and builds","Recognize the standard Maven folder structure","Understand pom.xml as the project's configuration file"],
    explainHTML:`<p><strong>Maven</strong> manages a Java project's dependencies (like Selenium and TestNG) and build process, defined in <strong>pom.xml</strong>. The standard structure separates <code>src/main/java</code> (framework code, like Page Objects) from <code>src/test/java</code> (actual test classes) — main and test are always kept clearly separate.</p>`,
    tip:"src/main vs src/test isn't arbitrary — reusable framework code (Page Objects, utilities) belongs in main; actual test methods belong in test.",
    mistake:"Putting Page Object classes in src/test/java instead of src/main/java, blurring the line between reusable framework code and the tests that use it.",
    example:"NimbusCart's automation framework keeps LoginPage.java in src/main/java/pages, and LoginTest.java in src/test/java/tests.",
    activity:{ type:"diagram", instructions:"Click through each part of a standard Maven project structure.",
      nodes:[
        {label:"pom.xml", detail:"Declares dependencies (Selenium, TestNG) and build configuration."},
        {label:"src/main/java", detail:"Reusable framework code — Page Objects, utilities, config readers."},
        {label:"src/test/java", detail:"Actual test classes that use the framework code from src/main."},
        {label:"src/test/resources", detail:"Configuration files like config.properties, used by tests."},
        {label:"testng.xml", detail:"Defines the test suite — which classes run, and how (e.g. parallel)."}
      ]},
    quiz:[
      {q:"pom.xml is used to...", opts:["List the test classes in the order they should run","Declare dependencies and build settings","Run the browser directly","Replace Java entirely"], correct:1, exp:"pom.xml is Maven's central project configuration file."},
      {q:"Reusable Page Object classes should live in...", opts:["src/test/java","src/main/java","pom.xml directly","testng.xml"], correct:1, exp:"Reusable framework code belongs in src/main/java, separate from tests."},
      {q:"Why keep src/main and src/test clearly separate?", opts:["It's arbitrary and doesn't matter","It keeps reusable framework code distinct from the tests that use it","Java requires exactly this split for compilation","test code can't use main code otherwise"], correct:1, exp:"This separation is a core, meaningful convention for framework maintainability."}
    ]
  },
  {
    id:"c8", num:8, title:"Selenium WebDriver &amp; Launching Browsers", eyebrow:"Sector: Selenium Core",
    badge:"Driver Operator",
    story:"The Handler: <b>\u201cWebDriver is your remote control for a real browser. Learn to launch one.\u201d</b>",
    objectives:["Understand WebDriver as the interface controlling a real browser","Launch a Chrome browser via ChromeDriver","Navigate to a real URL"],
    explainHTML:`<p><strong>WebDriver</strong> is Selenium's interface for controlling a real browser programmatically. <code>WebDriver driver = new ChromeDriver();</code> launches a real Chrome window; <code>driver.get(url)</code> navigates it to a URL.</p>`,
    tip:"WebDriverManager (used in this module's framework) automatically downloads the matching chromedriver binary — no manual driver version management needed.",
    mistake:"Forgetting to call driver.quit() at the end of a test, leaving orphaned browser processes running and consuming resources.",
    example:"driver.get(\"http://localhost:3000/shop/login.html\"); opens NimbusCart's real login page in a real, automatable browser window.",
    activity:{ type:"codelab", instructions:"Write the Java code to launch a Chrome browser and navigate to NimbusCart's login page.",
      task:"Declare a WebDriver, instantiate ChromeDriver, and navigate to \"http://localhost:3000/shop/login.html\".",
      starterCode:"// your code here\n",
      hint:"WebDriver driver = new ChromeDriver();\ndriver.get(\"http://localhost:3000/shop/login.html\");",
      requiredPatterns:[
        {regex:/WebDriver\s+driver\s*=\s*new\s+ChromeDriver\s*\(\s*\)/, label:"Declares and instantiates: WebDriver driver = new ChromeDriver();"},
        {regex:/driver\.get\s*\(\s*"http:\/\/localhost:3000\/shop\/login\.html"\s*\)/, label:"Navigates with driver.get(\"http://localhost:3000/shop/login.html\")"}
      ]},
    quiz:[
      {q:"WebDriver is best described as...", opts:["A type of test data","Selenium's interface for controlling a browser","A Java collection","A browser extension that records what a tester clicks and types"], correct:1, exp:"WebDriver is the core interface for browser automation."},
      {q:"driver.get(url) does what?", opts:["Deletes the browser","Opens the given URL","Sends a GET request without a browser","Closes the browser"], correct:1, exp:"get() loads the specified URL in the browser."},
      {q:"Why is forgetting driver.quit() a problem?", opts:["The next test starts with the same login session","Browser processes keep running","It deletes test results","It's required by Java syntax"], correct:1, exp:"Unclosed browser instances accumulate and waste system resources."}
    ]
  },
  {
    id:"c9", num:9, title:"Finding Elements: CSS Selectors &amp; XPath", eyebrow:"Sector: Selenium Core",
    badge:"Locator Expert",
    story:"The Handler: <b>\u201cBefore you can click anything, you have to find it. This is the single most important Selenium skill.\u201d</b>",
    objectives:["Locate elements using By.id and By.cssSelector","Understand when XPath is needed over CSS","Write a stable, specific locator"],
    explainHTML:`<p><code>By.id("login-btn")</code> and <code>By.cssSelector(".add-to-cart-btn")</code> are the most common, fastest locator strategies. <strong>XPath</strong> (<code>By.xpath("//button[text()='Checkout']")</code>) is more powerful — it can locate by visible text or complex relationships CSS can't express — but is generally slower and more brittle.</p>`,
    tip:"Prefer By.id whenever a stable id exists — it's the fastest, least brittle locator strategy available.",
    mistake:"Writing a locator tied to visual position or deeply nested structure (like the 3rd div inside the 2nd div) — it breaks the instant the page layout changes even slightly.",
    example:"By.id(\"search-input\") on NimbusCart's products page is far more stable than a fragile positional XPath.",
    activity:{ type:"codelab", instructions:"Write a Java locator for NimbusCart's search input, and one for every product card on the page.",
      task:"Declare a By locator for the search input (id=\"search-input\"), and a By locator for all elements with class \"product-card\".",
      starterCode:"// your code here\n",
      hint:"By searchInput = By.id(\"search-input\");\nBy productCards = By.cssSelector(\".product-card\");",
      requiredPatterns:[
        {regex:/By\s+\w+\s*=\s*By\.id\s*\(\s*"search-input"\s*\)/, label:"Locates the search input via By.id(\"search-input\")"},
        {regex:/By\s+\w+\s*=\s*By\.cssSelector\s*\(\s*"\.product-card"\s*\)/, label:"Locates product cards via By.cssSelector(\".product-card\")"}
      ]},
    quiz:[
      {q:"The fastest, least brittle locator strategy, when available, is...", opts:["Positional XPath","By.id","Random guessing","By.className only, ignoring ids"], correct:1, exp:"IDs are typically unique and stable, making them the preferred locator."},
      {q:"XPath is especially useful when you need to...", opts:["Locate purely by a stable id","Locate by visible text","Locate an element in the shortest possible time","Skip writing locators entirely"], correct:1, exp:"XPath's text() and axis navigation cover cases CSS selectors can't."},
      {q:"Why avoid a locator based on visual position (like 'the 3rd div')?", opts:["Positional locators are always best","It breaks the moment the page layout changes even slightly","Position never changes","CSS can't express position at all"], correct:1, exp:"Positional locators are extremely brittle to layout changes."}
    ]
  },
  {
    id:"c10", num:10, title:"Interacting with Elements", eyebrow:"Sector: Selenium Core",
    badge:"Interaction Specialist",
    story:"The Handler: <b>\u201cFinding an element is step one. Now actually type into it, click it, check it.\u201d</b>",
    objectives:["Use sendKeys() to type into a field","Use click() on buttons and checkboxes","Clear a field before typing into it"],
    explainHTML:`<p><code>element.sendKeys("text")</code> types into a field. <code>element.click()</code> clicks a button, checkbox, or radio button. <code>element.clear()</code> empties a field first — without it, new text is appended to whatever was already there.</p>`,
    tip:"Always clear() a text field before sendKeys() unless you specifically intend to append text to existing content.",
    mistake:"Forgetting .clear() before .sendKeys(), silently appending new text to old text left over from a previous test run.",
    example:"driver.findElement(By.id(\"email\")).clear(); then .sendKeys(\"shopper@nimbuscart.com\"); is the correct, safe pattern for filling NimbusCart's login form.",
    activity:{ type:"codelab", instructions:"Write the Java code to clear and fill NimbusCart's email field, then click the login button.",
      task:"Find the email field (id=\"email\"), clear it, type \"shopper@nimbuscart.com\", then click the login button (id=\"login-btn\").",
      starterCode:"// your code here\n",
      hint:"driver.findElement(By.id(\"email\")).clear();\ndriver.findElement(By.id(\"email\")).sendKeys(\"shopper@nimbuscart.com\");\ndriver.findElement(By.id(\"login-btn\")).click();",
      requiredPatterns:[
        {regex:/findElement\s*\(\s*By\.id\s*\(\s*"email"\s*\)\s*\)\s*\.clear\s*\(\s*\)/, label:"Clears the email field before typing"},
        {regex:/findElement\s*\(\s*By\.id\s*\(\s*"email"\s*\)\s*\)\s*\.sendKeys\s*\(\s*"shopper@nimbuscart\.com"\s*\)/, label:"Types the email with .sendKeys(\"shopper@nimbuscart.com\")"},
        {regex:/findElement\s*\(\s*By\.id\s*\(\s*"login-btn"\s*\)\s*\)\s*\.click\s*\(\s*\)/, label:"Clicks the login button"}
      ]},
    quiz:[
      {q:"sendKeys() is used to...", opts:["Click a button","Type text into a field","Delete an element","Take a screenshot"], correct:1, exp:"sendKeys() simulates typing into a field."},
      {q:"What happens if you forget .clear() before .sendKeys()?", opts:["Nothing, it's identical","The new text is added to the old text","The test always fails","The new text is ignored until the field loses focus"], correct:1, exp:"Without clearing, sendKeys() appends rather than replaces."},
      {q:"element.click() is used for...", opts:["Only text fields","Buttons, checkboxes and radio buttons","Only screenshots","Submitting a form by pressing Enter in a field"], correct:1, exp:"click() works on any clickable element, including checkboxes and radio buttons."}
    ]
  },
  {
    id:"c11", num:11, title:"Dropdowns &amp; Tables", eyebrow:"Sector: Selenium Core",
    badge:"Structure Handler",
    story:"The Handler: <b>\u201cNot every element is a simple button. Dropdowns and tables need their own approach.\u201d</b>",
    objectives:["Use the Select class to handle native dropdowns","Locate and iterate over table rows","Recognize when a dropdown is NOT a native <select>"],
    explainHTML:`<p>Java's <code>Select</code> class wraps a native <code>&lt;select&gt;</code> dropdown: <code>new Select(driver.findElement(By.id("category-filter"))).selectByVisibleText("Electronics");</code>. Tables are typically handled by locating rows (<code>By.cssSelector("tr")</code>) and iterating over the resulting List.</p>`,
    tip:"If Select throws an error on what looks like a dropdown, it's very likely a custom JavaScript dropdown, not a native <select> — it needs regular click() interactions instead.",
    mistake:"Trying to use the Select class on a custom (non-native) JavaScript dropdown — Select only works on real <select> HTML elements.",
    example:"NimbusCart's category filter on the products page is a native <select>, making Select the correct tool for automating it.",
    activity:{ type:"codelab", instructions:"Write the Java code to select \"Electronics\" from NimbusCart's category dropdown.",
      task:"Wrap the category-filter element in a Select object and choose \"Electronics\" by visible text.",
      starterCode:"// your code here\n",
      hint:"Select dropdown = new Select(driver.findElement(By.id(\"category-filter\")));\ndropdown.selectByVisibleText(\"Electronics\");",
      requiredPatterns:[
        {regex:/Select\s+\w+\s*=\s*new\s+Select\s*\(\s*driver\.findElement\s*\(\s*By\.id\s*\(\s*"category-filter"\s*\)\s*\)\s*\)/, label:"Wraps the dropdown in a Select object"},
        {regex:/\.selectByVisibleText\s*\(\s*"Electronics"\s*\)/, label:"Selects \"Electronics\" via .selectByVisibleText(...)"}
      ]},
    quiz:[
      {q:"Java's Select class works on...", opts:["Any clickable element","Only native <select> HTML dropdowns","Only tables","Only checkboxes"], correct:1, exp:"Select specifically wraps real <select> elements."},
      {q:"If Select throws an error on what looks like a dropdown, it's likely...", opts:["A <select> whose options were loaded after the page","A custom dropdown, not a real <select>","Always a locator typo","Impossible to happen"], correct:1, exp:"Custom dropdowns need regular click()-based interaction instead of Select."},
      {q:"Tables are typically automated by...", opts:["Using the Select class","Locating rows and iterating over the resulting List","A special TableElement type built into Selenium","They can't be automated"], correct:1, exp:"Row-based List iteration is the standard approach for tables."}
    ]
  },
  {
    id:"c12", num:12, title:"Frames, Alerts &amp; Multiple Windows", eyebrow:"Sector: Selenium Core",
    badge:"Context Switcher",
    story:"The Handler: <b>\u201cSometimes what you need to click isn't even in the main page context. Learn to switch.\u201d</b>",
    objectives:["Understand switching into and out of iframes","Handle native browser alerts","Switch between multiple browser windows/tabs"],
    explainHTML:`<p><code>driver.switchTo().frame("frameName")</code> moves Selenium's focus into an iframe — elements inside are invisible to Selenium until you switch in. <code>driver.switchTo().alert().accept()</code> handles a native browser alert. <code>driver.switchTo().window(handle)</code> moves focus to a different browser tab/window.</p>`,
    tip:"Always switchTo().defaultContent() to return to the main page after finishing work inside an iframe — forgetting this causes confusing 'element not found' errors on the next step.",
    mistake:"Trying to interact with an element inside an iframe without switching into it first — Selenium simply won't find it, since it isn't in the current context.",
    example:"A payment provider's embedded card-entry iframe would require switching in before Selenium could type into its fields.",
    activity:{ type:"matching", instructions:"Click a scenario, then click the correct Selenium approach.",
      pairs:[
        {term:"An element lives inside an <iframe>", def:"driver.switchTo().frame(...) before interacting with it"},
        {term:"A native browser confirm() dialog appears", def:"driver.switchTo().alert().accept() or .dismiss()"},
        {term:"Clicking a link opens a new browser tab", def:"driver.switchTo().window(handle) to move focus to it"},
        {term:"Finished working inside an iframe", def:"driver.switchTo().defaultContent() to return to the main page"}
      ]},
    quiz:[
      {q:"Why can't Selenium find an element inside an iframe by default?", opts:["It always can, no switching needed","Selenium's focus must first switch into that iframe's context","iframes are invisible to HTML entirely","It's a bug in Selenium"], correct:1, exp:"switchTo().frame() is required before interacting with iframe content."},
      {q:"driver.switchTo().alert().accept() does what?", opts:["Dismisses a browser alert","Confirms a native alert","Switches to a new tab","Reads the alert text and leaves the alert open"], correct:1, exp:"accept() confirms/accepts the currently displayed native alert."},
      {q:"Forgetting switchTo().defaultContent() after working in an iframe causes...", opts:["The iframe being reloaded each time the test looks for an element","'Element not found' errors on the main page","The browser to close","An immediate crash"], correct:1, exp:"Selenium's focus stays in the iframe context until explicitly switched back."}
    ]
  },
  {
    id:"c13", num:13, title:"Waits &amp; Synchronization", eyebrow:"Sector: Reliability",
    badge:"Sync Master",
    story:"The Handler: <b>\u201cThis single topic causes more flaky automation than everything else combined. Get it right.\u201d</b>",
    objectives:["Understand why waits are necessary","Use WebDriverWait for explicit waits","Understand why Thread.sleep() is a bad practice"],
    explainHTML:`<p>Web pages load and update asynchronously — an element might not exist yet the instant your script looks for it. <strong>Explicit waits</strong> (<code>new WebDriverWait(driver, Duration.ofSeconds(10)).until(ExpectedConditions.elementToBeClickable(locator))</code>) poll repeatedly until a real condition is true, or time out with a clear failure.</p>`,
    tip:"Explicit waits are both faster (proceed the instant the condition is true) AND more reliable (wait long enough on a genuinely slow page) than a fixed Thread.sleep().",
    mistake:"Using Thread.sleep(5000) instead of an explicit wait — it's slow on fast pages and still unreliable on genuinely slow ones.",
    example:"BasePage's waitClickable(locator) helper (used by every Page Object in this module's framework) is a real explicit wait, not a fixed sleep.",
    activity:{ type:"codelab", instructions:"Write a proper explicit wait for NimbusCart's login button becoming clickable, instead of using Thread.sleep().",
      task:"Create a WebDriverWait (10 second timeout) and use it to wait until the login button (id=\"login-btn\") is clickable.",
      starterCode:"// your code here\n",
      hint:"WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));\nwait.until(ExpectedConditions.elementToBeClickable(By.id(\"login-btn\")));",
      requiredPatterns:[
        {regex:/WebDriverWait\s+\w+\s*=\s*new\s+WebDriverWait\s*\(\s*driver\s*,\s*Duration\.ofSeconds\s*\(\s*10\s*\)\s*\)/, label:"Creates a WebDriverWait with a 10 second timeout"},
        {regex:/\.until\s*\(\s*ExpectedConditions\.elementToBeClickable\s*\(\s*By\.id\s*\(\s*"login-btn"\s*\)\s*\)\s*\)/, label:"Waits for the login button to be clickable"}
      ],
      forbiddenPatterns:[
        {regex:/Thread\.sleep/, label:"Avoids Thread.sleep() (a fixed, unreliable wait)"}
      ]},
    quiz:[
      {q:"Why is Thread.sleep() considered bad practice for waiting?", opts:["It's actually the best approach","It is too long for fast pages, too short for slow ones","It's forbidden by Java syntax","It stops the browser as well, so the page cannot finish loading in the meantime"], correct:1, exp:"Fixed sleeps don't adapt to actual page conditions."},
      {q:"An explicit WebDriverWait does what?", opts:["Waits a fixed amount of time regardless of conditions","Polls repeatedly until a real condition is true, or times out","Immediately fails every time","Replaces the need for locators"], correct:1, exp:"Explicit waits check the actual condition repeatedly, not a blind timer."},
      {q:"ExpectedConditions.elementToBeClickable checks that an element is...", opts:["Only present in the DOM, nothing else","Visible AND enabled, ready to actually be clicked","Deleted","Inside an iframe"], correct:1, exp:"Clickability requires both visibility and being enabled."}
    ]
  },
  {
    id:"c14", num:14, title:"Screenshots &amp; Debugging", eyebrow:"Sector: Reliability",
    badge:"Debug Investigator",
    story:"The Handler: <b>\u201cA failed test with no evidence is nearly useless. Always capture what actually happened.\u201d</b>",
    objectives:["Capture a screenshot on test failure","Read a stack trace to locate the actual failure point","Apply a systematic approach to debugging a failing test"],
    explainHTML:`<p>Capturing a screenshot at the moment of failure (<code>((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE)</code>) preserves crucial visual evidence — the page can look completely different by the time you investigate later. A stack trace shows exactly which line and which exception caused the failure — read it top to bottom.</p>`,
    tip:"Centralize failure screenshots in a single @AfterMethod hook (like this module's BaseTest) so every test gets one automatically, with zero extra code per test.",
    mistake:"Only looking at the top-line error message and ignoring the rest of the stack trace, which often reveals the actual root cause several lines down.",
    example:"A NoSuchElementException stack trace pointing to LoginPage.java line 23 tells you exactly which locator to double-check first.",
    activity:{ type:"decision", instructions:"Decide the correct debugging approach.",
      scenario:"A previously passing test now fails with NoSuchElementException on the login button locator. What's the most systematic first debugging step?",
      options:[
        {label:"Immediately rewrite the entire test from scratch", correct:false, feedback:"Premature — the issue is likely a specific, small change, not a reason to discard the whole test."},
        {label:"Check whether the login button's actual id in the real page still matches the locator used in LoginPage.java", correct:true, feedback:"Correct — a changed id is the single most common cause of this exact exception; verify it directly before assuming anything else."},
        {label:"Assume the test is flaky and just re-run it repeatedly until it passes", correct:false, feedback:"Incorrect — re-running blindly ignores the actual root cause and risks masking a real, reportable UI change."}
      ]},
    quiz:[
      {q:"Why capture a screenshot at the moment of test failure?", opts:["It's not useful","The page can look completely different by the time you investigate later","Screenshots replace the need for stack traces","It slows down debugging"], correct:1, exp:"Failure-moment evidence is often impossible to reconstruct later."},
      {q:"A stack trace primarily helps you...", opts:["See the state of the page at the moment when the test failed","Find the line and exception behind the failure","Automatically fix the bug","Skip the test permanently"], correct:1, exp:"Stack traces pinpoint the real failure location."},
      {q:"NoSuchElementException on a previously passing locator most commonly means...", opts:["A random, unexplainable glitch","The element's id or structure has changed","The test ran in a different time zone from the machine it was written on","Selenium itself is broken"], correct:1, exp:"A changed id is the most common, most worth-checking-first cause."}
    ]
  },
  {
    id:"c15", num:15, title:"Data-Driven Testing", eyebrow:"Sector: Framework Design",
    badge:"Data Strategist",
    story:"The Handler: <b>\u201cOne test, five different login credentials. Don't write the same test five times — drive it with data.\u201d</b>",
    objectives:["Understand data-driven testing conceptually","Recognize TestNG's @DataProvider pattern","Know when external data sources (CSV/Excel) are worth the complexity"],
    explainHTML:`<p><strong>Data-driven testing</strong> runs the same test logic repeatedly against different input data, instead of duplicating near-identical test methods. TestNG's <code>@DataProvider</code> supplies rows of data to a test method automatically — each row runs as its own test execution.</p>`,
    tip:"Start with a simple in-code @DataProvider; only reach for external CSV/Excel files once the dataset genuinely grows too large to comfortably maintain in code.",
    mistake:"Copy-pasting a nearly identical test method five times just to test five different input combinations, instead of parameterizing one test with a DataProvider.",
    example:"A single loginTest(String email, String password, boolean expectedSuccess) method, driven by five rows of data, replaces five separate copy-pasted test methods.",
    activity:{ type:"order", instructions:"Arrange the data-driven testing workflow in the correct order.",
      items:["Identify the input combinations worth testing","Define a @DataProvider supplying rows of test data","Write ONE parameterized test method using that data","TestNG runs the test once per data row automatically","Review results — each row shows individually in the report"]},
    quiz:[
      {q:"Data-driven testing's main benefit is...", opts:["Writing more duplicated test methods","One test method covers many data sets","Tests read their data from the live database of the shop","Making tests run slower on purpose"], correct:1, exp:"One parameterized test replaces many near-duplicate ones."},
      {q:"TestNG's @DataProvider is used to...", opts:["Create the database tables that a test needs","Supply rows of data to a test method","Take screenshots","Handle exceptions"], correct:1, exp:"@DataProvider feeds data rows into the annotated test method."},
      {q:"When is reaching for an external CSV/Excel data source worth the added complexity?", opts:["When more than one browser is used to run the same set of tests","When the data is too large to manage in code","Never — always keep data in code","Only for UI tests, never API tests"], correct:1, exp:"Start simple; add external data sources only when genuinely justified by scale."}
    ]
  },
  {
    id:"c16", num:16, title:"TestNG Fundamentals", eyebrow:"Sector:Framework Design",
    badge:"Test Runner Specialist",
    story:"The Handler: <b>\u201cTestNG is what actually runs your tests, organizes them, and reports the results.\u201d</b>",
    objectives:["Understand TestNG's role as a test framework/runner","Recognize key TestNG annotations","Understand TestNG assertions"],
    explainHTML:`<p><strong>TestNG</strong> is the framework that discovers, runs, and reports on your test methods. Key annotations: <code>@Test</code> marks a test method, <code>@BeforeMethod</code>/<code>@AfterMethod</code> run setup/teardown around every test, and <code>Assert.assertEquals(actual, expected)</code> verifies an expected outcome.</p>`,
    tip:"@BeforeMethod/@AfterMethod running around EVERY test (not just once per class) is exactly what gives each test a fresh, isolated browser instance.",
    mistake:"Using @BeforeClass instead of @BeforeMethod for browser setup, accidentally sharing one browser instance across many tests and breaking test isolation.",
    example:"This module's BaseTest.java uses @BeforeMethod to launch a fresh browser and @AfterMethod to quit it, for every single test method.",
    activity:{ type:"memory", instructions:"Flip two cards to match each TestNG concept with its meaning.",
      pairs:[
        {term:"@Test", def:"Marks a method as an executable test case"},
        {term:"@BeforeMethod", def:"Runs setup code before every single test method"},
        {term:"@AfterMethod", def:"Runs teardown code after every single test method"},
        {term:"Assert.assertEquals", def:"Verifies an actual value matches an expected one"}
      ]},
    quiz:[
      {q:"@BeforeMethod runs...", opts:["Once for the whole suite","Before every single test method","Only if the test fails","After the whole class finishes"], correct:1, exp:"@BeforeMethod executes before each individual test method."},
      {q:"Using @BeforeClass instead of @BeforeMethod for browser setup risks...", opts:["Starting a new browser for every assertion in the class","Sharing one browser between tests","Faster, more reliable tests","Nothing — they're identical"], correct:1, exp:"Per-class setup shares state across tests that should be independent."},
      {q:"Assert.assertEquals(actual, expected) does what?", opts:["Prints a log message only","Fails the test if the two values differ","Writes both values to the report and carries on with the test","Launches a browser"], correct:1, exp:"Assertions are how a test actually verifies correctness."}
    ]
  },
  {
    id:"c17", num:17, title:"Page Object Model", eyebrow:"Sector: Framework Design",
    badge:"POM Architect",
    story:"The Handler: <b>\u201cThe single most important design pattern in this entire module. Build one for real.\u201d</b>",
    objectives:["Understand Page Object Model's purpose","Write a Page Object class with locators and action methods","Understand why POM keeps a large suite maintainable"],
    explainHTML:`<p><strong>Page Object Model (POM)</strong> represents each page as a class: locators as fields, user actions as methods. Tests then read like business steps (<code>loginPage.loginAs(email, password)</code>) instead of raw Selenium calls repeated everywhere — and when the UI changes, exactly one class needs updating.</p>`,
    tip:"A good Page Object method describes WHAT the user does (loginAs), not HOW Selenium does it — that implementation detail stays hidden inside the method.",
    mistake:"Writing raw driver.findElement(...) calls directly inside test methods instead of through Page Object methods — this duplicates locators everywhere and makes UI changes painful.",
    example:"NimbusCart's real LoginPage class (in this module's automation framework) exposes loginAs(email, password) — every test reuses this one method instead of repeating raw Selenium calls.",
    activity:{ type:"codelab", instructions:"Write a minimal Page Object method for logging in, following the Page Object Model pattern.",
      task:"Inside a LoginPage class, write a method loginAs(String email, String password) that types into the email and password fields and clicks login.",
      starterCode:"public void loginAs(String email, String password) {\n    // your code here\n}",
      hint:"public void loginAs(String email, String password) {\n    driver.findElement(By.id(\"email\")).sendKeys(email);\n    driver.findElement(By.id(\"password\")).sendKeys(password);\n    driver.findElement(By.id(\"login-btn\")).click();\n}",
      requiredPatterns:[
        {regex:/public\s+void\s+loginAs\s*\(\s*String\s+email\s*,\s*String\s+password\s*\)/, label:"Method signature: public void loginAs(String email, String password)"},
        {regex:/By\.id\s*\(\s*"email"\s*\)[\s\S]*?\.sendKeys\s*\(\s*email\s*\)/, label:"Types the email parameter into the email field"},
        {regex:/By\.id\s*\(\s*"password"\s*\)[\s\S]*?\.sendKeys\s*\(\s*password\s*\)/, label:"Types the password parameter into the password field"},
        {regex:/By\.id\s*\(\s*"login-btn"\s*\)[\s\S]*?\.click\s*\(\s*\)/, label:"Clicks the login button"}
      ]},
    quiz:[
      {q:"Page Object Model's core idea is...", opts:["Writing raw Selenium calls directly in every test","Representing each page as a class, with locators as fields and actions as methods","Avoiding classes entirely","Using only XPath locators"], correct:1, exp:"POM organizes page structure and behavior into dedicated classes."},
      {q:"Why does loginPage.loginAs(email, password) read better than raw Selenium calls in a test?", opts:["It doesn't — raw calls are always clearer","It reads like a business step", "It skips the login form, so the test finishes sooner","POM methods can't take parameters"], correct:1, exp:"POM methods express intent, not low-level mechanics."},
      {q:"When the login page's HTML changes, POM means you update...", opts:["Every test method that logs in","Just the one LoginPage class","Nothing, ever","Only pom.xml"], correct:1, exp:"Centralized locators mean a UI change requires exactly one class to be updated."}
    ]
  },
  {
    id:"c18", num:18, title:"Reusable Framework Design", eyebrow:"Sector: Framework Design",
    badge:"Framework Engineer",
    story:"The Handler: <b>\u201cA framework is more than Page Objects. Learn the other pieces that make it actually maintainable.\u201d</b>",
    objectives:["Understand the role of a DriverFactory","Understand the role of a ConfigReader","Recognize why centralizing these concerns matters"],
    explainHTML:`<p>A <strong>DriverFactory</strong> centralizes how WebDriver instances are created (and, using ThreadLocal, keeps parallel tests safely isolated). A <strong>ConfigReader</strong> centralizes environment settings (URLs, timeouts) instead of scattering literal strings across every test file.</p>`,
    tip:"Every piece of a well-designed framework answers the same question: 'if this needs to change, how many files does someone have to touch?' The answer should always be one.",
    mistake:"Hardcoding the base URL as a literal string inside dozens of individual test files, instead of reading it once from a shared ConfigReader.",
    example:"This module's real framework centralizes driver creation in DriverFactory.java and settings in ConfigReader.java — exactly this pattern.",
    activity:{ type:"sorting", instructions:"Sort each responsibility into the framework component it actually belongs to.",
      buckets:["DriverFactory","ConfigReader"],
      items:[
        {label:"Creating a new ChromeDriver instance", bucket:0},
        {label:"Reading the base URL from config.properties", bucket:1},
        {label:"Managing a ThreadLocal<WebDriver> for parallel safety", bucket:0},
        {label:"Reading the configured explicit wait timeout", bucket:1},
        {label:"Deciding whether to launch Chrome or Firefox", bucket:0},
        {label:"Reading whether the run should be headless", bucket:1}
      ]},
    quiz:[
      {q:"A DriverFactory's core responsibility is...", opts:["Reading config files","Creating and closing WebDriver instances","Writing test assertions","Choosing which test classes should run in each build"], correct:1, exp:"DriverFactory centralizes driver lifecycle management."},
      {q:"Why use a ConfigReader instead of hardcoded URLs in every test?", opts:["The address is checked for typing mistakes while compiling","The address is changed in one place","Hardcoding is always preferred","ConfigReader is required by Java syntax"], correct:1, exp:"Centralized config avoids scattered, inconsistent hardcoded values."},
      {q:"The guiding question for good framework design is...", opts:["How many files need to change when something changes?","How many lines of code can we write?","How fast can we finish the project?","How many Page Objects exist?"], correct:0, exp:"Minimizing the blast radius of a change is the core maintainability goal."}
    ]
  },
  {
    id:"c19", num:19, title:"Cross-Browser Testing &amp; Parallel Execution", eyebrow:"Sector: Scale",
    badge:"Scale Engineer",
    story:"The Handler: <b>\u201cOne browser, one test at a time, doesn't scale. Learn to run wide.\u201d</b>",
    objectives:["Understand cross-browser testing's purpose","Understand parallel execution via TestNG","Recognize ThreadLocal's role in making parallel runs safe"],
    explainHTML:`<p><strong>Cross-browser testing</strong> confirms the application works correctly across different real browsers (Chrome, Firefox), not just one. <strong>Parallel execution</strong> (<code>parallel="methods" thread-count="2"</code> in testng.xml) runs multiple tests simultaneously, cutting total suite time significantly — made safe by DriverFactory's ThreadLocal pattern.</p>`,
    tip:"Parallel execution's speed gain is only safe if every test is truly independent — shared, mutable state between tests will cause confusing, hard-to-reproduce failures under parallel runs.",
    mistake:"Enabling parallel execution before confirming every test is genuinely independent — shared state that was 'fine' running sequentially can break unpredictably in parallel.",
    example:"This module's testng.xml runs Login and Cart tests in parallel, each getting its own isolated browser via DriverFactory's ThreadLocal.",
    activity:{ type:"decision", instructions:"Decide the correct approach.",
      scenario:"A team wants to enable parallel=\"methods\" thread-count=\"4\" to speed up their suite. Two of their tests currently share a single static WebDriver field. What should happen first?",
      options:[
        {label:"Enable parallel execution immediately — more threads always means faster results", correct:false, feedback:"Incorrect — a shared static WebDriver field will cause tests to interfere with each other under parallel execution, producing unreliable results."},
        {label:"Fix the shared static WebDriver field to use ThreadLocal first, then enable parallel execution", correct:true, feedback:"Correct — parallel safety depends on genuinely isolated WebDriver instances per thread; ThreadLocal is exactly what makes that possible."},
        {label:"Reduce thread-count to 1, which defeats the purpose of enabling parallel execution at all", correct:false, feedback:"This avoids the immediate problem but abandons the actual goal of parallel execution instead of fixing the real issue."}
      ]},
    quiz:[
      {q:"Cross-browser testing exists to confirm...", opts:["Only Chrome ever works","The application works in different browsers","The tests give the same result on every developer's machine","Selenium itself works"], correct:1, exp:"Cross-browser testing catches browser-specific inconsistencies."},
      {q:"Parallel execution's speed benefit is only safe if...", opts:["Tests share global state freely","Every test is independent","Every test finishes in about the same amount of time","Tests never use WebDriver"], correct:1, exp:"Shared state between parallel tests causes unpredictable interference."},
      {q:"ThreadLocal<WebDriver> specifically enables...", opts:["All threads take turns with one shared browser window","Each thread has its own WebDriver","Cross-browser testing by itself","Screenshot capture"], correct:1, exp:"ThreadLocal is what makes concurrent, isolated WebDriver instances possible."}
    ]
  },
  {
    id:"c20", num:20, title:"Reporting", eyebrow:"Sector: Scale",
    badge:"Reporting Analyst",
    story:"The Handler: <b>\u201cA passed or failed suite means little without a clear report explaining what actually happened.\u201d</b>",
    objectives:["Understand the purpose of automation test reports","Recognize what a good report includes","Connect reporting to communicating results to the team"],
    explainHTML:`<p>A good automation <strong>report</strong> shows which tests passed/failed, how long each took, and — critically — evidence for failures (screenshots, stack traces). Reports let the whole team, not just the person who ran the suite, understand exactly what happened.</p>`,
    tip:"A report a non-technical stakeholder can glance at and understand ('12 passed, 1 failed on checkout, screenshot attached') is far more valuable than a wall of raw console output.",
    mistake:"Treating console output alone as 'the report' — it's not sharable, not persistent, and disappears the moment the terminal closes.",
    example:"TestNG generates an HTML report automatically after every run, showing pass/fail counts and details per test — exactly the kind of artifact worth attaching to a release sign-off.",
    activity:{ type:"matching", instructions:"Click a reporting concept, then click its correct purpose.",
      pairs:[
        {term:"Pass/Fail Summary", def:"Quick overview of overall suite health"},
        {term:"Failure Screenshot", def:"Visual evidence of exactly what the page looked like at failure"},
        {term:"Stack Trace", def:"Pinpoints exactly which line and exception caused a failure"},
        {term:"Execution Time", def:"Helps spot tests that have become unexpectedly slow"}
      ]},
    quiz:[
      {q:"Why isn't raw console output alone a sufficient report?", opts:["It leaves out the names of the tests that have passed","It is lost when the terminal closes","Console output is always wrong","Reports must be handwritten"], correct:1, exp:"A real report needs to be a persistent, shareable artifact."},
      {q:"A good automation report should include...", opts:["Only a single pass/fail number, nothing else","Pass/fail details, timing, and evidence like screenshots for failures","Only the source code","Nothing about failures"], correct:1, exp:"Detail and evidence make a report actually useful for the team."},
      {q:"Who benefits from a clear, well-structured automation report?", opts:["Only the person who ran the suite","The whole team, including non-technical people","No one — reports are unnecessary","The automation engineers, because the report shows stack traces"], correct:1, exp:"Good reports communicate results broadly, not just to the runner."}
    ]
  },
  {
    id:"c21", num:21, title:"Mission — Automate Login &amp; Registration", eyebrow:"Sector: ShopVerse Automation",
    badge:"Login Automator",
    story:"The Handler: <b>\u201cYour first real automation mission. Prove login can be verified without a human touching a mouse.\u201d</b>",
    objectives:["Write a complete Selenium test method for login","Apply an assertion to verify the outcome","Connect this directly to the real automation framework project"],
    explainHTML:`<p>A complete automated login test: navigate to the login page, use a Page Object to log in, then assert the outcome — like confirming the URL changed to the products page. This is exactly what <code>LoginTest.java</code> in this module's real framework project does.</p>`,
    tip:"Asserting on the resulting URL after login is a simple, reliable way to confirm a multi-step flow actually succeeded end-to-end.",
    mistake:"Writing a test with no assertion at all — a test that never actually checks anything can 'pass' even when the feature is completely broken.",
    example:"Assert.assertTrue(driver.getCurrentUrl().contains(\"products.html\")) confirms NimbusCart's login flow actually completed successfully.",
    activity:{ type:"codelab", instructions:"Write a complete TestNG test method that logs in as the seeded shopper account and asserts the login succeeded.",
      task:"Write a @Test method that navigates to the login page, calls loginPage.loginAs(...) with the seeded shopper credentials, then asserts the URL contains \"products.html\".",
      starterCode:"@Test\npublic void validLoginSucceeds() {\n    // your code here\n}",
      hint:"@Test\npublic void validLoginSucceeds() {\n    driver.get(baseUrl() + \"/login.html\");\n    LoginPage loginPage = new LoginPage(driver);\n    loginPage.loginAs(\"shopper@nimbuscart.com\", \"Shopper!123\");\n    Assert.assertTrue(driver.getCurrentUrl().contains(\"products.html\"));\n}",
      requiredPatterns:[
        {regex:/@Test/, label:"Annotated as a TestNG @Test method"},
        {regex:/loginAs\s*\(\s*"shopper@nimbuscart\.com"\s*,\s*"Shopper!123"\s*\)/, label:"Calls loginPage.loginAs(...) with the seeded shopper credentials"},
        {regex:/Assert\.assertTrue\s*\([\s\S]*?"products\.html"/, label:"Asserts the resulting URL contains \"products.html\""}
      ]},
    quiz:[
      {q:"Why is asserting on the resulting URL a reliable way to verify login?", opts:["It isn't reliable at all","A successful login leads to a known page","The URL contains the session token, which proves who is signed in","It replaces the need for Page Objects"], correct:1, exp:"URL changes are a simple, dependable signal of a completed flow."},
      {q:"A test with no assertion at all...", opts:["Is still fully valuable","Can pass while the feature is broken","Is reported as skipped, so the team knows that it is empty","Is required by TestNG"], correct:1, exp:"Without assertions, a test verifies nothing, regardless of what actually happened."},
      {q:"Your login test checks the resulting URL. Which extra assertion makes it stronger?", opts:["The login button has the right color before it is clicked","The signed-in user's name is shown","The page title is not empty after the page has loaded","The test took less than ten seconds from start to finish"], correct:1, exp:"A URL can be right while the session is not. The user's name shows that the right account is signed in."}
    ]
  },
  {
    id:"c22", num:22, title:"Mission — Automate Cart &amp; Checkout", eyebrow:"Sector: ShopVerse Automation",
    badge:"Checkout Automator",
    story:"The Handler: <b>\u201cLast mission before the final assessment. Automate the flow that actually makes the company money.\u201d</b>",
    objectives:["Chain multiple Page Object interactions into one realistic flow","Verify a multi-step business flow end-to-end","Recognize checkout as a high-value automation target"],
    explainHTML:`<p>A realistic automated flow chains several Page Objects together: log in, add a product to the cart, navigate to the cart page, check out, and assert a confirmation message appeared — exactly what <code>CartTest.java</code> in this module's real framework does.</p>`,
    tip:"Chaining Page Objects together (loginPage \u2192 productsPage \u2192 cartPage) is what makes complex, realistic business flows both testable and readable in one method.",
    mistake:"Testing checkout in complete isolation, without first genuinely getting through login and adding an item — an artificially set-up test can hide real integration bugs between these steps.",
    example:"Checkout is exactly the kind of frequently-run, high-value, stable flow that Chapter 2 identified as an excellent automation candidate.",
    activity:{ type:"codelab", instructions:"Write a complete TestNG test method that logs in, adds a product to the cart, checks out, and asserts success.",
      task:"Write a @Test method chaining login, addFirstProductToCart(), navigating to the cart page, checkout(), and asserting the checkout message contains \"placed\".",
      starterCode:"@Test\npublic void checkoutSucceedsWithItemsInCart() {\n    // your code here\n}",
      hint:"@Test\npublic void checkoutSucceedsWithItemsInCart() {\n    loginPage.loginAs(\"shopper@nimbuscart.com\", \"Shopper!123\");\n    new ProductsPage(driver).addFirstProductToCart();\n    driver.get(baseUrl() + \"/cart.html\");\n    CartPage cartPage = new CartPage(driver);\n    cartPage.checkout();\n    Assert.assertTrue(cartPage.getCheckoutMessage().contains(\"placed\"));\n}",
      requiredPatterns:[
        {regex:/@Test/, label:"Annotated as a TestNG @Test method"},
        {regex:/addFirstProductToCart\s*\(\s*\)/, label:"Calls addFirstProductToCart() on the Products page"},
        {regex:/\.checkout\s*\(\s*\)/, label:"Calls checkout() on the Cart page"},
        {regex:/Assert\.assertTrue\s*\([\s\S]*?"placed"/, label:"Asserts the checkout confirmation message contains \"placed\""}
      ]},
    quiz:[
      {q:"Why chain login \u2192 add to cart \u2192 checkout in one realistic test, rather than testing checkout in total isolation?", opts:["Each test in a class has to start where the previous one stopped","Bugs often hide between connected steps","Chaining is always slower with no benefit","Checkout can't be tested any other way"], correct:1, exp:"Realistic end-to-end flows catch integration issues isolated tests would miss."},
      {q:"Why is checkout specifically a high-value automation target?", opts:["It is the only flow that uses more than one page of the shop","It is stable, valuable and run often","It's impossible to automate reliably","It never changes, so testing it is pointless"], correct:1, exp:"This matches the good-automation-candidate criteria from earlier in the module."},
      {q:"Your cart test passes alone but fails after another test. What is the most likely cause?", opts:["The cart page needs a longer sleep before every click","The cart still holds the other test's items","The assertion compares text, and it should compare numbers","The browser is too old to run two tests one after another"], correct:1, exp:"Tests that share a user also share that user's cart. Give each test its own data, or clean up first."}
    ]
  }
];

const BOSS_STAGES = [
  { key:"decision", label:"Stage 1 — Design the Framework",
    intro:"You've officially joined as NimbusCart's Automation QA Engineer. First decision: how should the framework be structured?",
    cfg:{ scenario:"You're setting up a brand-new automation project. Where should reusable Page Object classes live, and where should the actual @Test methods live?",
      options:[
        {label:"Everything in one folder, mixed together, for simplicity", correct:false, feedback:"Incorrect — mixing reusable framework code with tests makes the project harder to navigate and maintain as it grows."},
        {label:"Page Objects in src/main/java, test classes in src/test/java", correct:true, feedback:"Correct — this is the standard Maven convention, keeping reusable code and tests clearly separated."},
        {label:"Page Objects in testng.xml, tests in pom.xml", correct:false, feedback:"Incorrect — testng.xml and pom.xml are configuration files, not places for actual Java classes."}
      ]}},
  { key:"codelab", label:"Stage 2 — Automate the Critical Login Flow",
    intro:"Write the core login automation, using Page Object Model as you've practiced.",
    cfg:{ task:"Write a LoginPage method loginAs(String email, String password) that fills both fields and clicks login.",
      starterCode:"public void loginAs(String email, String password) {\n    // your code here\n}",
      hint:"public void loginAs(String email, String password) {\n    driver.findElement(By.id(\"email\")).sendKeys(email);\n    driver.findElement(By.id(\"password\")).sendKeys(password);\n    driver.findElement(By.id(\"login-btn\")).click();\n}",
      requiredPatterns:[
        {regex:/public\s+void\s+loginAs\s*\(\s*String\s+email\s*,\s*String\s+password\s*\)/, label:"Correct method signature"},
        {regex:/By\.id\s*\(\s*"email"\s*\)[\s\S]*?\.sendKeys\s*\(\s*email\s*\)/, label:"Types into the email field"},
        {regex:/By\.id\s*\(\s*"password"\s*\)[\s\S]*?\.sendKeys\s*\(\s*password\s*\)/, label:"Types into the password field"},
        {regex:/By\.id\s*\(\s*"login-btn"\s*\)[\s\S]*?\.click\s*\(\s*\)/, label:"Clicks the login button"}
      ]}},
  { key:"codelab", label:"Stage 3 — Wait for Dynamic Content Correctly",
    intro:"The products grid loads asynchronously. Automate waiting for it correctly — no Thread.sleep().",
    cfg:{ task:"Write an explicit wait for the .product-card elements to become visible, using WebDriverWait.",
      starterCode:"// your code here\n",
      hint:"WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));\nwait.until(ExpectedConditions.visibilityOfElementLocated(By.cssSelector(\".product-card\")));",
      requiredPatterns:[
        {regex:/WebDriverWait\s+\w+\s*=\s*new\s+WebDriverWait\s*\(\s*driver\s*,\s*Duration\.ofSeconds\s*\(\s*10\s*\)\s*\)/, label:"Creates a proper WebDriverWait"},
        {regex:/ExpectedConditions\.visibilityOfElementLocated\s*\(\s*By\.cssSelector\s*\(\s*"\.product-card"\s*\)\s*\)/, label:"Waits for .product-card visibility"}
      ],
      forbiddenPatterns:[{regex:/Thread\.sleep/, label:"Avoids Thread.sleep()"}]}},
  { key:"decision", label:"Stage 4 — Investigate a Failing Test",
    intro:"CartTest.checkoutSucceedsWithItemsInCart() started failing overnight with NoSuchElementException on the checkout button.",
    cfg:{ scenario:"The test was passing yesterday. Overnight, a developer shipped a small UI update. What's the most systematic first step?",
      options:[
        {label:"Delete the test since it's clearly broken", correct:false, feedback:"Incorrect — deleting a failing test destroys real regression coverage instead of investigating the actual cause."},
        {label:"Check whether the checkout button's real id in the current UI still matches the locator used in CartPage.java", correct:true, feedback:"Correct — a UI change affecting the locator is the most common, most likely cause, and the fastest thing to verify directly."},
        {label:"Increase every wait timeout in the entire framework to 60 seconds", correct:false, feedback:"Incorrect — this masks the real problem without diagnosing it, and slows down the entire suite unnecessarily."}
      ]}},
  { key:"codelab", label:"Stage 5 — Write a Complete Regression Test",
    intro:"Write a full checkout regression test, chaining login through checkout, with a real assertion.",
    cfg:{ task:"Write a @Test method: log in, add the first product to cart, go to the cart page, check out, and assert the confirmation message contains \"placed\".",
      starterCode:"@Test\npublic void checkoutRegressionTest() {\n    // your code here\n}",
      hint:"@Test\npublic void checkoutSucceedsWithItemsInCart() {\n    loginPage.loginAs(\"shopper@nimbuscart.com\", \"Shopper!123\");\n    new ProductsPage(driver).addFirstProductToCart();\n    driver.get(baseUrl() + \"/cart.html\");\n    CartPage cartPage = new CartPage(driver);\n    cartPage.checkout();\n    Assert.assertTrue(cartPage.getCheckoutMessage().contains(\"placed\"));\n}",
      requiredPatterns:[
        {regex:/@Test/, label:"Annotated as a TestNG @Test"},
        {regex:/addFirstProductToCart\s*\(\s*\)/, label:"Adds a product to the cart"},
        {regex:/\.checkout\s*\(\s*\)/, label:"Calls checkout()"},
        {regex:/Assert\.assertTrue\s*\([\s\S]*?"placed"/, label:"Asserts the confirmation message contains \"placed\""}
      ]}},
  { key:"decision", label:"Stage 6 — Prepare the Suite for Parallel Execution",
    intro:"You want to speed up the regression suite by running tests in parallel across threads.",
    cfg:{ scenario:"Before enabling parallel=\"methods\" thread-count=\"4\" in testng.xml, what must be true about how WebDriver instances are managed?",
      options:[
        {label:"Every test must share one single static WebDriver instance", correct:false, feedback:"Incorrect — a shared instance means parallel tests interfere with each other, causing unreliable, unpredictable failures."},
        {label:"Each thread must get its own independent WebDriver instance, via a pattern like ThreadLocal", correct:true, feedback:"Correct — this is exactly what makes concurrent, isolated test execution safe."},
        {label:"Parallel execution requires no special driver handling at all", correct:false, feedback:"Incorrect — naive shared driver handling is a common, serious cause of flaky parallel suites."}
      ]}},
  { key:"reportbuilder", label:"Stage 7 — Present the Final Automation Results",
    intro:"Document your regression suite results in a professional final report for the team.",
    cfg:{
      scenario:"You ran the full regression suite: Login tests passed, one Cart test initially failed due to a locator change (now fixed and verified), and the suite now runs in parallel successfully.",
      fields:[
        {key:"title", label:"Report Title",
          options:[
            {text:"Test results", tier:"weak", feedback:"Too vague — says nothing about what actually happened."},
            {text:"Regression suite run, one issue found", tier:"ok", feedback:"Better, but not specific about the outcome or resolution."},
            {text:"NimbusCart Regression Suite: all tests passing after fixing a stale checkout-button locator", tier:"best", feedback:"Specific, clear, and states both the finding and its resolution."}
          ]},
        {key:"steps", label:"What Was Done",
          options:[
            {text:"Ran the tests", tier:"weak", feedback:"No real detail about the actual work performed."},
            {text:"Ran tests, found a failure, fixed it", tier:"ok", feedback:"Better, but missing specifics on what actually failed and how it was fixed."},
            {text:"Ran the full suite; CartPage's checkout button locator had gone stale after a UI update; updated the locator in CartPage.java; re-ran and confirmed all tests pass under parallel execution", tier:"best", feedback:"Precise, complete, and reproducible."}
          ]},
        {key:"result", label:"Final Result",
          options:[
            {text:"It works now", tier:"weak", feedback:"Not specific or professional enough for a real report."},
            {text:"All tests pass", tier:"ok", feedback:"Better, but doesn't confirm the parallel execution aspect or the root cause resolution."},
            {text:"All tests in the regression suite pass reliably under parallel execution; root cause (a stale locator) was identified and fixed at the source, not just worked around", tier:"best", feedback:"Complete, professional, and confirms both the fix and its verification."}
          ]}
      ]
    }}
];

return {
  lead: "Your ninth assignment as a QA OPS recruit. Learn Java, Selenium WebDriver, and professional framework design — Page Object Model, TestNG, and everything in between.",
  brief: "by the end of this module you'll understand Java fundamentals for automation, be able to write real Selenium + TestNG code using Page Object Model, and know how a professional, maintainable automation framework is actually structured.",
  outcomes: ["22 hands-on chapters, most practiced through a real Java/Selenium Code Lab","A real, downloadable Selenium + TestNG + POM framework automating a real storefront","A Final Boss assessment: design, automate, and report on a full regression suite"],
  chapters: CHAPTERS,
  final: { title: "NimbusCart Regression Suite — Automation QA Engineer Assessment", stages: BOSS_STAGES,
    debrief: "You designed a proper framework structure, automated the critical login and checkout flows with Page Object Model, implemented correct explicit waits, investigated and diagnosed a real locator failure, prepared the suite for safe parallel execution, and presented a professional final report — the complete job of an Automation QA Engineer." }
};
});
