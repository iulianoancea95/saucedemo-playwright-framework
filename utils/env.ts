export interface AppEnv {
  readonly baseUrl: string;
  readonly standardUsername: string;
  readonly standardPassword: string;
  readonly headless: boolean;
}

const toBoolean = (value: string | undefined, defaultValue: boolean): boolean => {
  if (value === undefined) {
    return defaultValue;
  }

  return value.toLowerCase() === 'true';
};

export const ENV: AppEnv = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  standardUsername: process.env.STANDARD_USER_USERNAME ?? 'standard_user',
  standardPassword: process.env.STANDARD_USER_PASSWORD ?? 'secret_sauce',
  headless: toBoolean(process.env.HEADLESS, true),
};
