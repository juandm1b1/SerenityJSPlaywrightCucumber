import { Question } from "@serenity-js/core";
import { Text } from "@serenity-js/web";
import { ConfirmationUI } from "../ui";


export class Confirmation {
    static ofPurchase = () => Question.about('confirmation of purchase', actor =>
        Text.of(ConfirmationUI.confirmationHeader).answeredBy(actor)
    )
}