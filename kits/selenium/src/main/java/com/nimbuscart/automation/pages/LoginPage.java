package com.nimbuscart.automation.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

/**
 * LoginPage — Page Object Model for /shop/login.html.
 *
 * WHY Page Object Model at all:
 *   Every locator for the login page lives in exactly ONE place. If the
 *   real developers rename #login-btn to #submit-login tomorrow, exactly
 *   one line changes here — not every test method that happens to log in
 *   (which, realistically, is most of them). Tests read like plain
 *   English business steps (loginPage.loginAs(...)) instead of raw
 *   Selenium calls, which is what makes a large suite still readable
 *   a year later.
 */
public class LoginPage extends BasePage {

    private final By emailInput = By.id("email");
    private final By passwordInput = By.id("password");
    private final By loginButton = By.id("login-btn");
    private final By errorMessage = By.id("error-message");

    public LoginPage(WebDriver driver) {
        super(driver);
    }

    public void loginAs(String email, String password) {
        type(emailInput, email);
        type(passwordInput, password);
        click(loginButton);
    }

    public String getErrorMessage() {
        return textOf(errorMessage);
    }

    public boolean isErrorDisplayed() {
        return textOf(errorMessage).length() > 0; // waits until the message is visible
    }
}
