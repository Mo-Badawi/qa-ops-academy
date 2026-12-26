package com.nimbuscart.automation.tests;

import com.nimbuscart.automation.pages.CartPage;
import com.nimbuscart.automation.pages.LoginPage;
import com.nimbuscart.automation.pages.ProductsPage;
import org.testng.Assert;
import org.testng.annotations.Test;

/**
 * CartTest — automates the real add-to-cart-then-checkout business flow,
 * end to end, against the live storefront and its real API underneath.
 */
public class CartTest extends BaseTest {

    private void loginAsShopper() {
        driver.get(baseUrl() + "/login.html");
        new LoginPage(driver).loginAs("shopper@nimbuscart.com", "Shopper!123");
        new ProductsPage(driver).waitUntilLoaded();
    }

    @Test(description = "Adding a product to the cart should be reflected on the Cart page.")
    public void addToCartAppearsInCart() {
        loginAsShopper();

        ProductsPage productsPage = new ProductsPage(driver);
        productsPage.addFirstProductToCart();
        Assert.assertTrue(productsPage.getCartMessage().length() > 0, "Expected a confirmation message after adding to cart.");

        driver.get(baseUrl() + "/cart.html");
        CartPage cartPage = new CartPage(driver);
        Assert.assertTrue(cartPage.itemCount() > 0, "Expected at least one item in the cart after adding a product.");
    }

    @Test(description = "Checking out with items in the cart should succeed and show a confirmation message.")
    public void checkoutSucceedsWithItemsInCart() {
        loginAsShopper();

        driver.get(baseUrl() + "/products.html");
        ProductsPage productsPage = new ProductsPage(driver).waitUntilLoaded();
        productsPage.addFirstProductToCart();
        productsPage.getCartMessage(); // wait until the server has accepted the item

        driver.get(baseUrl() + "/cart.html");
        CartPage cartPage = new CartPage(driver);
        cartPage.checkout();

        Assert.assertTrue(cartPage.getCheckoutMessage().contains("placed"),
                "Expected a clear order-placed confirmation message after checkout.");
    }
}
