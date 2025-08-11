export interface Product {
  id: number;
  name: string;
  icon: string;
  available: boolean;
}

export interface ProductVariant {
  id: number;
  name: string;
  amount: string; // or number if API sends numeric
}