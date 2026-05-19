export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'T-Shirts' | 'Apparel' | 'Custom';
  image: string;
  features?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  image: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}
