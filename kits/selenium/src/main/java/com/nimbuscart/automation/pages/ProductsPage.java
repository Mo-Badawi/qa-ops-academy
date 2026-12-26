package com.nimbuscart.automation.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;

/**
 * ProductsPage — Page Object Model for /shop/products.html.
 *
 * Demonstrates handling a dynamic list of elements (the product grid
 * re-renders after every search) and a native <select> dropdown.
 */
public class ProductsPage extends BasePage {

    private final By searchInput = By.id("search-input");
    private final By categoryFilter = By.id("category-filter");
    private final By searchButton = By.id("search-btn");
    private final By productCards = By.cssSelector(".product-card");
    private final By cartMessage = By.id("cart-message");

    public ProductsPage(WebDriver driver) {
        super(driver);
    }

    // Call this after anything that leads to the Products page. A test that reads the
    // page before the redirect and the product request have finished sees nothing.
    public ProductsPage waitUntilLoaded() {
        wait.until(ExpectedConditions.urlContains("products.html"));
        waitVisible(productCards);
        return this;
    }

    public void searchFor(String keyword) {
        WebElement oldCard = waitVisible(productCards);
        type(searchInput, keyword);
        click(searchButton);
        // The old cards are removed when the new result arrives.
        wait.until(ExpectedConditions.stalenessOf(oldCard));
    }

    public void filterByCategory(String categoryName) {
        Select dropdown = new Select(waitVisible(categoryFilter));
        dropdown.selectByVisibleText(categoryName);
        click(searchButton);
    }

    public int productCount() {
        return driver.findElements(productCards).size();
    }

    public void addFirstProductToCart() {
        // Wait for the product list. Reading it straight after login finds an empty page.
        click(By.cssSelector(".add-to-cart-btn"));
    }

    public void addProductToCartById(String productId) {
        By addButton = By.cssSelector(".add-to-cart-btn[data-product-id='" + productId + "']");
        click(addButton);
    }

    public String getCartMessage() {
        return textOf(cartMessage);
    }
}
