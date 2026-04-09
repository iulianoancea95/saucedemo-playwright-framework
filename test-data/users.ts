export interface UserCredentials {
  username: string;
  password: string;
}

export const USERS: Record<'standard', UserCredentials> = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
};
