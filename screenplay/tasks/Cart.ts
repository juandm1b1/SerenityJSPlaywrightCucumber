import { Task } from "@serenity-js/core";
import { Click } from "@serenity-js/web";
import { Header, CartUI } from "../ui";


export class Cart {   

    static open = () =>
        Task.where(`#actor opens the shopping cart`,
            Click.on(Header.cartLink),
        );
    
    static checkout = () =>
        Task.where(`#actor proceeds to checkout`,
            Cart.open(),
            Click.on(CartUI.checkoutButton),
        );
}