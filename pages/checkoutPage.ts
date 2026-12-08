import { Page, Locator } from "@playwright/test";
import { BasePage } from "./basePage";

export class CheckoutPage extends BasePage {
    // Step one - podaci o kupcu
    readonly firstName: Locator
    readonly lastName: Locator
    readonly postalCode: Locator
    readonly continueButton: Locator

    // Step two - pregled porudžbine
    readonly itemPrices: Locator
    readonly subtotalLabel: Locator
    readonly taxLabel: Locator
    readonly totalLabel: Locator
    readonly finishButton: Locator

    // Complete
    readonly completeHeader: Locator
    readonly backHomeButton: Locator

    constructor(page: Page) {
        super(page)

        this.firstName = page.locator('[data-test="firstName"]')
        this.lastName = page.locator('[data-test="lastName"]')
        this.postalCode = page.locator('[data-test="postalCode"]')
        this.continueButton = page.locator('[data-test="continue"]')

        this.itemPrices = page.locator('[data-test="inventory-item-price"]')
        this.subtotalLabel = page.locator('[data-test="subtotal-label"]')
        this.taxLabel = page.locator('[data-test="tax-label"]')
        this.totalLabel = page.locator('[data-test="total-label"]')
        this.finishButton = page.locator('[data-test="finish"]')

        this.completeHeader = page.locator('[data-test="complete-header"]')
        this.backHomeButton = page.locator('[data-test="back-to-products"]')
    }

    async fillInformation(first: string, last: string, zip: string) {
        await this.firstName.fill(first)
        await this.lastName.fill(last)
        await this.postalCode.fill(zip)
        await this.continueButton.click()
    }

    // "Item total: $39.98" -> 39.98
    async getAmount(label: Locator): Promise<number> {
        const text = await label.textContent()
        return parseFloat(text!.split('$')[1])
    }

    async getItemPrices(): Promise<number[]> {
        const texts = await this.itemPrices.allTextContents()
        return texts.map(t => parseFloat(t.replace('$', '')))
    }

    async finish() {
        await this.finishButton.click()
    }

    async backHome() {
        await this.backHomeButton.click()
    }
}