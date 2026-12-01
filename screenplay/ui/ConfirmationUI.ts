import { PageElement, By } from "@serenity-js/web";


export class ConfirmationUI {

    public static confirmationHeader = PageElement
        .located(By.role('heading', { name: /Thank you for your order!/i }))
        .describedAs('confirmation heading');
}