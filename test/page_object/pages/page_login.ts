import { BasePage } from "./page_base";

export class LoginPage extends BasePage {
    loginUrl = 'https://www.saucedemo.com';

    get loginLogo() {
        return $('.login_logo');
    }

    get usernameInput() {
        return $('[data-test="username"]');
    }

    get passwordInput() {
        return $('[data-test="password"]');
    }

    get loginButton() {
        return $('[data-test="login-button"]');
    }

    get errorMessage() {
        return $('[data-test="error"]');
    }

    get errorText() {
        return $('[data-test="error-button"]');
    }

    async openLoginPage() {
        await this.open(this.loginUrl);
    }

    async logIn(username: string, password: string) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }
}

