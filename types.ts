
export interface NavItem {
  label: string;
  path: string;
}

export interface Product {
  id: string;
  category: string;
  items: string[];
  imageLabel: string;
  type: 'food' | 'non-food';
}

export interface Feature {
  title: string;
  description: string;
}

export interface City {
  name: string;
}

export enum RoutePath {
  HOME = '/',
  ABOUT = '/about',
  PRODUCTS = '/products',
  LOGISTICS = '/logistics',
  CONTACT = '/contact',
}
