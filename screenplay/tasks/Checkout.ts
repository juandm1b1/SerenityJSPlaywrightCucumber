import { Task } from "@serenity-js/core";
import { Click, Enter } from "@serenity-js/web";
import { CartUI, CheckoutUI } from "../ui";

export class Cart {   

    static open = () =>
        Task.where(`#actor opens the shopping cart`,
            Click.on(CartUI.cartLink),
        );
    
    static checkout = () =>
        Task.where(`#actor proceeds to checkout`,
            Cart.open(),
            Click.on(CartUI.checkoutButton),
        );
}

export class Checkout {    

    static completeWith = (info: { firstName: string, lastName: string, postalCode: string }) =>
        Task.where(`#actor completes checkout`,
            Cart.checkout(),
            Enter.theValue(info.firstName).into(CheckoutUI.firstNameField),
            Enter.theValue(info.lastName).into(CheckoutUI.lastNameField),
            Enter.theValue(info.postalCode).into(CheckoutUI.postalCodeField),
            Click.on(CheckoutUI.continueButton),
            Click.on(CheckoutUI.finishButton),
        );
}