import {Page} from "@playwright/test";

export class BasePage {
    readonly page: Page 
    readonly title = 'Swag Labs'

    constructor(page: Page) {
        this.page = page 
    }

    async open(url:string) {
        await this.page.goto(url)
    }
}