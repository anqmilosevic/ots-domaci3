import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { InventoryPage } from '../pages/inventoryPage'
import { CartPage } from '../pages/cartPage'
import { CheckoutPage } from '../pages/checkoutPage'

test('E2E - kupovina od logina do logouta', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const inventoryPage = new InventoryPage(page)
    const cartPage = new CartPage(page)
    const checkoutPage = new CheckoutPage(page)

    await test.step('Login sa validnim podacima', async () => {
        await loginPage.open(loginPage.url)
        await expect(page).toHaveTitle(loginPage.title)

        await loginPage.login('standard_user', 'secret_sauce')

        await expect(page).toHaveURL(/inventory\.html/)
    })

    await test.step('Sortiranje po ceni (od najniže)', async () => {
        await inventoryPage.sortBy('lohi')
        await expect(inventoryPage.sortDropdown).toHaveValue('lohi')

        const prices = await inventoryPage.getPrices()
        const sorted = [...prices].sort((a, b) => a - b)
        expect(prices).toEqual(sorted)
    })

    await test.step('Dodavanje tri proizvoda u korpu', async () => {
        await inventoryPage.addToCart('sauce-labs-backpack')
        await inventoryPage.addToCart('sauce-labs-bike-light')
        await inventoryPage.addToCart('sauce-labs-onesie')

        await expect(inventoryPage.cartBadge).toHaveText('3')
    })

    await test.step('Uklanjanje jednog proizvoda iz korpe', async () => {
        await inventoryPage.openCart()
        await expect(page).toHaveURL(/cart\.html/)
        await expect(cartPage.cartItems).toHaveCount(3)

        await cartPage.removeItem('sauce-labs-bike-light')

        await expect(cartPage.cartItems).toHaveCount(2)
        await expect(inventoryPage.cartBadge).toHaveText('2')
        await expect(page.getByText('Sauce Labs Bike Light')).toHaveCount(0)
    })

    await test.step('Unos podataka za checkout', async () => {
        await cartPage.checkout()
        await expect(page).toHaveURL(/checkout-step-one\.html/)

        await checkoutPage.fillInformation('Ana', 'Test', '11000')

        await expect(page).toHaveURL(/checkout-step-two\.html/)
    })

    await test.step('Provera računice na pregledu porudžbine', async () => {
        await expect(checkoutPage.itemPrices).toHaveCount(2)
        const prices = await checkoutPage.getItemPrices()
        const sum = prices.reduce((a, b) => a + b, 0)

        const itemTotal = await checkoutPage.getAmount(checkoutPage.subtotalLabel)
        const tax = await checkoutPage.getAmount(checkoutPage.taxLabel)
        const total = await checkoutPage.getAmount(checkoutPage.totalLabel)

        // toBeCloseTo zbog decimala (0.1 + 0.2 !== 0.3)
        expect(itemTotal).toBeCloseTo(sum, 2)
        expect(total).toBeCloseTo(itemTotal + tax, 2)
    })

    await test.step('Završetak porudžbine', async () => {
        await checkoutPage.finish()

        await expect(page).toHaveURL(/checkout-complete\.html/)
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!')
    })

    await test.step('Povratak na proizvode - korpa je prazna', async () => {
        await checkoutPage.backHome()

        await expect(page).toHaveURL(/inventory\.html/)
        await expect(inventoryPage.cartBadge).toHaveCount(0)
    })

    await test.step('Logout', async () => {
        await inventoryPage.logout()

        await expect(page).toHaveURL('https://www.saucedemo.com/')
        await expect(loginPage.loginButton).toBeVisible()
    })
})