export interface Customer {
  id: string;
  photo: string;
  firstName: string;
  town: string;
  model: string;
  month: string;
  showroom: string;
  story?: { en?: string; kn?: string; ta?: string };
  consent: true;
}

export const customers: Customer[] = [];
