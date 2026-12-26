# NimbusCart Selenium Automation Framework — Case File 09

A real Java + Maven + Selenium WebDriver + TestNG framework, built with the Page
Object Model, that automates the **real NimbusCart storefront** (see the
`../backend` project's `/shop` pages).

## Stack
- Java 17
- Maven
- Selenium WebDriver 4
- TestNG 7
- WebDriverManager (automatic browser driver management)
- Page Object Model architecture

## Requirements
- Java 17+ (`java -version`)
- Maven 3.8+ (`mvn -version`)
- Google Chrome (or Firefox — see `config.properties`)
- The `../backend` project running locally on **http://localhost:3000**,
  storefront included (`npm install && npm start` in that project first)

## Install & Run
```bash
cd kits/selenium
mvn test
```
This runs `testng.xml`'s full suite (Login + Cart tests) against the live storefront.
A browser window will open and drive itself through real login and checkout flows.
Screenshots of any failed test are saved to `target/screenshots/`.

To run without a visible window: `mvn test -Dheadless=true`. Any value in
`src/test/resources/config.properties` can be overridden the same way.

## Project Structure
```
selenium/
├── pom.xml                      # Maven dependencies & build config
├── testng.xml                   # Test suite definition (parallel execution configured)
├── src/main/java/com/nimbuscart/automation/
│   ├── config/ConfigReader.java # Reads config.properties
│   ├── core/DriverFactory.java  # Thread-safe WebDriver creation (enables parallel runs)
│   └── pages/                   # Page Object Model classes
│       ├── BasePage.java        # Shared explicit-wait helpers every page object uses
│       ├── LoginPage.java
│       ├── ProductsPage.java
│       └── CartPage.java
└── src/test/java/com/nimbuscart/automation/tests/
    ├── BaseTest.java            # TestNG lifecycle: fresh driver per test, screenshot on failure
    ├── LoginTest.java
    └── CartTest.java
```

Every class is commented explaining not just what it does, but *why* it's designed
that way — matching the QA OPS teaching philosophy from Case File 09's module.

## What went wrong the first time it ran

The first version of this suite was written without ever being run. When it finally ran, 0 of 4 tests passed.
The tests read the page before the sign-in request and the redirect had finished. The fix was
`ProductsPage.waitUntilLoaded()` and waits inside the page objects, with no `Thread.sleep`.
The two cart tests also ran at the same time with the same customer, so they could empty each other's cart.
They now run one after the other.
