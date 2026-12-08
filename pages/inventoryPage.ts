import { Page, Locator } from "@playwright/test";
import { BasePage } from "./basePage";

export class InventoryPage extends BasePage {
    readonly sortDropdown: Locator
    readonly itemPrices: Locator
    readonly cartLink: Locator
    readonly cartBadge: Locator
    readonly menuButton: Locator
    readonly logoutLink: Locator

    readonly url = '/inventory.html'

    constructor(page: Page) {
        super(page)

        this.sortDropdown = page.locator('[data-test="product-sort-container"]')
        this.itemPrices = page.locator('[data-test="inventory-item-price"]')
        this.cartLink = page.locator('[data-test="shopping-cart-link"]')
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]')
        this.menuButton = page.locator('#react-burger-menu-btn')
        this.logoutLink = page.locator('[data-test="logout-sidebar-link"]')
    }

    async sortBy(option: string) {
        await this.sortDropdown.selectOption(option)
    }

    async addToCart(productId: string) {
        await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click()
    }

    async getPrices(): Promise<number[]> {
        const texts = await this.itemPrices.allTextContents()
        return texts.map(t => parseFloat(t.replace('$', '')))
    }

    async openCart() {
        await this.cartLink.click()
    }

    async logout() {
        await this.menuButton.click()
        await this.logoutLink.click()
    }
}