import { PageElement, By } from "@serenity-js/web";


export class Header {    

    public static cartLink = PageElement
    .located(By.css('[data-test="shopping-cart-link"]'))
    .describedAs('shopping cart button');
}