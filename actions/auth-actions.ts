import { LoginPage } from '../pages/login-page';

export class AuthActions {
  public constructor(private readonly loginPage: LoginPage) {}

  public async loginAs(username: string, password: string): Promise<void> {
    await this.loginPage.navigate();
    await this.loginPage.login(username, password);
  }
}
