import { PageElement, By } from "@serenity-js/web";


export class CartUI {    

    public static cartLink = PageElement
    .located(By.css('[data-test="shopping-cart-link"]'))
    .describedAs('shopping cart button');

    public static checkoutButton = PageElement
        .located(By.role('button', { name: 'Checkout' }))
        .describedAs('checkout button');
    
}

export class CheckoutUI {
    
    public static firstNameField = PageElement
    .located(By.role('textbox', { name: 'First Name' }))
    .describedAs('first name');

    public static lastNameField = PageElement
        .located(By.role('textbox', { name: 'Last Name' }))
        .describedAs('last name');

    public static postalCodeField = PageElement
        .located(By.css('[data-test="postalCode"]'))
        .describedAs('postal code');

    public static continueButton = PageElement
        .located(By.role('button', { name: 'Continue' }))
        .describedAs('continue button');

    public static finishButton = PageElement
        .located(By.role('button', { name: 'Finish' }))
        .describedAs('finish button');

    public static confirmationHeader = PageElement
        .located(By.role('heading', { name: /Thank you for your order!/i }))
        .describedAs('confirmation heading');
}