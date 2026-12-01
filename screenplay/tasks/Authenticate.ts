import {Masked, Task} from '@serenity-js/core';
import {Click, Enter} from '@serenity-js/web';
import { LoginForm } from '../ui';

export class Authenticate {      

    static withCredentials = (username: string, password: string) =>
        Task.where(`#actor logs in as ${ username }`,
            Enter.theValue(username).into(LoginForm.usernameField),
            Enter.theValue(Masked.valueOf(password)).into(LoginForm.passwordField),
            Click.on(LoginForm.loginButton),
        );
}