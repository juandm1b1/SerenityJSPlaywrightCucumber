import {Text, PageElement, PageElements, By } from "@serenity-js/web";
import { equals } from '@serenity-js/assertions';


export class ProductCardUI {
    constructor(private name: string) {}

    public get card() {
        return PageElements.located(By.css('[data-test="inventory-item"]'))
        .where(
            Text.of(PageElement.located(By.css('[data-test="inventory-item-name"]'))),
            equals(this.name)
        )
        .first()
        .describedAs(`product card for ${this.name}`);
    }

    public get inventoryItemPrice() {
        return PageElement.located(By.css('[data-test="inventory-item-price"]'))
        .of(this.card)
        .describedAs(`price of "${this.name}"`);
    }

    public get addToCartButton() {
        return PageElement.located(By.role('button', { name: 'Add to cart' }))
        .of(this.card)
        .describedAs(`"Add to cart" button for "${this.name}"`);
    }
}