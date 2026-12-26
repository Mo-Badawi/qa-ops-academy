package com.nimbuscart.automation.core;

import com.nimbuscart.automation.config.ConfigReader;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.firefox.FirefoxOptions;

/**
 * Creates and tears down WebDriver instances.
 *
 * WHY ThreadLocal<WebDriver> instead of a single static WebDriver field:
 *   TestNG can run tests in parallel threads (see testng.xml's
 *   parallel="methods" / thread-count). A single shared WebDriver would
 *   mean two tests running at once fight over the SAME browser window —
 *   clicking, navigating, and asserting on top of each other. ThreadLocal
 *   gives each thread (each parallel test) its own completely independent
 *   WebDriver instance, which is what makes safe parallel execution
 *   possible at all.
 *
 * WHY WebDriverManager instead of manually downloading chromedriver:
 *   Browser driver binaries must match the installed browser version
 *   exactly, or WebDriver simply fails to start. WebDriverManager detects
 *   the installed browser version and downloads the matching driver
 *   automatically — one less manual, version-drift-prone setup step.
 */
public class DriverFactory {

    private static final ThreadLocal<WebDriver> driverThreadLocal = new ThreadLocal<>();

    public static WebDriver getDriver() {
        return driverThreadLocal.get();
    }

    public static void initDriver() {
        String browser = ConfigReader.browser().toLowerCase();
        WebDriver driver;

        switch (browser) {
            case "firefox":
                WebDriverManager.firefoxdriver().setup();
                FirefoxOptions firefoxOptions = new FirefoxOptions();
                if (ConfigReader.headless()) firefoxOptions.addArguments("--headless");
                driver = new FirefoxDriver(firefoxOptions);
                break;
            case "chrome":
            default:
                // Set -Dwebdriver.chrome.driver and -Dchrome.binary to use a browser that is already installed.
                if (System.getProperty("webdriver.chrome.driver") == null) WebDriverManager.chromedriver().setup();
                ChromeOptions chromeOptions = new ChromeOptions();
                if (System.getProperty("chrome.binary") != null) chromeOptions.setBinary(System.getProperty("chrome.binary"));
                if (Boolean.getBoolean("no.sandbox")) chromeOptions.addArguments("--no-sandbox"); // for containers running as root
                if (ConfigReader.headless()) chromeOptions.addArguments("--headless=new");
                chromeOptions.addArguments("--window-size=1400,1000");
                driver = new ChromeDriver(chromeOptions);
                break;
        }

        driverThreadLocal.set(driver);
    }

    public static void quitDriver() {
        WebDriver driver = driverThreadLocal.get();
        if (driver != null) {
            driver.quit();
            driverThreadLocal.remove();
        }
    }
}
