import { BasePage } from "./page_base";

export class InventoryPage extends BasePage {
    get inventoryPageTitle() {
        return $('[data-test="title"]');
    }

    get inventoryProductsList() {
        return $('.inventory_list');
    }

    get inventoryItems() {
        return $$('.inventory_item');
    }

    get cartBadge() {
        return $('[data-test="shopping-cart-badge"]');
    } 

    get cartLink() {
        return $('[data-test="shopping-cart-link"]');
    }

    async addProductToCartByIndex(index: number) {
        return this.inventoryItems[index].$('button').click();
    }
}