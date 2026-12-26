package com.nimbuscart.automation.pages;

import com.nimbuscart.automation.config.ConfigReader;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

/**
 * BasePage — every Page Object extends this.
 *
 * WHY a BasePage at all (this is the heart of a maintainable framework):
 *   Without it, every Page Object would re-implement its own waiting
 *   logic, its own driver reference, its own click-with-wait helper —
 *   copy-pasted, and subtly inconsistent, across dozens of page classes.
 *   BasePage centralizes that ONE time. If a wait strategy needs to
 *   change later, it changes in exactly one place, not forty.
 *
 * WHY explicit waits here, and never Thread.sleep():
 *   Thread.sleep() always waits the FULL fixed duration, whether the
 *   page was ready in 50ms or never becomes ready at all — this is both
 *   slow (wastes time on fast pages) and unreliable (still too short on
 *   a genuinely slow page). WebDriverWait polls repeatedly until the
 *   real condition is true, or times out with a clear, honest failure.
 */
public abstract class BasePage {

    protected final WebDriver driver;
    protected final WebDriverWait wait;

    protected BasePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(ConfigReader.explicitWaitSeconds()));
    }

    protected WebElement waitVisible(By locator) {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
    }

    protected WebElement waitClickable(By locator) {
        return wait.until(ExpectedConditions.elementToBeClickable(locator));
    }

    protected void click(By locator) {
        waitClickable(locator).click();
    }

    protected void type(By locator, String text) {
        WebElement el = waitVisible(locator);
        el.clear();
        el.sendKeys(text);
    }

    protected String textOf(By locator) {
        return waitVisible(locator).getText();
    }

    protected boolean isDisplayed(By locator) {
        try {
            return driver.findElement(locator).isDisplayed();
        } catch (Exception e) {
            return false;
        }
    }

    public void open(String url) {
        driver.get(url);
    }
}
