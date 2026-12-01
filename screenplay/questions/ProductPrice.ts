import { Question } from '@serenity-js/core';
import { Text } from '@serenity-js/web';
import { ProductCardUI } from '../ui';


export class ProductPrice {
    static of = (productName: string) =>
        Question.about(`price of "${productName}"`, actor =>
            Text.of(new ProductCardUI(productName).inventoryItemPrice).answeredBy(actor)
        );
}