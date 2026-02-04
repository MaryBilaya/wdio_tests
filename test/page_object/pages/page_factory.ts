import { InventoryPage } from "./page_inventory";
import { LoginPage } from "./page_login";
import { CartPage } from "../page_cart";

class SwagLabs {
    readonly loginPage: LoginPage;
    readonly inventoryPage: InventoryPage;
    readonly cartPage: CartPage;

    constructor() {
        this.loginPage = new LoginPage();
        this.inventoryPage = new InventoryPage();
        this.cartPage = new CartPage();
    }
}

export const swagLabs = new SwagLabs();