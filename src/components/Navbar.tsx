import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, Search, User } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function Navbar() {
  const { cartCount } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold tracking-tighter text-slate-900">
              AZHAGAR <span className="text-blue-600">PRINTS</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/shop" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Shop</Link>
            <Link to="/custom" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Collections</Link>
            <Link to="/blog" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Journal</Link>
            <Link to="/track" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Track Order</Link>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search apparel..." 
                className="bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-xs w-48 focus:ring-1 focus:ring-blue-500 transition-all outline-none"
              />
            </div>
            <div className="flex items-center gap-4 border-l pl-5 border-slate-200">
              <button className="p-2 text-slate-700 hover:text-blue-600 relative">
                <Link to="/cart">
                  <ShoppingCart size={22} strokeWidth={1.5} />
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-0.5 -right-0.5 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </Link>
              </button>
            </div>
            <button className="md:hidden p-2 text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-top border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link to="/shop" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Shop</Link>
              <Link to="/custom" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Custom</Link>
              <Link to="/blog" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Blog</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
