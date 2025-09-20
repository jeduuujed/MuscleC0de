export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  reviews: string[];
};

export const allProducts: Product[] = [
  {
    id: '1',
    name: 'Gym Shirt',
    category: 'Clothing',
    description: 'Lightweight dry-fit shirt perfect for workouts.',
    reviews: ['Great fit!', 'Love the fabric.'],
  },
  {
    id: '2',
    name: 'Weightlifting Belt',
    category: 'Equipment',
    description: 'Provides solid back support for heavy lifts.',
    reviews: ['Very sturdy.', 'Gives good support.'],
  },
  {
    id: '3',
    name: 'Running Shoes',
    category: 'Shoes',
    description: 'Comfortable and breathable for long runs.',
    reviews: ['Super comfortable.', 'Great for long runs.'],
  },
];
