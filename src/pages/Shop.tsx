import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../constants';
import { motion } from 'motion/react';
import { ShoppingBag, SlidersHorizontal, Grid2X2, List } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function Shop() {
  const { addToCart } = useShop();
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'T-Shirts', 'Apparel', 'Custom'];

  const filteredProducts = filter === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      <Helmet>
        <title>Shop All Collection | Azhagar Prints</title>
        <meta name="description" content="Browse our full collection of premium custom t-shirts, hoodies, and streetwear. Quality you can feel." />
      </Helmet>
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 uppercase tracking-[0.1em]">Shop All Collection</h1>
            <p className="text-slate-500 text-sm mt-2">Premium custom apparel designed for longevity.</p>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-4 w-full md:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-xl text-[10px] font-bold tracking-widest transition-all ${
                  filter === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                    : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className="relative aspect-square bg-slate-100 rounded-xl overflow-hidden mb-5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => addToCart(product)}
                  className="absolute bottom-4 left-4 right-4 bg-blue-600 text-white py-3 rounded-lg font-bold text-[10px] uppercase tracking-widest shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all hover:bg-blue-700"
                >
                  Quick Add
                </button>
              </div>
              <div>
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1 block">{product.category}</span>
                <h3 className="font-bold text-sm text-slate-900 mb-4">{product.name}</h3>
                <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                  <span className="font-bold text-slate-900">₹{product.price}</span>
                  <div className="flex -space-x-1">
                    <div className="w-3 h-3 rounded-full bg-slate-900 border border-white"></div>
                    <div className="w-3 h-3 rounded-full bg-slate-200 border border-white"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
