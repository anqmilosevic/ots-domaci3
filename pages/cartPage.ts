import { Page, Locator } from "@playwright/test";
import { BasePage } from "./basePage";

export class CartPage extends BasePage {
    readonly cartItems: Locator
    readonly checkoutButton: Locator

    readonly url = '/cart.html'

    constructor(page: Page) {
        super(page)

        this.cartItems = page.locator('[data-test="inventory-item"]')
        this.checkoutButton = page.locator('[data-test="checkout"]')
    }

    async removeItem(productId: string) {
        await this.page.locator(`[data-test="remove-${productId}"]`).click()
    }

    async checkout() {
        await this.checkoutButton.click()
    }
}