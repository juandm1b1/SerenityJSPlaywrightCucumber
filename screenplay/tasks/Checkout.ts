import { Task } from "@serenity-js/core";
import { Click, Enter } from "@serenity-js/web";
import { CheckoutForm } from "../ui";
import { Cart } from "../tasks";


export class Checkout {
    
    static enterShippingDetails = (info: { firstName: string, lastName: string, postalCode: string }) =>
        Task.where(`#actor enters shipping details`,
            Enter.theValue(info.firstName).into(CheckoutForm.firstNameField),
            Enter.theValue(info.lastName).into(CheckoutForm.lastNameField),
            Enter.theValue(info.postalCode).into(CheckoutForm.postalCodeField),
        );

    static proceedToFinish = () =>
        Task.where(`#actor proceeds to finish checkout`,
            Click.on(CheckoutForm.continueButton),
            Click.on(CheckoutForm.finishButton),
        );

    static completeWith = (info: { firstName: string, lastName: string, postalCode: string }) =>
        Task.where(`#actor completes checkout`,
            Cart.checkout(),
            Checkout.enterShippingDetails(info),
            Checkout.proceedToFinish()           
        );
}