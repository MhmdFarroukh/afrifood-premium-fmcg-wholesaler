
import { NavItem, Product, RoutePath } from './types';

export { RoutePath };

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: RoutePath.HOME },
  { label: 'About Us', path: RoutePath.ABOUT },
  { label: 'Products', path: RoutePath.PRODUCTS },
  { label: 'Logistics & Warehousing', path: RoutePath.LOGISTICS },
  { label: 'Contact', path: RoutePath.CONTACT },
];

export const PRODUCTS_DATA = [
  {
    id: "grains-cereals",
    category: "Food grains & Cereals",
    items: ["Rice", "Corn", "Wheat", "Cereals", "Flour & bakery"],
    imageLabel: "USE AFRIFOOD IMAGE: Grains",
    type: "food",
  },
  {
    id: "dairy-milk",
    category: "Dairy & Milk Powder",
    items: ["Instant Milk Powder", "Sweetened Milk", "Cheese"],
    imageLabel: "USE AFRIFOOD IMAGE: Dairy",
    type: "food",
  },
  {
    id: "oil-margarine",
    category: "Oil & Margarine",
    items: ["Vegetable Oil", "Palm Oil", "Margarine"],
    imageLabel: "USE AFRIFOOD IMAGE: Oil & Margarine",
    type: "food",
  },
  {
    id: "sugar-salt-seasoning",
    category: "Sugar, Salt & Seasoning",
    items: ["Salt", "White Sugar", "Brown Sugar", "Seasoning Cubes"],
    imageLabel: "USE AFRIFOOD IMAGE: Sugar & Salt",
    type: "food",
  },
  {
    id: "canned-food",
    category: "Canned Food",
    items: ["Canned Starch", "Pilchards", "Sardines", "etc."],
    imageLabel: "USE AFRIFOOD IMAGE: Canned Food",
    type: "food",
  },
  {
    id: "tomato",
    category: "Tomato Products",
    items: ["Tomato Paste", "Diced", "Whole Tomatoes"],
    imageLabel: "USE AFRIFOOD IMAGE: Tomato",
    type: "food",
  },
  {
    id: "mayo-sauces",
    category: "Mayonnaise & Sauces",
    items: ["Mayonnaise", "Ketchup", "Sauces Dip"],
    imageLabel: "USE AFRIFOOD IMAGE: Mayo",
    type: "food",
  },
  {
    id: "pasta",
    category: "Pasta Products",
    items: ["Spaghetti", "Macaroni"],
    imageLabel: "USE AFRIFOOD IMAGE: Pasta",
    type: "food",
  },
  {
    id: "sweets",
    category: "Sweets & Candies",
    items: ["Candies", "Gums", "Lollipops"],
    imageLabel: "USE AFRIFOOD IMAGE: Sweets",
    type: "food",
  },
  {
    id: "biscuits-chocolates",
    category: "Biscuits & Chocolats",
    items: ["Biscuits", "Sweet Snacks", "Chocolates"],
    imageLabel: "USE AFRIFOOD IMAGE: Biscuits",
    type: "food",
  },
  {
    id: "hygiene-cleaning",
    category: "Hygiene & Cleaning",
    items: ["Soap", "Detergent", "Toothpaste", "Laundry"],
    imageLabel: "USE AFRIFOOD IMAGE: Hygiene",
    type: "non-food",
  },
  {
    id: "various-daily",
    category: "Various & Daily",
    items: ["Insecticide", "Paper", "Batteries", "Various"],
    imageLabel: "USE AFRIFOOD IMAGE: Various",
    type: "non-food",
  },
];


export const CITIES = [
  'Kinshasa', 'Matadi', 'Mbandaka', 'Kisingani', 'Kikwit'
];

export const CONTACT_INFO = {
  address: 'IMM. INFINITY CENTER, Ave de la Libération, GOMBE, KINSHASA -DRC',
  email: 'afrifood.co@gmail.com',
  phone: '+243 826 200 471',
};
