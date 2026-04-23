import type { Locator, Page } from '@playwright/test';
import { FrameworkError } from './framework-error';
import { Logger } from './logger';

export abstract class BasePage {
  protected constructor(protected readonly page: Page) {}

  protected async executeStep<T>(
    stepName: string,
    action: () => Promise<T>,
    context: Record<string, unknown> = {},
  ): Promise<T> {
    Logger.step(stepName);

    try {
      const result = await action();
      Logger.success(stepName);
      return result;
    } catch (error) {
      const screenshotPath = `screenshots/${Date.now()}-${stepName}.png`;

      await this.page.screenshot({ path: screenshotPath });

      const readableMessage = this.buildReadableError(stepName, error, context);
      Logger.error(`${readableMessage} | Screenshot: ${screenshotPath}`);

      throw new FrameworkError(readableMessage, { ...context, screenshotPath }, error);
    }
  }

  protected async open(path = ''): Promise<void> {
    await this.executeStep(
      `Deschid pagina ${path || '/'}`,
      async () => {
        await this.page.goto(path, { waitUntil: 'domcontentloaded' });
      },
      { path },
    );
  }

  protected async click(locator: Locator, elementName = 'element'): Promise<void> {
    await this.executeStep(
      `Click pe ${elementName}`,
      async () => {
        await locator.waitFor({ state: 'visible' });
        await locator.click();
      },
      { elementName },
    );
  }

  protected async type(locator: Locator, value: string, elementName = 'element'): Promise<void> {
    await this.executeStep(
      `Completez ${elementName}`,
      async () => {
        await locator.waitFor({ state: 'visible' });
        await locator.fill(value);
      },
      { elementName, value },
    );
  }

  protected async text(locator: Locator, elementName = 'element'): Promise<string> {
    return this.executeStep(
      `Citesc textul din ${elementName}`,
      async () => {
        await locator.waitFor({ state: 'visible' });
        return (await locator.textContent())?.trim() ?? '';
      },
      { elementName },
    );
  }

  protected async count(locator: Locator, elementName = 'element'): Promise<number> {
    return this.executeStep(`Număr elementele pentru ${elementName}`, async () => locator.count(), { elementName });
  }

  private buildReadableError(stepName: string, error: unknown, context: Record<string, unknown>): string {
    const rawMessage = error instanceof Error ? error.message : String(error);
    const elementName = typeof context.elementName === 'string' ? context.elementName : 'elementul cerut';

    if (rawMessage.includes('strict mode violation')) {
      return `${stepName} - nu s-a putut identifica unic ${elementName}. Locatorul a găsit mai multe elemente.`;
    }

    if (rawMessage.includes('waiting for') && rawMessage.includes('visible')) {
      return `${stepName} - ${elementName} nu a devenit vizibil în intervalul de timp așteptat.`;
    }

    if (rawMessage.includes('Timeout')) {
      return `${stepName} - operația a depășit timpul de așteptare.`;
    }

    return `${stepName} - acțiunea a eșuat. Motiv tehnic: ${rawMessage}`;
  }
}
