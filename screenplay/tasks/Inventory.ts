import { Task } from "@serenity-js/core";
import { Click } from "@serenity-js/web";
import { ProductCardUI } from '../ui';


export class Inventory {
    static productCalled = (name: string) => new ProductCard(name);
}

export class ProductCard {

    constructor(private name: string) {}   

    addToCart = () =>
        Task.where(`#actor adds "${this.name}" to the cart`,
            Click.on(new ProductCardUI(this.name).addToCartButton),
        );
}