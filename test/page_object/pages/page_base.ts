export class BasePage {
    async open(path: string) {
        return browser.url(path);
    }
}