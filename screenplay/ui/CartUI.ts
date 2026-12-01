import { PageElement, By } from "@serenity-js/web";


export class CartUI {
    
    public static checkoutButton = PageElement
        .located(By.role('button', { name: 'Checkout' }))
        .describedAs('checkout button');    
}