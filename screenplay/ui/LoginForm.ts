import {PageElement, By} from '@serenity-js/web';


export class LoginForm {
    
    public static usernameField = PageElement
        .located(By.role('textbox', { name: 'Username' }))
        .describedAs('username field');

    public static passwordField = PageElement
        .located(By.role('textbox', { name: 'Password' }))
        .describedAs('password field');

    public static loginButton = PageElement
        .located(By.role('button', { name: 'Login' }))
        .describedAs('login button');
}