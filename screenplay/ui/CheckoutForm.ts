import { PageElement, By } from "@serenity-js/web";


export class CheckoutForm {
    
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
}