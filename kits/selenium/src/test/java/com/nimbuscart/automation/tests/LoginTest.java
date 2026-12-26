package com.nimbuscart.automation.tests;

import com.nimbuscart.automation.pages.LoginPage;
import com.nimbuscart.automation.pages.ProductsPage;
import org.testng.Assert;
import org.testng.annotations.Test;

/**
 * LoginTest — automates the real /shop/login.html page.
 *
 * Notice both tests use the SAME LoginPage object with different data —
 * this is exactly why Page Object Model pays off: the page's structure
 * is defined once, and every scenario against it is just a different
 * sequence of calls on that one object.
 */
public class LoginTest extends BaseTest {

    @Test(description = "A valid, seeded account should log in successfully and reach the Products page.")
    public void validLoginSucceeds() {
        driver.get(baseUrl() + "/login.html");
        LoginPage loginPage = new LoginPage(driver);

        loginPage.loginAs("shopper@nimbuscart.com", "Shopper!123");

        ProductsPage productsPage = new ProductsPage(driver).waitUntilLoaded();

        // A successful login redirects to products.html — asserting on the
        // URL is a simple, reliable way to confirm the whole flow worked.
        Assert.assertTrue(driver.getCurrentUrl().contains("products.html"),
                "Expected to land on products.html after a valid login, but was at: " + driver.getCurrentUrl());

        Assert.assertTrue(productsPage.productCount() > 0, "Expected real products to load after login.");
    }

    @Test(description = "An invalid password should show a clear error and NOT navigate away from the login page.")
    public void invalidPasswordShowsError() {
        driver.get(baseUrl() + "/login.html");
        LoginPage loginPage = new LoginPage(driver);

        loginPage.loginAs("shopper@nimbuscart.com", "WrongPassword123");

        Assert.assertTrue(loginPage.isErrorDisplayed(), "Expected an error message for an invalid password.");
        Assert.assertTrue(driver.getCurrentUrl().contains("login.html"),
                "A failed login should not navigate away from the login page.");
    }
}
