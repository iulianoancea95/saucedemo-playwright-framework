export interface CheckoutCustomer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const CHECKOUT_DATA: Record<
  'validCustomer' | 'missingFirstName' | 'missingLastName' | 'missingPostalCode',
  CheckoutCustomer
> = {
  validCustomer: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '10001',
  },
  missingFirstName: {
    firstName: '',
    lastName: 'Doe',
    postalCode: '10001',
  },
  missingLastName: {
    firstName: 'John',
    lastName: '',
    postalCode: '10001',
  },
  missingPostalCode: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '',
  },
};
