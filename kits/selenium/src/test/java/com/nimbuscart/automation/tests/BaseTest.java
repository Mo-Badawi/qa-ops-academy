package com.nimbuscart.automation.tests;

import com.nimbuscart.automation.config.ConfigReader;
import com.nimbuscart.automation.core.DriverFactory;
import org.openqa.selenium.WebDriver;
import org.testng.ITestResult;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;

/**
 * BaseTest — every test class extends this.
 *
 * WHY @BeforeMethod / @AfterMethod (per TEST, not per CLASS or per SUITE):
 *   A fresh browser per test means one test's leftover state (a filled
 *   form, a logged-in session, a stray cookie) can never leak into and
 *   silently corrupt the NEXT test. This is what "test isolation" means
 *   in practice, and it's the single biggest reason flaky suites happen —
 *   tests that pass or fail depending on what ran before them.
 *
 * WHY a screenshot-on-failure hook here, not in each test:
 *   Centralizing this means EVERY test automatically gets a failure
 *   screenshot for debugging, with zero extra code required in the
 *   actual test methods.
 */
public class BaseTest {

    protected WebDriver driver;

    @BeforeMethod
    public void setUp() {
        DriverFactory.initDriver();
        driver = DriverFactory.getDriver();
        driver.manage().window().maximize();
    }

    @AfterMethod
    public void tearDown(ITestResult result) {
        if (result.getStatus() == ITestResult.FAILURE) {
            takeScreenshot(result.getName());
        }
        DriverFactory.quitDriver();
    }

    private void takeScreenshot(String testName) {
        try {
            File src = ((org.openqa.selenium.TakesScreenshot) driver)
                    .getScreenshotAs(org.openqa.selenium.OutputType.FILE);
            Files.createDirectories(Paths.get("target/screenshots"));
            Files.copy(src.toPath(), Paths.get("target/screenshots/" + testName + ".png"));
        } catch (IOException e) {
            System.err.println("Could not save failure screenshot: " + e.getMessage());
        }
    }

    protected String baseUrl() {
        return ConfigReader.baseUrl();
    }
}
