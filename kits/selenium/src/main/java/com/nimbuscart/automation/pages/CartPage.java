package com.nimbuscart.automation.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

/**
 * CartPage — Page Object Model for /shop/cart.html.
 */
public class CartPage extends BasePage {

    private final By cartRows = By.cssSelector("#cart-body tr");
    private final By checkoutButton = By.id("checkout-btn");
    private final By checkoutMessage = By.id("checkout-message");
    private final By checkoutError = By.id("checkout-error");
    private final By cartTotal = By.id("cart-total");

    public CartPage(WebDriver driver) {
        super(driver);
    }

    public int itemCount() {
        waitVisible(cartRows); // the rows arrive from the API after the page has loaded
        return driver.findElements(cartRows).size();
    }

    public String getTotal() {
        return textOf(cartTotal);
    }

    public void checkout() {
        waitVisible(cartRows);
        click(checkoutButton);
    }

    public String getCheckoutMessage() {
        return textOf(checkoutMessage);
    }

    public boolean isCheckoutErrorDisplayed() {
        return isDisplayed(checkoutError);
    }

    public void removeItem(String cartItemId) {
        By removeButton = By.cssSelector(".remove-btn[data-cart-item-id='" + cartItemId + "']");
        click(removeButton);
    }
}
