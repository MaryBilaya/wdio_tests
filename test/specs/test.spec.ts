import { swagLabs } from "../page_object/pages/page_factory";

  const USER = {
    username: 'standard_user',
    validPassword: 'secret_sauce',
    invalidPassword: 'secret_sauc'
  };

describe('SauceDemo E2E', () => {
    describe('Login Page', () => {
        it('log in with correct password @smoke @login', async () => {
            await swagLabs.loginPage.openLoginPage();
            await expect(swagLabs.loginPage.loginLogo).toHaveText('Swag Labs');

            await swagLabs.loginPage.logIn(USER.username, USER.validPassword);
            await expect(swagLabs.inventoryPage.inventoryPageTitle).toHaveText('Products');
            await expect(browser).toHaveUrl('https://www.saucedemo.com/inventory.html');
        })

        it('log in with incorrect password @negative @login', async () => {
            await swagLabs.loginPage.openLoginPage();
            await swagLabs.loginPage.logIn(USER.username, USER.invalidPassword);
            
            await expect(swagLabs.loginPage.errorText).toBeDisplayed();
            await expect(swagLabs.loginPage.errorMessage)
                .toHaveText('Epic sadface: Username and password do not match any user in this service');

        })
    })

    describe('Inventory page', () => {
        beforeEach(async () => {
            await swagLabs.loginPage.openLoginPage();
            await swagLabs.loginPage.logIn(USER.username, USER.validPassword);
        })

        it('visibility of products list on inventory page @inventory', async () => {
            await expect(swagLabs.inventoryPage.inventoryProductsList).toBeDisplayed();
        })

        it('addProductToCartByIndex', async () => {
            const index: number = 3;
            const amount: string = '1';

            await swagLabs.inventoryPage.addProductToCartByIndex(index);
            await expect(swagLabs.inventoryPage.cartBadge).toHaveText(amount);
        })
    })

    describe('Cart page', () => {
       beforeEach(async () => {
            const index: number = 3;

            await swagLabs.loginPage.openLoginPage();
            await swagLabs.loginPage.logIn(USER.username, USER.validPassword);
            await swagLabs.inventoryPage.addProductToCartByIndex(index);
            await swagLabs.inventoryPage.cartLink.click();
        }) 

        it('the added product is displayed in cart @cart', async () => {

            await expect(swagLabs.cartPage.cartItems)
            .toBeElementsArrayOfSize({ gte: 1 });
        })
    })
})