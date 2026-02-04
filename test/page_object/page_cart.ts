
export class CartPage {
    get cartItems() {
        return $$('.cart_item');
    }

    get checkoutButton() {
        return $('[data-test="checkout"]');
    }
}