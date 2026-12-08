import {Page, Locator} from "@playwright/test";
import { BasePage } from "./basePage";

export class LoginPage extends BasePage {
    readonly username: Locator 
    readonly password: Locator
    readonly loginButton: Locator
    
    readonly url = '/'

    constructor(page:Page) {
        super(page)

        this.username = page.getByRole('textbox', {name:'username'})
        this.password = page.getByRole('textbox', {name:'password'})
        this.loginButton = page.getByRole('button', {name:'login'})
    }

    async login(username:string, password:string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}