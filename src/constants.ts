import { Product, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classic Comfort Tee',
    description: '100% organic cotton, breathable and perfect for everyday wear.',
    price: 24.99,
    category: 'T-Shirts',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
    features: ['Pre-shrunk', 'Tagless', 'Reinforced seams']
  },
  {
    id: '2',
    name: 'Urban Edge Hoodie',
    description: 'Heavyweight fleece hoodie with a modern streetwear fit.',
    price: 49.99,
    category: 'Apparel',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    features: ['Kangaroo pocket', 'Drawstring hood', 'Ribbed cuffs']
  },
  {
    id: '3',
    name: 'Custom Graphic Print',
    description: 'Upload your design and we will print it with premium lasting ink.',
    price: 29.99,
    category: 'Custom',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800',
    features: ['High-res printing', 'Wash resistant', 'Vibrant colors']
  },
  {
    id: '4',
    name: 'Vibrant Fusion Tee',
    description: 'A limited edition artistic print using eco-friendly dyes.',
    price: 34.99,
    category: 'T-Shirts',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '5 Tips for Designing Your Own T-Shirt',
    excerpt: 'Learn the secrets to creating designs that look professional and last long.',
    content: 'Full content here...',
    date: 'May 15, 2024',
    author: 'Azhagar Design Team',
    image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=800'
  }
];
