import { Question } from "@serenity-js/core";
import { Text } from "@serenity-js/web";
import { CheckoutUI } from "../ui";


export class Confirmation {
    static ofPurchase = () => Question.about('confirmation of purchase', actor =>
        Text.of(CheckoutUI.confirmationHeader).answeredBy(actor)
    )
}